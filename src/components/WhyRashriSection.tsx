import { Box, List, Stack, Text, Title } from "@mantine/core";
import { IconCheck } from "@tabler/icons-react";

const features = [
  "Automated Payroll & Compliance",
  "Smart Resume Scoring & Interview Scheduling",
  "Comprehensive Leave & Attendance Tracking",
  "Employee Benefits & Reward Platform",
  "Customizable Dashboards for HR/Admins",
];

const WhyRashriSection = () => {
  return (
    <Box
      py={100}
      px="md"
      bg="gray.0"
      style={{ minHeight: "100vh" }}
      id="why-rashri"
    >
      <Stack gap="lg" align="center">
        <Title order={2} fw={700} mb={20} data-aos="fade-up" data-aos-duration="600">
          Why Choose Rashri HR?
        </Title>

        <Text
          size="lg"
          c="dimmed"
          maw={600}
          style={{ textAlign: "center" }}
          data-aos="fade-up"
          data-aos-delay="100"
        >
          We’re reimagining HR for businesses that want more than just software — they want strategic transformation.
        </Text>

        <List spacing="lg" size="md" icon={<IconCheck size={20} color="teal" />} style={{ maxWidth: 600 }}>
          {features.map((item, index) => (
            <List.Item key={index} data-aos="zoom-in" data-aos-delay={200 + index * 100}>
              {item}
            </List.Item>
          ))}
        </List>
      </Stack>
    </Box>
  );
};

export default WhyRashriSection;
