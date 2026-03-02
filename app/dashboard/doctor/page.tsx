'use client';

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
  Tooltip
} from "@mantine/core";
import { 
  Users, 
  Calendar, 
  Clock, 
  CheckCircle, 
  Plus, 
  Stethoscope,
  Pill,
  ArrowRight,
  UserCheck,
  UserPlus
} from "lucide-react";
import { AppointmentStatus } from '@/app/types/appointment';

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

export default function DoctorDashboard() {
  const dispatch = useDispatch() as AppDispatch;
  const user = useSelector((state: RootState) => state.auth.loginData);
  const patients = useSelector((state: RootState) => state.patient.patients);
  const appointments = useSelector((state: RootState) => state.appointment.appointments);

  useEffect(() => {
    dispatch(fetchPatientsAction());
    dispatch(fetchAppointmentsAction(user?.uid ? { doctorId: user.uid } : {}));
  }, [dispatch, user?.uid]);

  const todayStr = new Date().toLocaleDateString();
  const todayApts = appointments.filter((a: any) => {
    const d = a.scheduledAt?.seconds ? new Date(a.scheduledAt.seconds * 1000) : new Date(a.scheduledAt);
    return d.toLocaleDateString() === todayStr;
  });
  const pending = appointments.filter((a: any) => a.status === 'pending');

  const handleStatus = (id: string, status: string) => {
    dispatch(updateAppointmentAction(id, { status: status as AppointmentStatus }));
  };

  return (
    <Box className="p-2 md:p-6 min-h-screen">
      {/* Header */}
      <Group justify="space-between" mb={40} align="flex-end">
        <Stack gap={4}>
          <Group gap="xs">
            <Stethoscope className="text-cyan-400" size={20} />
            <Text fw={700} size="xs" c="cyan.4" className="uppercase tracking-[0.2em]">Medical Practitioner</Text>
          </Group>
          <Title order={1} className="text-4xl font-black text-white tracking-tight">
            Welcome, Dr. {user?.displayName?.split(' ')[0] || 'Doctor'}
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
              New Appointment
            </Button>
          </Link>
        </Group>
      </Group>

      {/* Stats */}
      <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="lg" mb={40}>
        <StatCard icon={Users} label="Total Patients" value={patients.length} color="blue" />
        <StatCard icon={Calendar} label="Today's Visits" value={todayApts.length} color="cyan" />
        <StatCard icon={Clock} label="Pending Requests" value={pending.length} color="orange" />
      </SimpleGrid>

      <SimpleGrid cols={{ base: 1, lg: 3 }} spacing="xl">
        {/* Today's Appointments */}
        <Box className="lg:col-span-2">
          <Paper p="xl" radius="lg" className="bg-[#0f172a]/40 border border-white/10 backdrop-blur-md h-full">
            <Group justify="space-between" mb="xl">
              <Group gap="sm">
                <ThemeIcon variant="light" color="cyan" radius="md"><Calendar size={18}/></ThemeIcon>
                <Title order={3} className="text-xl font-bold text-white">Today's Schedule</Title>
              </Group>
              <Link href="/appointments">
                <Button variant="subtle" color="cyan" size="compact-sm" rightSection={<ArrowRight size={14}/>}>
                  All Appointments
                </Button>
              </Link>
            </Group>

            {todayApts.length ? (
              <Box className="overflow-x-auto">
                <Table variant="unstyled" verticalSpacing="md" className="text-white">
                  <thead>
                    <tr className="border-b border-white/5">
                      <th className="text-gray-500 font-bold uppercase text-[10px] tracking-widest pb-4 text-left">Patient</th>
                      <th className="text-gray-500 font-bold uppercase text-[10px] tracking-widest pb-4 text-left">Time</th>
                      <th className="text-gray-500 font-bold uppercase text-[10px] tracking-widest pb-4 text-center">Status</th>
                      <th className="text-gray-500 font-bold uppercase text-[10px] tracking-widest pb-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {todayApts.map((a: any) => {
                      const t = a.scheduledAt?.seconds ? new Date(a.scheduledAt.seconds * 1000) : new Date(a.scheduledAt);
                      return (
                        <tr key={a.id} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors group">
                          <td className="py-4 font-semibold text-sm">{a.patientName || a.patientId}</td>
                          <td className="py-4 text-gray-400 text-sm">
                            {t.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </td>
                          <td className="py-4 text-center">
                            <Badge 
                              variant="dot" 
                              color={a.status === 'completed' ? 'green' : 'orange'}
                              className="bg-black/20"
                            >
                              {a.status}
                            </Badge>
                          </td>
                          <td className="py-4 text-right">
                            {a.status !== 'completed' && (
                              <Tooltip label="Mark as Completed">
                                <ActionIcon 
                                  color="green" 
                                  variant="light" 
                                  onClick={() => handleStatus(a.id, 'completed')}
                                >
                                  <UserCheck size={16} />
                                </ActionIcon>
                              </Tooltip>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </Table>
              </Box>
            ) : (
              <Stack align="center" py={60} gap="md">
                <ThemeIcon size={80} radius={100} variant="light" color="gray">
                   <Calendar size={40} opacity={0.3} />
                </ThemeIcon>
                <Text c="gray.5" fw={500}>No appointments for today</Text>
              </Stack>
            )}
          </Paper>
        </Box>

        {/* Quick Tools */}
        <Box>
           <Paper p="xl" radius="lg" className="bg-[#0f172a]/40 border border-white/10 backdrop-blur-md">
             <Title order={3} className="text-xl font-bold text-white mb-6">Quick Tools</Title>
             <Stack gap="md">
               <Link href="/patients/create" className="w-full">
                 <Button fullWidth variant="light" color="blue" h={60} radius="md" justify="space-between" rightSection={<ArrowRight size={18}/>}>
                    <Group gap="md">
                       <ThemeIcon color="blue" variant="filled" radius="md"><UserPlus size={18}/></ThemeIcon>
                       <Text fw={700}>Add New Patient</Text>
                    </Group>
                 </Button>
               </Link>
               <Link href="/prescriptions/create" className="w-full">
                 <Button fullWidth variant="light" color="purple" h={60} radius="md" justify="space-between" rightSection={<ArrowRight size={18}/>}>
                    <Group gap="md">
                       <ThemeIcon color="purple" variant="filled" radius="md"><Pill size={18}/></ThemeIcon>
                       <Text fw={700}>Write Prescription</Text>
                    </Group>
                 </Button>
               </Link>
               <Link href="/patients" className="w-full">
                 <Button fullWidth variant="light" color="cyan" h={60} radius="md" justify="space-between" rightSection={<ArrowRight size={18}/>}>
                    <Group gap="md">
                       <ThemeIcon color="cyan" variant="filled" radius="md"><Users size={18}/></ThemeIcon>
                       <Text fw={700}>Patient Directory</Text>
                    </Group>
                 </Button>
               </Link>
             </Stack>
           </Paper>
        </Box>
      </SimpleGrid>
    </Box>
  );
}


