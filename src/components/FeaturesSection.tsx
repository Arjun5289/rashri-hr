// src/components/FeaturesSection.tsx
import { Box, SimpleGrid, Title, Text, Paper } from "@mantine/core";

const features = [
  { title: "Smart Payroll", description: "Automated salary processing with tax compliance." },
  { title: "AI-Powered Recruitment", description: "Resume scoring, interview scheduling, JD-based question suggestions." },
  { title: "Geo-fenced Attendance", description: "Location-restricted clock-ins for security and accuracy." },
  { title: "Employee Surveys", description: "Engage employees with customizable surveys and feedback tools." },
];

const FeaturesSection = () => (
  <Box py={80} px="md" bg="white">
    <Title order={2} size="h3" fw={700} ta="center" mb="xl">
      Platform Features
    </Title>
    <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="lg">
      {features.map((f, idx) => (
        <Paper key={idx} p="lg" shadow="sm" radius="md" withBorder>
          <Title order={4}>{f.title}</Title>
          <Text c="dimmed">{f.description}</Text>
        </Paper>
      ))}
    </SimpleGrid>
  </Box>
);

export default FeaturesSection;
