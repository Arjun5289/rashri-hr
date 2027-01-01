export const SITE_URL = "https://www.rashri-hr.com";
export const SITE_NAME = "Rashri HR";
export const LEGAL_NAME = "Rashri HR Consultancy and Services Private Limited";
export const SHARE_IMAGE = `${SITE_URL}/rashri-social.png`;

export const pages = {
  "/": {
    title: "Rashri HR | HR Consulting & Recruitment in Bengaluru",
    description: "Rashri HR Consultancy and Services provides recruitment, payroll, HR operations, statutory compliance and advisory support for businesses in India.",
  },
  "/about": {
    title: "About Rashri HR | People-First HR Consultancy",
    description: "Learn about Rashri HR Consultancy and Services, our founder, our people-first philosophy and our approach to HR consulting and workforce management.",
  },
  "/about-owner": {
    title: "Our Founder | Anusha Ganapathy | Rashri HR",
    description: "Meet Anusha Ganapathy, founder of Rashri HR, with over 15 years of HR experience in talent acquisition, payroll, people management and compliance.",
  },
  "/services": {
    title: "HR Services | Recruitment, Payroll & Compliance | Rashri HR",
    description: "Explore Rashri HR's recruitment, staffing, HR operations, payroll, PF and ESI statutory support, HR advisory, policies and technology services.",
  },
  "/careers": {
    title: "Careers at Rashri HR | HR & Technology Professionals",
    description: "Connect with Rashri HR about career opportunities in human resources and technology. Learn how to share your CV and introduce yourself.",
  },
  "/team": {
    title: "Our Team | HR Consultants & People Operations | Rashri HR",
    description: "Meet the people and HR expertise behind Rashri HR's approach to recruitment, workforce operations and people-first consulting.",
  },
  "/fora-hr": {
    title: "FORA HR | HR Technology & People Operations | Rashri HR",
    description: "Discover FORA HR, Rashri HR's technology initiative for connected recruitment, onboarding, attendance, payroll and compliance workflows.",
  },
  "/contact": {
    title: "Contact Rashri HR | HR Consulting Enquiries",
    description: "Contact Rashri HR for recruitment, people operations, payroll, statutory compliance and HR technology requirements.",
  },
} as const;

export type PagePath = keyof typeof pages;

export function seoForPath(pathname: string) {
  const path = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
  if (Object.prototype.hasOwnProperty.call(pages, path)) {
    return { ...pages[path as PagePath], canonical: SITE_URL + path, indexable: true };
  }
  return {
    title: "Page not found | Rashri HR",
    description: "Find the HR consulting and people operations services available from Rashri HR.",
    canonical: SITE_URL + "/",
    indexable: false,
  };
}

export const organizationData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      alternateName: ["Rashri HR Consultancy and Services", "Rashri-hr"],
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      legalName: LEGAL_NAME,
      url: `${SITE_URL}/`,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/rashri-mark.png`,
        width: 512,
        height: 512,
      },
      contactPoint: {
        "@type": "ContactPoint",
        email: "Anusha.ganapathy@rashri-hr.com",
        contactType: "customer service",
        areaServed: "IN",
      },
      sameAs: ["https://in.linkedin.com/company/rashri-hr-consultancy-and-services-pvt-ltd"],
    },
  ],
};
