"use client";

import Link from 'next/link';
import { Button, Container, Group, Text, Title, SimpleGrid, Card, Box, Stack, Anchor } from '@mantine/core';
import { Activity, Calendar, Pill, Brain, Heart, Stethoscope, ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <Box className="min-h-screen bg-[#020617] text-white selection:bg-cyan-500/30 overflow-x-hidden font-sans">
      {/* Dynamic Background */}
      <Box className="fixed inset-0 overflow-hidden pointer-events-none">
        <Box 
          className="absolute -top-[10%] -left-[10%] w-[60%] h-[60%] bg-cyan-600/10 blur-[150px] rounded-full animate-pulse" 
          style={{ animationDuration: '8s' }}
        />
        <Box 
          className="absolute top-[30%] -right-[10%] w-[50%] h-[50%] bg-blue-600/10 blur-[150px] rounded-full" 
          style={{ animationDelay: '2s' }}
        />
        <Box className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03]" />
      </Box>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-[100] border-b border-white/5 bg-[#020617]/70 backdrop-blur-2xl">
        <Container size="lg" className="h-20 flex items-center justify-between">
          <Group gap="xs" className="cursor-pointer hover:opacity-80 transition-opacity">
            <Box className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-cyan-500/20 rotate-3 hover:rotate-0 transition-transform">
              <Stethoscope size={22} color="white" />
            </Box>
            <Text fw={900} size="xl" className="tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-gray-500">
              ClinicAI
            </Text>
          </Group>
          <Group gap="xl" className="hidden md:flex">
             <Anchor href="#features" c="gray.4" size="sm" fw={600} className="hover:text-cyan-400 transition-colors">Features</Anchor>
             <Anchor href="#about" c="gray.4" size="sm" fw={600} className="hover:text-cyan-400 transition-colors">About</Anchor>
             <Anchor href="#testimonials" c="gray.4" size="sm" fw={600} className="hover:text-cyan-400 transition-colors">Reviews</Anchor>
          </Group>
          <Group gap="md">
             <Link href="/login">
               <Button variant="subtle" color="gray" className="text-gray-300 hover:text-white hover:bg-white/5 transition-all">Sign In</Button>
             </Link>
             <Link href="/signup">
               <Button 
                variant="gradient" 
                gradient={{ from: 'cyan.5', to: 'blue.7' }} 
                radius="md"
                className="shadow-xl shadow-cyan-500/20 px-8 hover:scale-[1.02] active:scale-[0.98] transition-all"
               >
                 Get Started
               </Button>
             </Link>
          </Group>
        </Container>
      </nav>

      {/* Hero Section */}
      <Container size="lg" className="relative z-10 pt-48 pb-32">
        <Stack align="center" gap={40} className="text-center">
          <Box className="px-5 py-2 rounded-full border border-cyan-500/20 bg-cyan-500/5 backdrop-blur-md animate-fade-in shadow-[0_0_20px_rgba(6,182,212,0.1)]">
            <Group gap="xs">
              <Box className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
              <Text size="xs" fw={700} className="uppercase tracking-widest text-cyan-400">
                Future of Healthcare Management
              </Text>
            </Group>
          </Box>
          
          <Title className="text-6xl md:text-8xl lg:text-[100px] font-black tracking-[calc(-0.04em)] leading-[0.95] max-w-4xl">
            Precision Care, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500 animate-gradient-x py-2 drop-shadow-[0_0_15px_rgba(6,182,212,0.3)]">
              Redefined.
            </span>
          </Title>
          
          <Text size="xl" className="text-gray-400 max-w-2xl leading-relaxed font-medium">
            Step into a premium medical ecosystem. From AI-driven diagnostics to seamless 
            patient journeys, ClinicAI empowers your practice with modern intelligence.
          </Text>

          <Group gap="xl" mt="xl" className="flex-col sm:flex-row">
            <Link href="/signup">
              <Button 
                size="xl" 
                radius="lg" 
                variant="gradient" 
                gradient={{ from: 'cyan.4', to: 'blue.6' }}
                className="shadow-[0_20px_50px_-10px_rgba(6,182,212,0.4)] px-12 h-[70px] text-lg hover:scale-[1.05] transition-all duration-300"
                rightSection={<ArrowRight size={22} />}
              >
                Launch Platform
              </Button>
            </Link>
            <Link href="#features">
              <Button 
                size="xl" 
                radius="lg" 
                variant="outline" 
                color="cyan.4" 
                className="px-12 h-[70px] text-lg border-2 hover:bg-cyan-500/10 backdrop-blur-sm transition-all"
              >
                Discover More
              </Button>
            </Link>
          </Group>

          {/* Featured Image with Glass Frame */}
          <Box className="relative mt-20 w-full max-w-5xl group">
              <Box className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-[40px] blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200" />
              <Box className="relative aspect-[16/9] rounded-[36px] border border-white/10 bg-white/5 backdrop-blur-md overflow-hidden shadow-2xl">
                  {/* Hero Image */}
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                    style={{ backgroundImage: "url('/assets/images/hero_bg.jpg')" }}
                  />
                  <Box className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent opacity-60" />
                  
                  {/* Floating Notification UI Elements */}
                  <Box className="absolute top-10 left-10 p-4 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl animate-float">
                      <Group gap="sm">
                        <Box className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center"><Activity size={20} className="text-green-400"/></Box>
                        <Stack gap={0}>
                          <Text size="xs" fw={700} c="white">Patient Pulse</Text>
                          <Text size="10px" c="gray.4">Stable · 72 BPM</Text>
                        </Stack>
                      </Group>
                  </Box>

                  <Box className="absolute bottom-10 right-10 p-4 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl animate-float" style={{ animationDelay: '2s' }}>
                      <Group gap="sm">
                        <Box className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center"><Calendar size={20} className="text-blue-400"/></Box>
                        <Stack gap={0}>
                          <Text size="xs" fw={700} c="white">Next Appointment</Text>
                          <Text size="10px" c="gray.4">10:30 AM · Dr. Smith</Text>
                        </Stack>
                      </Group>
                  </Box>
              </Box>
          </Box>
        </Stack>
      </Container>

      {/* Features Grid */}
      <Box id="features" className="py-40 relative z-10">
        <Container size="lg">
          <Stack align="center" gap="xs" mb={80} className="text-center">
            <Text fw={800} size="sm" className="uppercase tracking-[0.2em] text-cyan-500">The Ecosystem</Text>
            <Title size="h1" fw={900} className="text-4xl md:text-6xl tracking-tight">Everything your practice needs.</Title>
          </Stack>
          
          <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }} spacing={30}>
            <FeatureCard 
              icon={<Heart size={24} />} 
              title="Patient Management" 
              desc="Comprehensive EMR system for tracking history and vitals with precision."
              imageUrl="/assets/images/medical-tech.jpg"
            />
            <FeatureCard 
              icon={<Calendar size={24}/>} 
              title="Smart Appointments" 
              desc="Intelligent scheduling that eliminates overlaps and reduces wait times."
              imageUrl="/assets/images/clinic-modern.jpg"
            />
            <FeatureCard 
              icon={<Pill size={24} />} 
              title="Digital Prescriptions" 
              desc="Secure Rx generation with one-click PDF export for pharmacies."
              imageUrl="/assets/images/card-medical.jpg"
            />
            <FeatureCard 
              icon={<Brain size={24} />} 
              title="AI Support" 
              desc="Smart insights and automated reporting for doctors and admin staffs."
              imageUrl="/assets/images/hero_bg.jpg"
            />
          </SimpleGrid>
        </Container>
      </Box>

      {/* Stats Bar */}
      <Box className="py-32 relative z-10 bg-[#020617]/50 backdrop-blur-xl border-y border-white/5">
        <Container size="lg">
          <Group justify="space-around" className="text-center gap-y-12">
            <StatBox value="5K+" label="Active Patients" />
            <StatBox value="120+" label="Verified Clinics" />
            <StatBox value="15K+" label="Analytic Reports" />
            <StatBox value="100%" label="HIPAA Compliance" />
          </Group>
        </Container>
      </Box>

      {/* CTA Section */}
      <Box className="py-32 relative z-10 overflow-hidden">
        <Box className="absolute top-0 right-0 w-[30%] h-[30%] bg-blue-600/10 blur-[100px] rounded-full" />
        <Container size="sm" className="text-center">
          <Stack gap="xl">
            <Title size="h1" className="text-4xl md:text-5xl font-extrabold tracking-tight">
              Ready to modernize your clinic?
            </Title>
            <Text size="lg" className="text-gray-400">
              Join the new era of healthcare management. Secure, fast, and intelligent.
            </Text>
            <Link href="/login">
              <Button 
                size="xl" 
                radius="md" 
                variant="gradient" 
                gradient={{ from: 'cyan', to: 'blue' }}
                className="shadow-xl shadow-cyan-500/20 px-12"
              >
                Enter System Now
              </Button>
            </Link>
          </Stack>
        </Container>
      </Box>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12 bg-black/20">
        <Container size="lg">
          <Group justify="space-between" className="text-gray-500">
            <Group gap="xs">
              <Stethoscope size={20} />
              <Text fw={700}>ClinicAI</Text>
            </Group>
            <Text size="xs">© 2024 ClinicAI. Built for excellence in healthcare.</Text>
            <Group gap="xl">
              <Text size="xs" className="cursor-pointer hover:text-white">Privacy</Text>
              <Text size="xs" className="cursor-pointer hover:text-white">Terms</Text>
            </Group>
          </Group>
        </Container>
      </footer>

      <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-30px); }
        }
        .animate-float {
          animation: float 8s ease-in-out infinite;
        }
        .animate-gradient-x {
           background-size: 200% 200%;
           animation: gradient-x 12s ease infinite;
        }
        @keyframes gradient-x {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-fade-in {
          animation: fadeIn 1s ease-out forwards;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </Box>
  );
}

