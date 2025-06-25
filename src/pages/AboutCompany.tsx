import { Box, Container, Stack, Text, Title } from "@mantine/core";

const AboutCompany = () => {
  return (
    <Box py={80} id="about-company">
      <Container size="lg">
        <Stack align="center" gap="md">
          <Title order={1} fw={800}>
            About Rashri HR
          </Title>
          
          <Text
            size="lg"
            c="dimmed"
            maw={700}
            style={{ textAlign: "center" }}
            data-aos="fade-up"
            data-aos-delay="100"
          >
            At Rashri HR, we believe in making HR services seamless, approachable, and tailored for every business — regardless of size or industry. 
            We are passionate about supporting organizations with end-to-end HR services, from talent acquisition and payroll processing to statutory compliance and company policies. Our focus is to help businesses build strong, productive workplaces that enable long-lasting employee relationships and sustainable growth.
            <br />
            <br />
            Currently led by an experienced founder and a network of trusted HR professionals, Rashri HR is in an exciting phase of growth. We work with a dedicated team of advisors, specialists, and associates to deliver personalized services that align with your unique needs.
            <br />
            <br />
            As we continue to evolve and expand, we are always looking for passionate HR professionals to join us and help build the future of work — making HR services more accessible, intelligent, and people-centric for every organization.
          </Text>
        </Stack>
      </Container>
    </Box>
  );
};

export default AboutCompany;
