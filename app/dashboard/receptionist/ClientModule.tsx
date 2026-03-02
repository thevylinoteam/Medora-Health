"use client";
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPatientsAction } from '@/redux/actions/patient-action/patient-action';
import { fetchAppointmentsAction, updateAppointmentAction } from '@/redux/actions/appointment-action/appointment-action';
import type { AppDispatch, RootState } from '@/redux/store';
import Link from 'next/link';
import { 
  Title, 
  Text, 
  SimpleGrid, 
  Paper, 
  Group, 
  Box, 
  Table, 
  Badge, 
  ThemeIcon,
  Stack,
  Button,
  ActionIcon,
  Tooltip,
  Divider
} from "@mantine/core";
import { 
  Users, 
  Calendar, 
  Clock, 
  CheckCircle, 
  Plus, 
  ArrowRight,
  UserPlus,
  CalendarCheck,
  Check,
  X,
  PhoneCall
} from "lucide-react";

const StatCard = ({
  icon: Icon,
  label,
  value,
  color,
}: {
  icon: any;
  label: string;
  value: number;
  color: string;
}) => (
  <Paper 
    p="xl" 
    radius="lg" 
    className="bg-[#0f172a]/40 border border-white/10 backdrop-blur-md hover:border-cyan-500/30 transition-all group"
  >
    <Group justify="space-between" mb="xs">
      <ThemeIcon 
        size={48} 
        radius="md" 
        variant="light" 
        color={color}
        className="group-hover:scale-110 transition-transform"
      >
        <Icon size={24} />
      </ThemeIcon>
    </Group>
    <Stack gap={0}>
      <Text size="xs" fw={700} c="gray.5" className="uppercase tracking-widest">{label}</Text>
      <Title order={2} className="text-2xl font-black text-white">{value}</Title>
    </Stack>
  </Paper>
);

