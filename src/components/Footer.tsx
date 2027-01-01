import { Box, Container, Text, Group } from "@mantine/core";

export default function Footer() {
  return (
    <Box py="lg" bg="gray.1" data-aos="fade-up" data-aos-duration="600">
      <Container size="lg">
        <Group justify="space-between" wrap="wrap">
          <Text size="sm" data-aos="fade-right">
            © {new Date().getFullYear()} Rashri HR Consultancy & Services Pvt. Ltd. All rights reserved.
          </Text>
          <Text size="sm" c="dimmed" data-aos="fade-left" data-aos-delay="100">
            Contact: <a href="mailto:Anusha.ganapathy@rashri-hr.com">Anusha.ganapathy@rashri-hr.com</a> |{" "}
            <a href="https://www.forahr.com" target="_blank" rel="noopener noreferrer">www.forahr.com</a>
          </Text>
        </Group>
      </Container>
    </Box>
  );
}
