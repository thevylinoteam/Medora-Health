"use client";

import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAppointmentsAction } from "@/redux/actions/appointment-action/appointment-action";
import type { AppDispatch, RootState } from "@/redux/store";
import type { Appointment } from "@/app/types/appointment";
import Link from "next/link";
import { 
  Title, 
  Text, 
  SimpleGrid, 
  Paper, 
  Group, 
  Box, 
  Badge, 
  ThemeIcon,
  Stack,
  Button,
  Timeline,
  Divider,
  ActionIcon
} from "@mantine/core";
import { 
  Calendar, 
  CheckCircle, 
  Activity, 
  Pill, 
  Clock, 
  Heart, 
  FileText,
  ChevronRight,
  Plus
} from "lucide-react";

export default function PatientDashboard() {
  const dispatch = useDispatch() as AppDispatch;
  const user = useSelector((state: RootState) => state.auth.loginData);
  const appointments = useSelector(
    (state: RootState) => state.appointment.appointments,
  );

  useEffect(() => {
    if (user?.uid) dispatch(fetchAppointmentsAction({ patientId: user.uid }));
  }, [dispatch, user?.uid]);

  const upcoming = appointments.filter(
    (a: Appointment) => a.status !== "completed" && a.status !== "cancelled",
  );
  const completed = appointments.filter(
    (a: Appointment) => a.status === "completed",
  );

  return (
    <Box className="p-2 md:p-6 min-h-screen">
      {/* Header */}
      <Group justify="space-between" mb={40} align="flex-end">
        <Stack gap={4}>
          <Group gap="xs">
            <Heart className="text-rose-500" size={20} />
            <Text fw={700} size="xs" c="cyan.4" className="uppercase tracking-[0.2em]">Patient Portal</Text>
          </Group>
          <Title order={1} className="text-4xl font-black text-white tracking-tight">
            Hi, {user?.displayName?.split(' ')[0] || 'Member'}
          </Title>
        </Stack>
        
        <Group>
          <Link href="/appointments/create">
            <Button 
              leftSection={<Plus size={18} />} 
              variant="gradient" 
              gradient={{ from: 'cyan.5', to: 'blue.7' }}
              radius="md"
              className="shadow-lg shadow-cyan-500/20"
            >
              Book Appointment
            </Button>
          </Link>
        </Group>
      </Group>

      <SimpleGrid cols={{ base: 1, md: 3 }} spacing="xl">
        {/* Left Column: Stats & Upcoming */}
        <Box className="md:col-span-2">
          <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="lg" mb="xl">
            <Paper p="xl" radius="lg" className="bg-[#0f172a]/40 border border-white/10 backdrop-blur-md">
              <Group gap="md">
                 <ThemeIcon size={48} radius="md" variant="light" color="blue"><Calendar size={24}/></ThemeIcon>
                 <div>
                   <Text size="xs" fw={700} c="gray.5" className="uppercase tracking-widest">Upcoming</Text>
                   <Title order={2} className="text-2xl font-black text-white">{upcoming.length}</Title>
                 </div>
              </Group>
            </Paper>
            <Paper p="xl" radius="lg" className="bg-[#0f172a]/40 border border-white/10 backdrop-blur-md">
              <Group gap="md">
                 <ThemeIcon size={48} radius="md" variant="light" color="green"><CheckCircle size={24}/></ThemeIcon>
                 <div>
                   <Text size="xs" fw={700} c="gray.5" className="uppercase tracking-widest">Completed</Text>
                   <Title order={2} className="text-2xl font-black text-white">{completed.length}</Title>
                 </div>
              </Group>
            </Paper>
          </SimpleGrid>

          <Paper p="xl" radius="lg" className="bg-[#0f172a]/40 border border-white/10 backdrop-blur-md min-h-[400px]">
            <Group justify="space-between" mb="xl">
              <Title order={3} className="text-xl font-bold text-white">Treatment Timeline</Title>
              <Badge variant="light" color="cyan">Active Journey</Badge>
            </Group>

            {upcoming.length ? (
              <Timeline active={0} bulletSize={36} lineWidth={2} color="cyan">
                {upcoming.map((a: Appointment) => {
                  const t = a.scheduledAt ? new Date(a.scheduledAt as any) : null;
                  return (
                    <Timeline.Item 
                      key={a.id} 
                      bullet={<Clock size={16} />} 
                      title={<Text fw={700} c="white">Consultation with Dr. {a.doctorId}</Text>}
                    >
                      <Text c="gray.5" size="sm" mb={4}>{t ? t.toLocaleString() : 'Date Pending'}</Text>
                      <Badge variant="dot" color={a.status === 'confirmed' ? 'green' : 'orange'}>{a.status}</Badge>
                    </Timeline.Item>
                  );
                })}
              </Timeline>
            ) : (
                <Stack align="center" justify="center" py={60} gap="md">
                    <ThemeIcon size={64} radius="xl" variant="light" color="gray"><Calendar size={32}/></ThemeIcon>
                    <Text c="gray.5" ta="center">No upcoming visits. Stay proactive about your health!</Text>
                </Stack>
            )}
          </Paper>
        </Box>

        {/* Right Column: Quick Links & Summary */}
        <Stack gap="xl">
           <Paper p="xl" radius="lg" className="bg-[#0f172a]/40 border border-white/10 backdrop-blur-md">
              <Title order={4} className="text-lg font-bold text-white mb-6">Patient Toolkit</Title>
              <Stack gap="md">
                <Link href="/prescriptions">
                   <Button fullWidth variant="light" color="blue" h={50} radius="md" justify="space-between" rightSection={<ChevronRight size={18}/>}>
                      <Group gap="md"><Pill size={18}/><Text fw={600}>My Prescriptions</Text></Group>
                   </Button>
                </Link>
                <Link href="/appointments">
                   <Button fullWidth variant="light" color="cyan" h={50} radius="md" justify="space-between" rightSection={<ChevronRight size={18}/>}>
                      <Group gap="md"><FileText size={18}/><Text fw={600}>Visit History</Text></Group>
                   </Button>
                </Link>
                <Link href="/api/ai/explain">
                   <Button fullWidth variant="light" color="purple" h={50} radius="md" justify="space-between" rightSection={<ChevronRight size={18}/>}>
                      <Group gap="md"><Activity size={18}/><Text fw={600}>AI Health Insight</Text></Group>
                   </Button>
                </Link>
              </Stack>
           </Paper>

           <Paper p="xl" radius="lg" className="bg-gradient-to-br from-cyan-500/10 to-blue-600/10 border border-cyan-500/20 backdrop-blur-md relative overflow-hidden">
              <Box className="absolute -right-4 -bottom-4 opacity-10 rotate-12"><Heart size={120} /></Box>
              <Title order={4} className="text-lg font-bold text-white mb-2">Health Tip</Title>
              <Text size="sm" c="gray.4" mb="xl">Drinking lemon water in the morning can help boost your immune system and hydration levels.</Text>
              <Divider mb="xl" color="white/10" />
              <Group justify="space-between">
                <Text size="xs" fw={700} c="cyan.4">HOSPITAL STATUS</Text>
                <Badge color="green" variant="filled" size="sm">Normal</Badge>
              </Group>
           </Paper>
        </Stack>
      </SimpleGrid>
    </Box>
  );
}
