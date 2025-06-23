import { Box, Container, Text, Group } from '@mantine/core';

export default function Footer() {
  return (
    <Box py="lg" bg="gray.1">
      <Container size="lg">
        <Group justify="space-between" wrap="wrap">
          <Text size="sm">
            © {new Date().getFullYear()} Rashri HR Consultancy & Services Pvt. Ltd. All rights reserved.
          </Text>
          <Text size="sm" c="dimmed">
            Contact: anusha.ganapathy@forahr.com | www.forahr.com
          </Text>
        </Group>
      </Container>
    </Box>
  );
}
