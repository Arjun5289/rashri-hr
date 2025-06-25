import { Box, Button, Stack, Text, Title } from "@mantine/core";

const CTASection = () => {
  return (
    <Box
      py={100}
      px="md"
      style={{
        background: "linear-gradient(135deg, #F7F9FC, #EAF3FF)",
        textAlign: "center",
      }}
      id="get-started"
    >
      <Stack gap="md" align="center">
        <Title order={2} fw={700} data-aos="fade-up" data-aos-duration="600">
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
          Join growing companies that trust Rashri HR to streamline, scale, and empower their workforce.
        </Text>

        <Button
          size="lg"
          radius="xl"
          variant="gradient"
          gradient={{ from: "teal", to: "cyan", deg: 90 }}
          data-aos="zoom-in"
          data-aos-delay="200"
          styles={{
            root: {
              transition: "all 0.3s ease",
              "&:hover": {
                transform: "scale(1.07)",
              },
            },
          }}
        >
          Get Started Now
        </Button>
      </Stack>
    </Box>
  );
};

export default CTASection;
