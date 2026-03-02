"use client";

import React, { useState } from "react";
import { useSelector } from "react-redux";
import Sidebar from "@/components/Sidebar";
import GlobalLoader from "@/components/GlobalLoader";
import type { RootState } from "@/redux/store";
import { toast } from "react-toastify";
import {
  Box,
  Group,
  Text,
  ActionIcon,
  Avatar,
  Menu,
  UnstyledButton,
  rem,
  Tooltip,
  Badge,
  Paper,
  MantineTheme,
} from "@mantine/core";
import {
  Menu as MenuIcon,
  Bell,
  Search,
  Settings,
  LogOut,
  User,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import { useDispatch } from "react-redux";
import { logoutUserAction } from "@/redux/actions/auth-action/auth-action";
import { useRouter } from "next/navigation";

export default function AppShell({ children }: { children: React.ReactNode }) {
  const userData = useSelector((state: RootState) => state.user.userData);
  const loginData = useSelector((state: RootState) => state.auth.loginData);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const dispatch = useDispatch();
  const router = useRouter();

  const role = userData?.role || "patient";
  const roleLabels: Record<string, string> = {
    admin: "Administrator",
    doctor: "Medical Doctor",
    receptionist: "Reception Staff",
    patient: "Clinic Patient",
  };

  const displayName =
    userData?.name || loginData?.displayName || loginData?.email || "User";

  const handleLogout = async () => {
    try {
      await (dispatch as any)(logoutUserAction());
      toast.success("Signed out successfully!");
      router.push("/login");
    } catch (err) {
      toast.error("Logout failed. Please try again.");
    }
  };

  return (
    <Box
      style={{
        display: "flex",
        height: "100vh",
        overflow: "hidden",
        backgroundColor: "#020617",
      }}
    >
      <GlobalLoader />
      {/* Background Subtle Gradient for Dashboard */}
      <Box className="fixed inset-0 z-[-1] opacity-50">
        <Box className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[120px]" />
        <Box className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-cyan-600/5 rounded-full blur-[120px]" />
      </Box>

      <Sidebar
        role={role}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <Box
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          minWidth: 0,
        }}
      >
        {/* Top Header */}
        <Paper
          component="header"
          p="md"
          radius={0}
          style={{
            height: rem(74),
            zIndex: 30,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            backgroundColor: "rgba(15, 23, 42, 0.8)",
            backdropFilter: "blur(20px)",
            borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
          }}
        >
          <Group gap="lg">
            <ActionIcon
              variant="subtle"
              color="gray"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              hiddenFrom="md"
              size="lg"
              className="hover:bg-white/5"
            >
              <MenuIcon size={24} className="text-white" />
            </ActionIcon>

            <Group gap="xs" hiddenFrom="md">
              <Stethoscope size={24} color="#06b6d4" />
              <Text fw={900} size="lg" className="text-white tracking-tighter">
                ClinicAI
              </Text>
            </Group>

            {/* Role indicator in header */}
            <Group gap="xs" visibleFrom="md">
              <Badge
                variant="dot"
                color="cyan.5"
                size="lg"
                p="md"
                styles={{ 
                  root: { 
                    backgroundColor: "rgba(6, 182, 212, 0.05)", 
                    border: "1px solid rgba(6, 182, 212, 0.2)",
                    textTransform: "none",
                  },
                  label: { color: "#22d3ee", fontWeight: 800 }
                }}
              >
                <Group gap={6}>
                  <ShieldCheck size={16} />
                  <Text size="sm" span>
                    {roleLabels[role] || role}
                  </Text>
                </Group>
              </Badge>
            </Group>
          </Group>

          <Group gap="md">
            <Group gap={rem(8)} visibleFrom="sm">
              <Tooltip label="Search Records">
                <ActionIcon variant="subtle" color="gray" size="lg" radius="md" className="hover:bg-white/5">
                  <Search size={20} className="text-gray-400" />
                </ActionIcon>
              </Tooltip>
              <Tooltip label="Notifications">
                <ActionIcon variant="subtle" color="gray" size="lg" radius="md" className="hover:bg-white/5">
                  <Bell size={20} className="text-gray-400" />
                </ActionIcon>
              </Tooltip>
            </Group>

            <Box
              style={{
                width: "1px",
                height: "24px",
                backgroundColor: "rgba(255, 255, 255, 0.1)",
              }}
              visibleFrom="sm"
            />

            <Menu shadow="xl" width={240} radius="lg" position="bottom-end" transitionProps={{ transition: 'pop-top-right' }}>
              <Menu.Target>
                <UnstyledButton
                  className="hover:bg-white/5 p-1 rounded-xl transition-all border border-white/5 pr-4"
                  style={{
                     padding: `${rem(4)} ${rem(12)}`,
                  }}
                >
                  <Group gap="sm">
                    <Avatar
                      color="cyan"
                      radius="md"
                      size="md"
                      src={userData?.avatar}
                      className="shadow-md"
                    >
                      {displayName[0].toUpperCase()}
                    </Avatar>
                    <Box visibleFrom="sm" style={{ textAlign: "left" }}>
                      <Text size="sm" fw={800} c="white" lh={1}>
                        {displayName}
                      </Text>
                      <Text size="xs" c="cyan.4" mt={2} fw={700} className="text-[10px] uppercase tracking-wider">
                        {roleLabels[role]}
                      </Text>
                    </Box>
                  </Group>
                </UnstyledButton>
              </Menu.Target>

              <Menu.Dropdown 
                p="xs"
                style={{
                  backgroundColor: "#0f172a",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                }}
              >
                <Menu.Label c="gray.5" fw={800} size="xs" className="uppercase tracking-widest">Personal Account</Menu.Label>
                <Menu.Item 
                  leftSection={<User size={16} />}
                  className="text-gray-300 hover:bg-white/5 rounded-md"
                  onClick={() => router.push("/profile")}
                >
                  My Profile
                </Menu.Item>
                <Menu.Item 
                  leftSection={<Settings size={16} />}
                  className="text-gray-300 hover:bg-white/5 rounded-md"
                >
                  Account Settings
                </Menu.Item>

                <Menu.Divider className="border-white/5" />

                <Menu.Label c="gray.5" fw={800} size="xs" className="uppercase tracking-widest">System</Menu.Label>
                <Menu.Item
                  color="red"
                  leftSection={<LogOut size={16} />}
                  onClick={handleLogout}
                  className="hover:bg-red-500/10 rounded-md"
                >
                  Sign Out
                </Menu.Item>
              </Menu.Dropdown>
            </Menu>
          </Group>
        </Paper>

        {/* Main Content Area */}
        <Box
          component="main"
          style={{
            flex: 1,
            overflowY: "auto",
            padding: rem(30),
            "@media (max-width: 768px)": {
              padding: rem(15),
            },
          }}
        >
          <Box className="max-w-[1400px] mx-auto min-h-full">
            {children}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
