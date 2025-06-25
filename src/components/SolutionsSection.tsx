import { Box, Container, Grid, Title, Text, Paper } from "@mantine/core";

const solutions = [
  {
    title: "Streamlined Hiring",
    description:
      "Automated job matching, resume scoring, and interview scheduling to reduce hiring time.",
  },
  {
    title: "Payroll & Compliance",
    description:
      "Automated payroll calculation with tax deductions, statutory compliance, and audit trails.",
  },
  {
    title: "Leave & Attendance",
    description:
      "AI-assisted leave planning and geo-tagged attendance with QR code or selfie verification.",
  },
  {
    title: "Background Verification (BGV)",
    description:
      "Automated BGV checks using AI for reference validation, criminal record checks, and more.",
  },
  {
    title: "Employee Benefits",
    description:
      "Offer custom discounts and rewards across travel, dining, healthcare, and more — no vouchers needed.",
  },
  {
    title: "HR Analytics",
    description:
      "Track workforce productivity, attrition trends, and engagement scores from a unified dashboard.",
  },
];

const SolutionsSection = () => {
  return (
    <Box py={80} id="solutions" bg="gray.1">
      <Container size="lg">
        <Title order={2} ta="center" mb={40} data-aos="fade-up" data-aos-duration="600">
          What We Offer
        </Title>
        <Grid>
          {solutions.map((item, idx) => (
            <Grid.Col
              span={{ base: 12, md: 6 }}
              key={idx}
              data-aos="fade-up"
              data-aos-duration="600"
              data-aos-delay={100 * (idx + 1)}
            >
              <Paper shadow="sm" radius="md" p="lg" withBorder>
                <Title order={4}>{item.title}</Title>
                <Text c="dimmed" mt="xs">
                  {item.description}
                </Text>
              </Paper>
            </Grid.Col>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default SolutionsSection;
