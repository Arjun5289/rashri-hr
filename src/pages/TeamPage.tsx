import { Box, Container, Text, Title, Stack, Button } from "@mantine/core";

const TeamPage = () => {
  return (
    <Box py={80} id="team">
      <Container size="lg">
        <Stack align="center" gap="md">
          <Title order={2}>Meet Our Team</Title>
          
          <Text
            size="lg"
            style={{ textAlign: "center", maxWidth: 600 }}
            color="dimmed"
          >
            At Rashri HR, we pride ourselves on quality and precision. Currently led by a seasoned HR expert
            with over 15 years of experience across diverse industries, our team is dedicated to
            delivering excellence in every project.
          </Text>

          <Text
            size="lg"
            style={{ textAlign: "center", maxWidth: 600 }}
            color="dimmed"
          >
            We’re growing! As we expand, we will be introducing more talented HR professionals
            and industry specialists to serve you better. Stay tuned for new faces and expertise.
          </Text>

          <Button
            size="md"
            color="blue"
            radius="md"
            component="a"
            href="/careers"
            mt="md"
          >
            Join Our Team
          </Button>
        </Stack>
      </Container>
    </Box>
  );
};

export default TeamPage;
