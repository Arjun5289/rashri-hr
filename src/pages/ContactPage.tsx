import { useState } from "react";
import {
  Box,
  Button,
  Stack,
  TextInput,
  Textarea,
  Text,
  Alert,
  Card,
} from "@mantine/core";

const ContactPage = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ error?: string; success?: string }>(
    {}
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setStatus({});
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        }, 
        body: JSON.stringify({ name, email, message }),
      });
      const result = await response.json().catch(() => ({}));

      if (response.ok && typeof result.message === "string") {
        setStatus({ success: result.message });
        setName("");
        setEmail("");
        setMessage("");
      } else {
        setStatus({ error: typeof result.error === "string" ? result.error : "Something went wrong" });
      }
    } catch {
      setStatus({ error: "Unable to send message. Try again later." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Box
      style={{
        paddingTop: "80px",
        paddingBottom: "40px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
      }}
    >
      <Card
        shadow="sm"
        padding="xl"
        radius="md"
        style={{ width: "100%", maxWidth: 600 }}
      >
        <Text style={{ textAlign: "center", marginBottom: 20 }} fw={700} size="xl">
          Contact Us
        </Text>

        {status.success && <Alert color="green">{status.success}</Alert>}
        {status.error && <Alert color="red">{status.error}</Alert>}

        <form onSubmit={handleSubmit}>
          <Stack gap="md">
            <TextInput
              required
              maxLength={120}
              label="Name"
              value={name}
              onChange={(e) => setName(e.currentTarget.value)}
              placeholder="Enter your name"
            />
            <TextInput
              required
              maxLength={254}
              label="Email"
              value={email}
              onChange={(e) => setEmail(e.currentTarget.value)}
              placeholder="Enter your email"
              type="email"
            />
            <Textarea
              required
              maxLength={5000}
              label="Message"
              value={message}
              onChange={(e) => setMessage(e.currentTarget.value)}
              placeholder="Enter your message"
              minRows={4}
            />
            <Button
              mt="lg"
              radius="md"
              size="md"
              color="blue"
              fullWidth
              type="submit"
              loading={submitting}
              style={{
                backgroundColor: "#1E40AF",
                transition: "background-color 0.3s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.backgroundColor = "#3B82F6")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.backgroundColor = "#1E40AF")
              }
            >
              Send Message
            </Button>
          </Stack>
        </form>
      </Card>
    </Box>
  );
};

export default ContactPage;
