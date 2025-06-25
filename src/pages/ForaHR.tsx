import { Box, Button, Container, Stack, Text, Title } from "@mantine/core";

const ForaHR = () => {
  return (
    <Box py={80} id="fora-hr">
      <Container size="md">
        <Stack gap="lg" align="center">
          <Title order={1} fw={800}>
            FORA HR SaaS
          </Title>
          
          <Text
            size="lg"
            c="dimmed"
            style={{ textAlign: "center", maxWidth: 650 }}
            data-aos="fade-up"
            data-aos-delay="100"
          >
            FORA HR is an advanced SaaS platform built to simplify and streamline every aspect of HR and people management. From seamless payroll automation and AI-driven resume screening to compliance-ready HR policies and leave management, FORA HR empowers businesses to focus on what really matters — their people.
            <br /><br />
            Discover how FORA HR can transform your workforce experience and enable a more productive, engaged, and compliant workplace.
          </Text>

          <Button
            size="lg"
            radius="md"
            variant="gradient"
            gradient={{ from: "teal", to: "blue", deg: 90 }}
            component="a"
            href="https://www.forahr.com"
            target="_blank"
            rel="noopener noreferrer"
            data-aos="zoom-in"
            data-aos-delay="200"
          >
            Learn More on FORAHR.com
          </Button>
        </Stack>
      </Container>
    </Box>
  );
};

export default ForaHR;
