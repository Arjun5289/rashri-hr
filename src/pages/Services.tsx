import { Box, Button, Card, Container, Grid, Stack, Text, Title } from "@mantine/core";

const Services = () => {
  return (
    <Box py={80} id="services">
      <Container size="lg">
        <Stack align="center" gap="md">
          <Title order={1} fw={800}>
            Our Services
          </Title>
          <Text
            size="lg"
            c="dimmed"
            maw={600}
            style={{ textAlign: "center" }}
            data-aos="fade-up"
          >
            At Rashri HR, we enable businesses to focus on growth by managing their HR and compliance needs. Our services cover every aspect of HR — from recruitment and staffing to payroll, statutory compliance, and more.
          </Text>
        </Stack>

        <Grid mt={40}>
          <Grid.Col span={{ base: 12, md: 6 }}>
            <Card withBorder padding="lg" radius="md" data-aos="fade-right">
              <Title order={3}>Recruitment & Staffing</Title>
              <Text size="sm" mt="sm" c="dimmed">
                Helping you find the right talent quickly and efficiently, we cover end-to-end recruitment and staffing services for permanent, contract, and temporary positions across industries.
              </Text>
            </Card>
          </Grid.Col>

          <Grid.Col span={{ base: 12, md: 6 }}>
            <Card withBorder padding="lg" radius="md" data-aos="fade-left">
              <Title order={3}>Payroll & Compliance Services</Title>
              <Text size="sm" mt="sm" c="dimmed">
                From accurate payroll processing and tax calculations to statutory compliance, we help businesses stay aligned with regulations and focus on their core objectives.
              </Text>
            </Card>
          </Grid.Col>

          <Grid.Col span={{ base: 12, md: 6 }}>
            <Card withBorder padding="lg" radius="md" data-aos="fade-right">
              <Title order={3}>Company Policy Creation</Title>
              <Text size="sm" mt="sm" c="dimmed">
                We craft bespoke HR policies tailored to your company’s needs — policies that reflect your culture, adhere to regulations, and set the foundation for a productive workforce.
              </Text>
            </Card>
          </Grid.Col>

          <Grid.Col span={{ base: 12, md: 6 }}>
            <Card withBorder padding="lg" radius="md" data-aos="fade-left">
              <Title order={3}>ESI, PF & Statutory Services</Title>
              <Text size="sm" mt="sm" c="dimmed">
                Managing employee benefits, ESI, PF, and other statutory requirements can be challenging — we ensure compliance and timely processing for your growing team.
              </Text>
            </Card>
          </Grid.Col>
        </Grid>

        <Stack align="center" mt={40}>
          <Title order={3} fw={600}>
            Discover Our SaaS Platform — FORA HR
          </Title>
          <Text
            size="md"
            c="dimmed"
            maw={600}
            style={{ textAlign: "center" }}
            data-aos="fade-up"
            data-aos-delay="100"
          >
            Our SaaS solution, FORA HR, offers a complete HR experience from hiring to retirement. 
            It includes payroll, geo-fenced attendance, AI-driven resume screening, and a range of 
            HR automation tools for growing businesses. 
            <br />
            <strong>For more information, visit:</strong> <a href="https://www.forahr.com" target="_blank" rel="noreferrer">www.forahr.com</a>
          </Text>

          <Button
            mt="md"
            color="blue"
            radius="xl"
            size="lg"
            styles={{
              root: {
                transition: "all 0.3s ease",
                "&:hover": {
                  transform: "scale(1.03)",
                },
              },
            }}
            component="a"
            href="https://www.forahr.com"
            target="_blank"
            rel="noreferrer"
            data-aos="zoom-in"
            data-aos-delay="200"
          >
            Learn More About FORA HR
          </Button>
        </Stack>
      </Container>
    </Box>
  );
};

export default Services;
