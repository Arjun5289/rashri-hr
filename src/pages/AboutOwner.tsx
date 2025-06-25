import { Box, Container, Stack, Text, Title, Image } from "@mantine/core";

const AboutOwner = () => {
  return (
    <Box py={80} id="about-owner">
      <Container size="lg">
        <Stack align="center" gap="md">
          <Title order={1} fw={800}>
            Meet Our Founder
          </Title>
          
          <Image
            src="/founder.png" // Add founder's image here
            alt="Founder Anusha Ganapathy"
            width={180}
            radius="50%"
            data-aos="zoom-in"
            data-aos-delay="100"
          />

          <Text
            size="lg"
            c="dimmed"
            maw={700}
            style={{ textAlign: "center" }}
            data-aos="fade-up"
            data-aos-delay="200"
          >
            Anusha Ganapathy is an accomplished HR professional with over 15 years of experience across multinational firms and dynamic startups. She has successfully handled end-to-end HR roles, including talent acquisition, payroll processing, statutory compliance, policy drafting, employee benefits, and organizational development.
            <br />
            <br />
            As the founder of Rashri HR Consultancy and Services, Anusha brings a deep understanding of business and human resources. Her focus is to enable businesses to build compliant, productive, and people-centric workplaces. 
            <br />
            <br />
            Anusha’s approach blends a strategic outlook with a hands-on mindset, making her a trusted partner for organizations looking to streamline HR operations, build strong teams, and foster long-lasting employee relationships. 
            <br />
            <br />
            Under her guidance, Rashri HR aims to transform HR services — making them seamless, compliant, and tailored for the growth of businesses across industries.
          </Text>
        </Stack>
      </Container>
    </Box>
  );
};

export default AboutOwner;
