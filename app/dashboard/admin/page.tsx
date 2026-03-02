"use client";

import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchPatientsAction } from '@/redux/actions/patient-action/patient-action';
import { fetchAppointmentsAction } from '@/redux/actions/appointment-action/appointment-action';
import type { AppDispatch, RootState } from "@/redux/store";
import Link from "next/link";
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
  Button
} from "@mantine/core";
import { 
  Users, 
  Calendar, 
  Clock, 
  CheckCircle, 
  ArrowUpRight, 
  UserPlus,
  LayoutDashboard
} from "lucide-react";

const StatCard = ({
  icon: Icon,
  label,
  value,
  color,
  trend
}: {
  icon: any;
  label: string;
  value: number;
  color: string;
  trend?: string;
}) => (
  <Paper 
    p="xl" 
    radius="lg" 
    className="bg-[#0f172a]/40 border border-white/10 backdrop-blur-md hover:border-cyan-500/30 transition-all group"
  >
    <Group justify="space-between" mb="xs">
      <ThemeIcon 
        size={52} 
        radius="md" 
        variant="light" 
        color={color}
        className="group-hover:scale-110 transition-transform"
      >
        <Icon size={26} />
      </ThemeIcon>
      {trend && (
        <Badge variant="dot" color="green" size="sm" className="bg-green-500/10 border-green-500/20">
          {trend}
        </Badge>
      )}
    </Group>
    <Stack gap={2}>
      <Text size="xs" fw={700} c="gray.5" className="uppercase tracking-widest">{label}</Text>
      <Title order={2} className="text-3xl font-black text-white">{value}</Title>
    </Stack>
  </Paper>
);

export default function AdminDashboard() {
  const dispatch = useDispatch() as AppDispatch;
  const patients = useSelector((state: RootState) => state.patient.patients);
  const appointments = useSelector(
    (state: RootState) => state.appointment.appointments,
  );

  useEffect(() => {
    dispatch(fetchPatientsAction());
    dispatch(fetchAppointmentsAction());
  }, [dispatch]);

  const pendingCount = appointments.filter((a: any) => a.status === "pending").length;
  const completedCount = appointments.filter((a: any) => a.status === "completed").length;

  return (
    <Box className="p-2 md:p-6 min-h-screen">
      {/* Header Section */}
      <Group justify="space-between" mb={40} align="flex-end">
        <Stack gap={4}>
          <Group gap="xs">
            <LayoutDashboard className="text-cyan-400" size={20} />
            <Text fw={700} size="xs" c="cyan.4" className="uppercase tracking-[0.2em]">Management Portal</Text>
          </Group>
          <Title order={1} className="text-4xl font-black text-white tracking-tight">System Overview</Title>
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
              Add Patient
            </Button>
          </Link>
        </Group>
      </Group>

      {/* Stats Grid */}
      <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }} spacing="lg" mb={40}>
        <StatCard
          icon={Users}
          label="Total Patients"
          value={patients.length}
          color="blue"
          trend="+12% increase"
        />
        <StatCard
          icon={Calendar}
          label="Appointments"
          value={appointments.length}
          color="cyan"
          trend="Today's high"
        />
        <StatCard
          icon={Clock}
          label="Pending"
          value={pendingCount}
          color="orange"
        />
        <StatCard
          icon={CheckCircle}
          label="Completed"
          value={completedCount}
          color="green"
        />
      </SimpleGrid>

      <SimpleGrid cols={{ base: 1, lg: 2 }} spacing="xl">
        {/* Recent Patients Table */}
        <Paper p="xl" radius="lg" className="bg-[#0f172a]/40 border border-white/10 backdrop-blur-md">
          <Group justify="space-between" mb="xl">
            <Group gap="sm">
              <ThemeIcon variant="light" color="blue" radius="md"><Users size={18}/></ThemeIcon>
              <Title order={3} className="text-xl font-bold text-white">Recent Patients</Title>
            </Group>
            <Link href="/patients">
              <Button variant="subtle" color="cyan" size="compact-sm" rightSection={<ArrowUpRight size={14}/>}>
                View All
              </Button>
            </Link>
          </Group>

          <Box className="overflow-x-auto">
            <Table variant="unstyled" verticalSpacing="md" className="text-white">
              <thead>
                <tr className="border-b border-white/5">
                  <th className="text-gray-500 font-bold uppercase text-[10px] tracking-widest pb-4 text-left">Patient Name</th>
                  <th className="text-gray-500 font-bold uppercase text-[10px] tracking-widest pb-4 text-left">Contact</th>
                  <th className="text-gray-500 font-bold uppercase text-[10px] tracking-widest pb-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {patients.length ? (
                  patients.slice(0, 5).map((p: any) => (
                    <tr key={p.id} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors group">
                      <td className="py-4 font-semibold">{p.name}</td>
                      <td className="py-4 text-gray-400 text-sm">{p.contact || 'N/A'}</td>
                      <td className="py-4 text-right">
                        <Link href={`/patients/${p.id}`}>
                           <Button variant="light" size="compact-xs" color="cyan">Details</Button>
                        </Link>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={3} className="text-center py-10 text-gray-500 italic">No patients registered yet</td>
                  </tr>
                )}
              </tbody>
            </Table>
          </Box>
        </Paper>

        {/* Recent Appointments Table */}
        <Paper p="xl" radius="lg" className="bg-[#0f172a]/40 border border-white/10 backdrop-blur-md">
           <Group justify="space-between" mb="xl">
            <Group gap="sm">
              <ThemeIcon variant="light" color="cyan" radius="md"><Calendar size={18}/></ThemeIcon>
              <Title order={3} className="text-xl font-bold text-white">Latest Visits</Title>
            </Group>
            <Link href="/appointments">
              <Button variant="subtle" color="cyan" size="compact-sm" rightSection={<ArrowUpRight size={14}/>}>
                Schedule
              </Button>
            </Link>
          </Group>

          <Box className="overflow-x-auto">
            <Table variant="unstyled" verticalSpacing="md" className="text-white">
              <thead>
                <tr className="border-b border-white/5">
                  <th className="text-gray-500 font-bold uppercase text-[10px] tracking-widest pb-4 text-left">Patient</th>
                  <th className="text-gray-500 font-bold uppercase text-[10px] tracking-widest pb-4 text-center">Status</th>
                  <th className="text-gray-500 font-bold uppercase text-[10px] tracking-widest pb-4 text-right">Date</th>
                </tr>
              </thead>
              <tbody>
                {appointments.length ? (
                  appointments.slice(0, 5).map((a: any) => (
                    <tr key={a.id} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                      <td className="py-4 font-semibold text-sm">{a.patientName || a.patientId}</td>
                      <td className="py-4 text-center">
                        <Badge 
                          variant="dot" 
                          color={a.status === 'completed' ? 'green' : a.status === 'confirmed' ? 'blue' : 'orange'}
                          className="bg-black/20"
                        >
                          {a.status}
                        </Badge>
                      </td>
                      <td className="py-4 text-right text-gray-400 text-xs">
                        {a.date ? new Date(a.date).toLocaleDateString() : 'N/A'}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={3} className="text-center py-10 text-gray-500 italic">No upcoming appointments</td>
                  </tr>
                )}
              </tbody>
            </Table>
          </Box>
        </Paper>
      </SimpleGrid>
    </Box>
  );
}
