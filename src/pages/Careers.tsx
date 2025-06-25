import { Box, Button, Container, Stack, Text, TextInput, FileInput, Title } from "@mantine/core";

const Careers = () => {
  return (
    <Box py={80} id="careers">
      <Container size="sm">
        <Stack gap="md" align="center">
          <Title order={2} fw={700}>
            Careers at Rashri HR
          </Title>
          
          <Text size="lg" c="dimmed" style={{ textAlign: "center", maxWidth: 600 }}>
            We’re always looking for passionate HR professionals and technologists
            who want to help transform workplaces. Share your resume and let us know
            how you can contribute to our growing team.
          </Text>

          <TextInput
            label="Email Address"
            placeholder="you@example.com"
            required
            style={{ width: "100%" }}
            data-aos="fade-up"
            data-aos-delay="100"
          />

          <FileInput
            label="Upload Your Resume"
            placeholder="Choose a file..."
            accept=".pdf,.doc,.docx"
            required
            style={{ width: "100%" }}
            data-aos="fade-up"
            data-aos-delay="200"
          />

          <Button
            size="lg"
            radius="md"
            variant="gradient"
            gradient={{ from: "teal", to: "cyan", deg: 90 }}
            data-aos="zoom-in"
            data-aos-delay="300"
            styles={{
              root: {
                transition: "all 0.3s ease",
                "&:hover": {
                  transform: "scale(1.07)",
                },
              },
            }}
          >
            Submit Application
          </Button>
        </Stack>
      </Container>
    </Box>
  );
};

export default Careers;