function FeatureCard({ icon, title, desc, imageUrl }: { icon: React.ReactNode, title: string, desc: string, imageUrl?: string }) {
  return (
    <Card className="bg-[#0f172a]/40 border border-white/10 p-0 rounded-[32px] overflow-hidden hover:border-cyan-500/50 transition-all duration-500 hover:-translate-y-3 group backdrop-blur-xl">
      {imageUrl && (
        <Box className="h-48 overflow-hidden relative">
          <div 
            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
            style={{ backgroundImage: `url('${imageUrl}')` }}
          />
          <Box className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-transparent to-transparent" />
          <Box className="absolute bottom-4 left-6 w-12 h-12 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 flex items-center justify-center text-cyan-400">
            {icon}
          </Box>
        </Box>
      )}
      <Box p="xl">
        <Title order={3} size="h4" className="text-white mb-3 tracking-tight font-bold">{title}</Title>
        <Text size="sm" className="text-gray-400 leading-relaxed font-medium">{desc}</Text>
      </Box>
    </Card>
  );
}

function StatBox({ value, label }: { value: string, label: string }) {
  return (
    <Stack gap={4}>
      <Text className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-500">
        {value}
      </Text>
      <Text size="xs" fw={700} className="uppercase tracking-widest text-cyan-500">
        {label}
      </Text>
    </Stack>
  );
}
