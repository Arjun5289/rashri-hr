import { Box, Container, Stack, Text, Title, Image } from "@mantine/core";

const AboutUs = () => {
  return (
    <Box py={80} id="about-us">
      <Container size="md">
        <Stack gap="lg" align="center">
          <Title order={1} fw={800}>
            About Rashri HR
          </Title>

          <Text
            size="lg"
            c="dimmed"
            style={{ textAlign: "center", maxWidth: 650 }}
            data-aos="fade-up"
            data-aos-delay="100"
          >
            Rashri HR Consultancy and Services Pvt. Ltd. was founded to help businesses
            navigate the complexities of HR with precision, technology, and a human-centric approach.
            We deliver end-to-end HR solutions — from recruitment and payroll to compliance and
            policy design — allowing businesses to focus on growth and culture.
          </Text>

          <Image
            src="/founder.png"
            alt="Founder of Rashri HR"
            width={160}
            radius="xl"
            data-aos="fade-up"
            data-aos-delay="200"
            style={{ objectFit: "cover" }}
          />

          <Title order={3} fw={600}>
            About Our Founder
          </Title>
          
          <Text
            size="lg"
            c="dimmed"
            style={{ textAlign: "center", maxWidth: 650 }}
            data-aos="fade-up"
            data-aos-delay="300"
          >
            Anusha Ganapathy, the visionary behind Rashri HR, brings over 15 years of experience across
            a range of industries, including multinational firms and startups. Anusha has worked
            extensively in end-to-end HR roles, excelling in talent acquisition, people management,
            payroll design, HR policies, and compliance. Her deep understanding of both global and
            local HR practices allows Rashri HR to craft tailored HR solutions for every client.
            <br /><br />
            Anusha and her team are passionate about creating workplaces that foster productivity,
            compliance, and belonging — making HR a seamless experience for both employers and employees.
          </Text>
        </Stack>
      </Container>
    </Box>
  );
};

export default AboutUs;
