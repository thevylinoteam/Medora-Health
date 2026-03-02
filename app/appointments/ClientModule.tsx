"use client";
import React, { useEffect, useState } from "react";
import {
  Box,
  Table,
  Text,
  Badge,
  ActionIcon,
  Menu,
  Group,
  SimpleGrid,
  Title,
  Button,
  TextInput,
  Loader,
} from "@mantine/core";
import {
  Search,
  Plus,
  MoreVertical,
  Edit,
  Trash,
  Calendar,
  Users,
  CheckCircle,
  Clock,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchAppointmentsAction,
  deleteAppointmentAction,
} from "@/redux/actions/appointment-action/appointment-action";
import { fetchPatientsAction } from "@/redux/actions/patient-action/patient-action";
import Sidebar from "@/components/Sidebar";
import { toast } from "react-toastify";
import Link from "next/link";

export default function ClientAppointmentsPage() {
  const [search, setSearch] = useState("");
  const dispatch = useDispatch() as any;
  const { appointments = [], isLoading } = useSelector(
    (state: any) => state.appointments || {},
  );
  const { patients = [] } = useSelector((state: any) => state.patient || {});
  const auth = useSelector((state: any) => state.auth || {});
  const user = auth && auth.user ? auth.user : null;

  useEffect(() => {
    if (user) {
      dispatch(fetchAppointmentsAction());
      dispatch(fetchPatientsAction());
    }
  }, [user, dispatch]);

  if (!user)
    return (
      <Box p={40} className="bg-[#0f172a] min-h-screen text-white">
        <Loader color="cyan" />
      </Box>
    );

  const filtered = (appointments || []).filter(
    (a: any) =>
      a.patientName?.toLowerCase().includes(search.toLowerCase()) ||
      a.doctorName?.toLowerCase().includes(search.toLowerCase()),
  );

  const getPatientGender = (pId: string) =>
    patients.find((p: any) => p.id === pId)?.gender || "N/A";

  return (
    <div className="flex bg-[#020617] min-h-screen selection:bg-cyan-500/30">
      <Sidebar role={user?.role || 'patient'} />
      <main className="flex-1 p-4 md:p-8">
        <Box
          mb={40}
          className="flex flex-col md:flex-row md:items-center justify-between gap-4"
        >
          <div>
            <Title
              order={1}
              className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 font-extrabold text-3xl md:text-4xl tracking-tight"
            >
              Appointments
            </Title>
            <Text c="dimmed" size="sm" mt={4}>
              Manage and track clinic visits
            </Text>
          </div>
          <Link href="/appointments/create" passHref>
            <Button
              leftSection={<Plus size={18} />}
              variant="gradient"
              gradient={{ from: "cyan", to: "blue" }}
              size="md"
              radius="xl"
              className="shadow-lg shadow-cyan-500/20"
            >
              New Appointment
            </Button>
          </Link>
        </Box>

        <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }} spacing="lg" mb={40}>
          <StatCard
            icon={<Calendar className="text-cyan-400" />}
            title="Today"
            val={filtered.length}
            color="cyan"
          />
          <StatCard
            icon={<Clock className="text-blue-400" />}
            title="Pending"
            val={filtered.filter((x: any) => x.status === "pending").length}
            color="blue"
          />
          <StatCard
            icon={<CheckCircle className="text-emerald-400" />}
            title="Completed"
            val={filtered.filter((x: any) => x.status === "completed").length}
            color="emerald"
          />
          <StatCard
            icon={<Users className="text-purple-400" />}
            title="Attendance"
            val={filtered.length > 0 ? 1 : 0}
            color="purple"
          />
        </SimpleGrid>

        <Box className="bg-[#1e293b]/40 backdrop-blur-xl border border-white/10 rounded-3xl p-6">
          <TextInput
            placeholder="Search appointments..."
            leftSection={<Search size={16} />}
            mb={24}
            size="md"
            radius="xl"
            styles={{
              input: {
                backgroundColor: "rgba(255,255,255,0.03)",
                color: "white",
                border: "1px solid rgba(255,255,255,0.1)",
              },
            }}
            value={search}
            onChange={(e: any) => setSearch(e.target.value)}
          />
          {isLoading ? (
            <Box py={100} ta="center">
              <Loader color="cyan" />
            </Box>
          ) : filtered.length > 0 ? (
            <Box className="overflow-x-auto">
              <Table
                variant="unstyled"
                verticalSpacing="lg"
                className="text-white"
              >
                <thead>
                  <tr className="text-slate-400 text-xs uppercase tracking-wider border-b border-white/5">
                    <th className="pb-4">Patient</th>
                    <th className="pb-4">Provider / Service</th>
                    <th className="pb-4">Schedule</th>
                    <th className="pb-4">Status</th>
                    <th className="pb-4"></th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((a: any) => (
                    <tr
                      key={a.id}
                      className="group border-b border-white/5 hover:bg-white/[0.02] transition-colors"
                    >
                      <td className="py-5">
                        <Group gap="sm">
                          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 flex items-center justify-center border border-cyan-500/30 font-bold text-cyan-400">
                            {a.patientName?.[0]}
                          </div>
                          <div>
                            <Text size="sm" fw={700} c="white">
                              {a.patientName}
                            </Text>
                            <Badge
                              size="xs"
                              variant="outline"
                              color={
                                getPatientGender(a.patientId) === "male"
                                  ? "blue"
                                  : "pink"
                              }
                            >
                              {getPatientGender(a.patientId)}
                            </Badge>
                          </div>
                        </Group>
                      </td>
                      <td>
                        <Text size="sm" fw={600} c="slate.2">
                          {a.doctorName}
                        </Text>
                        <Text size="xs" c="dimmed">
                          {a.reason}
                        </Text>
                      </td>
                      <td>
                        <Text size="sm" fw={600}>
                          {a.date}
                        </Text>
                        <Text size="xs" c="cyan.4">
                          {a.time}
                        </Text>
                      </td>
                      <td>
                        <Badge
                          color={
                            a.status === "completed"
                              ? "emerald"
                              : a.status === "pending"
                                ? "blue"
                                : "orange"
                          }
                          variant="filled"
                          radius="sm"
                          size="sm"
                        >
                          {a.status}
                        </Badge>
                      </td>
                      <td className="text-right">
                        <Menu position="bottom-end" shadow="xl" radius="md">
                          <Menu.Target>
                            <ActionIcon
                              variant="subtle"
                              color="gray"
                              className="opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                              <MoreVertical size={16} />
                            </ActionIcon>
                          </Menu.Target>
                          <Menu.Dropdown
                            bg="#1e293b"
                            border="1px solid rgba(255,255,255,0.1)"
                          >
                            <Menu.Item
                              leftSection={<Edit size={14} />}
                              component={Link}
                              href={`/appointments/${a.id}`}
                            >
                              Edit
                            </Menu.Item>
                            <Menu.Item
                              leftSection={<Trash size={14} />}
                              color="red"
                              onClick={() => {
                                if (
                                  window.confirm("Cancel this appointment?")
                                ) {
                                  dispatch(deleteAppointmentAction(a.id));
                                  toast.success("Cancelled");
                                }
                              }}
                            >
                              Cancel
                            </Menu.Item>
                          </Menu.Dropdown>
                        </Menu>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Box>
          ) : (
            <Box py={100} ta="center">
              <Text c="dimmed">No appointments found</Text>
            </Box>
          )}
        </Box>
      </main>
    </div>
  );
}

function StatCard({ icon, title, val, color }: any) {
  return (
    <Box
      p="xl"
      className="bg-white/[0.03] backdrop-blur-md border border-white/10 rounded-3xl hover:border-white/20 transition-all"
    >
      <Group justify="space-between" mb="md">
        <div className={`p-2 rounded-xl bg-${color}-500/10`}>{icon}</div>
        <Badge color={color} variant="light" radius="sm">
          +0%
        </Badge>
      </Group>
      <Text size="sm" c="dimmed" fw={500}>
        {title}
      </Text>
      <Text size="28px" fw={800} mt={4} className="text-white">
        {val}
      </Text>
    </Box>
  );
}
