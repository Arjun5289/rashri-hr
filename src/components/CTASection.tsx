import { Box, Button, Stack, Text, Title } from "@mantine/core";

const CTASection = () => {
  return (
    <Box
      py={100}
      px="md"
      style={{ backgroundColor: "#F7F9FC", textAlign: "center" }}
      id="get-started"
    >
      <Stack gap="md" align="center">
        <Title
          order={2}
          fw={700}
          data-aos="fade-up"
          data-aos-delay="0"
        >
          Ready to Elevate Your HR?
        </Title>

        <Text
          size="lg"
          c="dimmed"
          maw={600}
          style={{ textAlign: "center" }}
          data-aos="fade-up"
          data-aos-delay="100"
        >
          Join growing companies who trust Rashri HR to automate, scale, and empower their workforce.
        </Text>

        <Button
          size="lg"
          radius="xl"
          mt="md"
          variant="gradient"
          gradient={{ from: "teal", to: "cyan", deg: 90 }}
          data-aos="zoom-in"
          data-aos-delay="200"
        >
          Get Started Now
        </Button>
      </Stack>
    </Box>
  );
};

export default CTASection;
