import { Box, Button, Stack, Text, Title, Image, Grid } from "@mantine/core";

const HeroSection = () => {
  return (
    <Box
      py={100}
      px="md"
      bg="blue.0"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Grid align="center">
        {/* Left Side: Text Content */}
        <Grid.Col span={{ base: 12, md: 6 }}>
          <Stack gap="lg" align="flex-start">
            <Title order={1} size="h2" fw={800} data-aos="fade-up">
              Empowering HR Beyond Boundaries
            </Title>

            <Text
              size="lg"
              c="dimmed"
              maw={600}
              data-aos="fade-up"
              data-aos-delay="150"
            >
              Discover a smarter way to manage HR, payroll, benefits, and recruitment with AI-backed solutions tailored for growing businesses.
            </Text>

            <ul
              data-aos="fade-up"
              data-aos-delay="300"
              style={{ paddingLeft: "20px", margin: 0 }}
            >
              <li>✅ Smart attendance with geo-fencing</li>
              <li>✅ AI-powered resume scoring</li>
              <li>✅ Auto payroll & compliance</li>
              <li>✅ Seamless onboarding experience</li>
            </ul>

            <Button
              size="lg"
              color="blue"
              radius="md"
              data-aos="zoom-in"
              data-aos-delay="400"
            >
              Get Started
            </Button>
          </Stack>
        </Grid.Col>

        {/* Right Side: Image */}
        <Grid.Col
          span={{ base: 12, md: 6 }}
          data-aos="fade-left"
          data-aos-delay="500"
          style={{ textAlign: "center" }}
        >
          <Image
            src="/hero-illustration.png"
            alt="HR app on mobile phone"
            width={400}
            fit="contain"
          />
        </Grid.Col>
      </Grid>
    </Box>
  );
};

export default HeroSection;