export default function ReceptionistClient() {
  const dispatch = useDispatch() as AppDispatch;
  const patients = useSelector((state: RootState) => state.patient.patients);
  const appointments = useSelector((state: RootState) => state.appointment.appointments);

  useEffect(() => {
    dispatch(fetchPatientsAction());
    dispatch(fetchAppointmentsAction());
  }, [dispatch]);

  const pending = appointments.filter((a: any) => a.status === 'pending');
  const confirmed = appointments.filter((a: any) => a.status === 'confirmed');

  const confirm = (id: string) => dispatch(updateAppointmentAction(id, { status: 'confirmed' }));
  const cancel = (id: string) => dispatch(updateAppointmentAction(id, { status: 'cancelled' }));

  return (
    <Box className="p-2 md:p-6 min-h-screen">
      {/* Header */}
      <Group justify="space-between" mb={40} align="flex-end">
        <Stack gap={4}>
          <Group gap="xs">
            <PhoneCall className="text-cyan-400" size={20} />
            <Text fw={700} size="xs" c="cyan.4" className="uppercase tracking-[0.2em]">Front Desk Management</Text>
          </Group>
          <Title order={1} className="text-4xl font-black text-white tracking-tight">Reception Hub</Title>
        </Stack>
        
        <Group>
          <Link href="/patients/create">
            <Button 
              leftSection={<UserPlus size={18} />} 
              variant="gradient" 
              gradient={{ from: 'cyan.5', to: 'blue.7' }}
              radius="md"
              className="shadow-lg shadow-cyan-500/20"
            >
              Register Patient
            </Button>
          </Link>
        </Group>
      </Group>

      {/* Stats Grid */}
      <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="lg" mb={40}>
        <StatCard icon={Users} label="Active Patients" value={patients.length} color="blue" />
        <StatCard icon={Clock} label="Awaiting Action" value={pending.length} color="orange" />
        <StatCard icon={CheckCircle} label="Confirmed Today" value={confirmed.length} color="green" />
      </SimpleGrid>

      <SimpleGrid cols={{ base: 1, lg: 3 }} spacing="xl">
        {/* Pending Confirmations */}
        <Box className="lg:col-span-2">
          <Paper p="xl" radius="lg" className="bg-[#0f172a]/40 border border-white/10 backdrop-blur-md">
            <Group justify="space-between" mb="xl">
              <Group gap="sm">
                <ThemeIcon variant="light" color="orange" radius="md"><CalendarCheck size={18}/></ThemeIcon>
                <Title order={3} className="text-xl font-bold text-white">Pending Confirmation</Title>
              </Group>
              <Link href="/appointments">
                <Button variant="subtle" color="cyan" size="compact-sm" rightSection={<ArrowRight size={14}/>}> 
                   Manage All
                </Button>
              </Link>
            </Group>

            {pending.length ? (
              <Box className="overflow-x-auto">
                <Table variant="unstyled" verticalSpacing="md" className="text-white">
                  <thead>
                    <tr className="border-b border-white/5">
                      <th className="text-gray-500 font-bold uppercase text-[10px] tracking-widest pb-4 text-left">Patient</th>
                      <th className="text-gray-500 font-bold uppercase text-[10px] tracking-widest pb-4 text-left">Scheduled time</th>
                      <th className="text-gray-500 font-bold uppercase text-[10px] tracking-widest pb-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pending.map((a: any) => {
                      const t = a.scheduledAt?.seconds ? new Date(a.scheduledAt.seconds * 1000) : a.scheduledAt ? new Date(a.scheduledAt) : null;
                      return (
                        <tr key={a.id} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors group">
                          <td className="py-4 font-semibold text-sm">{a.patientName || a.patientId}</td>
                          <td className="py-4 text-gray-400 text-sm">
                            {t ? t.toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' }) : '-'}
                          </td>
                          <td className="py-4 text-right">
                             <Group gap="xs" justify="flex-end">
                                <Tooltip label="Confirm Appointment">
                                   <ActionIcon variant="light" color="green" onClick={() => confirm(a.id)}><Check size={16} /></ActionIcon>
                                </Tooltip>
                                <Tooltip label="Cancel">
                                   <ActionIcon variant="light" color="red" onClick={() => cancel(a.id)}><X size={16} /></ActionIcon>
                                </Tooltip>
                             </Group>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </Table>
              </Box>
            ) : (
                <Stack align="center" py={60} gap="md">
                    <ThemeIcon size={64} radius="xl" variant="light" color="gray"><Clock size={32}/></ThemeIcon>
                    <Text c="gray.5">All appointments are handled!</Text>
                </Stack>
            )}
          </Paper>
        </Box>

        {/* Action Board */}
        <Box>
           <Paper p="xl" radius="lg" className="bg-[#0f172a]/40 border border-white/10 backdrop-blur-md h-full">
              <Title order={3} className="text-xl font-bold text-white mb-6">Quick Actions</Title>
              <Stack gap="md">
                <Link href="/appointments/create">
                   <Button fullWidth variant="light" color="cyan" h={50} radius="md" justify="space-between" rightSection={<Plus size={18}/>}> 
                      <Text fw={600}>Book New Visit</Text>
                   </Button>
                </Link>
                <Link href="/patients">
                   <Button fullWidth variant="subtle" color="gray" h={50} radius="md" justify="space-between" rightSection={<ArrowRight size={18}/>}> 
                      <Text fw={600}>Search Records</Text>
                   </Button>
                </Link>
                <Divider my="md" label="Information" labelPosition="center" color="white/5" />
                <Paper p="md" radius="md" bg="blue.9/10" border="1px solid rgba(59, 130, 246, 0.2)">
                   <Text size="xs" fw={700} c="blue.4" mb={4}>SHIFT STATUS</Text>
                   <Text size="sm" c="gray.4">You are currently handling the morning shift (08:00 - 14:00).</Text>
                </Paper>
              </Stack>
           </Paper>
        </Box>
      </SimpleGrid>
    </Box>
  );
}
