import '@mantine/core/styles.css';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import './index.css';
import SolutionsSection from './components/SolutionsSection';
import WhyRashriSection from './components/WhyRashriSection';
import CTASection from './components/CTASection';
import Footer from './components/Footer';

import {
  MantineProvider,
  Container,
  Title,
  Text,
  Button,
  Stack,
  Box,
  Grid,
  Card
} from '@mantine/core';


function App() {
  return (
    <MantineProvider>
      <Box
        style={{
          minHeight: '100vh',
          overflowX: 'hidden',
          backgroundColor: '#fff',
        }}
      >
      <Header />
      <HeroSection />
      <SolutionsSection />
      <WhyRashriSection /> 
      <CTASection />      {/* ✅ CTA section */}
      <Footer />             {/* ✅ Footer */}

        {/* Hero Section */}
        <Box bg="gray.1" py={80}>
          <Container size="lg">
            <Stack align="center" gap="md">
              <Title order={1} style={{ textAlign: 'center', fontWeight: 800 }}>
                Transforming HR for the Modern Workforce
              </Title>
              <Text size="lg" style={{ textAlign: 'center', color: 'dimmed', maxWidth: 650 }}>
                Rashri HR offers human-first, tech-powered HR solutions for dynamic businesses.
              </Text>
              <Button radius="xl" size="md" mt="md">Book a Demo</Button>
            </Stack>
          </Container>
        </Box>

        {/* Who We Are */}
        <Box py="xl">
          <Container size="lg">
            <Text
              size="lg"
              style={{ textAlign: 'center', color: 'dimmed', maxWidth: 700, margin: '0 auto' }}
            >
              We are Rashri HR Consultancy and Services Pvt. Ltd. — creators of the FORA HR platform...
            </Text>
          </Container>
        </Box>

        {/* Offerings */}
        <Box py="xl" bg="gray.0">
          <Container size="lg">
            <Title order={2} style={{ textAlign: 'center', marginBottom: '1rem' }}>
              What We Offer
            </Title>
            <Grid>
              {[
                'FORA HR Platform',
                'Recruitment & BGV',
                'Payroll & Compliance',
                'Interview AI & Resume Scoring',
                'Employee Benefits (FORA PPL)',
              ].map((service, idx) => (
                <Grid.Col span={{ base: 12, sm: 6, md: 4 }} key={idx}>
                  <Card shadow="sm" padding="lg" radius="md" withBorder>
                    <Title order={4}>{service}</Title>
                    <Text size="sm" color="dimmed">Short blurb coming soon...</Text>
                  </Card>
                </Grid.Col>
              ))}
            </Grid>
          </Container>
        </Box>

        {/* Why Rashri HR */}
        <Box py="xl">
          <Container size="lg">
            <Title order={2} style={{ textAlign: 'center', marginBottom: '1rem' }}>
              Why Choose Rashri HR?
            </Title>
            <Grid>
              {[
                'Tech-Driven, Human-Focused',
                'Multi-Tenant SaaS Platform',
                'Compliance Made Easy',
                'Proven HR Experts & Consultants'
              ].map((item, idx) => (
                <Grid.Col span={{ base: 12, sm: 6, md: 3 }} key={idx}>
                  <Card withBorder padding="lg" radius="md" shadow="xs">
                    <Text fw={600}>{item}</Text>
                  </Card>
                </Grid.Col>
              ))}
            </Grid>
          </Container>
        </Box>

        {/* CTA */}
        <Box bg="blue.0" py="xl">
          <Container size="lg">
            <Stack align="center" gap="sm">
              <Title order={3} style={{ textAlign: 'center' }}>
                See Rashri HR in Action
              </Title>
              <Text size="md" style={{ textAlign: 'center', color: 'dimmed' }}>
                Schedule a walkthrough of FORA HR and experience next-gen HR tech
              </Text>
              <Button radius="xl" size="md" mt="md" color="blue">Request a Demo</Button>
            </Stack>
          </Container>
        </Box>

      </Box>
    </MantineProvider>
  );
}

export default App;
