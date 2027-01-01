import assert from "node:assert/strict";
import { test } from "node:test";
import nodemailer from "nodemailer";
import handler from "../api/contact.js";

const enquiry = { name: "Preview tester", email: "visitor@example.invalid", message: "Synthetic test; no real enquiry." };

async function invoke(method, body) {
  const response = {
    statusCode: 200, headers: {}, body: undefined,
    setHeader(name, value) { this.headers[name] = value; return this; },
    status(code) { this.statusCode = code; return this; },
    json(value) { this.body = value; return this; },
  };
  await handler({ method, body }, response);
  return response;
}

test("GET returns 405 without sending mail", async (t) => {
  const transport = t.mock.method(nodemailer, "createTransport", () => { throw new Error("unexpected call"); });
  const r = await invoke("GET");
  assert.equal(r.statusCode, 405);
  assert.equal(r.headers.Allow, "POST");
  assert.equal(transport.mock.callCount(), 0);
});

test("invalid, empty, malformed, or oversized requests cannot send email", async (t) => {
  const transport = t.mock.method(nodemailer, "createTransport", () => { throw new Error("unexpected call"); });
  for (const payload of [null, {}, "{", [], { ...enquiry, name: 3 }, { ...enquiry, name: " " },
    { ...enquiry, email: "not-email" }, { ...enquiry, name: "Hello\r\nInjected" },
    { ...enquiry, email: "visitor@example.invalid\nother@example.invalid" }, { ...enquiry, message: "x".repeat(5001) }]) {
    assert.equal((await invoke("POST", payload)).statusCode, 400);
  }
  assert.equal(transport.mock.callCount(), 0);
});

test("preview uses Nodemailer's no-network JSON transport, even with credentials present", async (t) => {
  t.mock.method(nodemailer, "createTransport", (options) => {
    assert.deepEqual(options, { jsonTransport: true });
    return { sendMail: async (mail) => {
      assert.equal(mail.to, "preview@example.invalid");
      assert.equal(mail.from, "preview@example.invalid");
      assert.equal(mail.replyTo, enquiry.email);
      assert.ok(mail.text.includes(enquiry.message));
      return {};
    }};
  });
  const r = await invoke("POST", JSON.stringify(enquiry));
  assert.equal(r.statusCode, 200);
  assert.match(r.body.message, /No email was sent/);
});

test("production sends from the authorized mailbox and uses visitor as Reply-To (mock only)", async (t) => {
  const previous = process.env.VERCEL_ENV;
  const oldUser = process.env.GMAIL_USER;
  const oldPass = process.env.GMAIL_PASSWORD;
  t.after(() => {
    for (const [k,v] of Object.entries({VERCEL_ENV: previous, GMAIL_USER: oldUser, GMAIL_PASSWORD: oldPass})) {
      if (v === undefined) delete process.env[k]; else process.env[k] = v;
    }
  });
  process.env.VERCEL_ENV = "production";
  process.env.GMAIL_USER = "mailbox@example.invalid";
  process.env.GMAIL_PASSWORD = "synthetic-test-value";
  const transport = t.mock.method(nodemailer, "createTransport", (options) => {
    assert.equal(options.service, "gmail");
    assert.equal(options.auth.user, "mailbox@example.invalid");
    return { sendMail: async (mail) => {
      assert.equal(mail.from, "mailbox@example.invalid");
      assert.equal(mail.to, "Anusha.ganapathy@rashri-hr.com");
      assert.equal(mail.replyTo, enquiry.email);
      assert.ok(mail.text.includes(enquiry.message));
      return { accepted: ["Anusha.ganapathy@rashri-hr.com"] };
    }};
  });
  const r = await invoke("POST", enquiry);
  assert.equal(r.statusCode, 200);
  assert.equal(r.body.message, "Message sent successfully!");
  assert.equal(transport.mock.callCount(), 1);
  delete process.env.GMAIL_PASSWORD;
  assert.equal((await invoke("POST", enquiry)).statusCode, 503);
  assert.equal(transport.mock.callCount(), 1);
});

test("mail service failures return a non-success response, without leaking errors", async (t) => {
  const previous = process.env.VERCEL_ENV;
  t.after(() => { if (previous === undefined) delete process.env.VERCEL_ENV; else process.env.VERCEL_ENV = previous; });
  process.env.VERCEL_ENV = "preview";
  t.mock.method(nodemailer, "createTransport", () => ({sendMail: async () => {throw new Error("synthetic error");}}));
  const r = await invoke("POST", enquiry);
  assert.equal(r.statusCode, 502);
  assert.doesNotMatch(r.body.error, /synthetic error/);
});

test("actual preview transport builds the message without an external email", async (t) => {
  const previous = process.env.VERCEL_ENV;
  t.after(() => { if (previous === undefined) delete process.env.VERCEL_ENV; else process.env.VERCEL_ENV = previous; });
  process.env.VERCEL_ENV = "preview";
  const r = await invoke("POST", enquiry);
  assert.equal(r.statusCode, 200);
  assert.match(r.body.message, /No email was sent/);
});
