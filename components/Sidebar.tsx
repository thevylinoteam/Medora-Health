"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { logoutUserAction } from "@/redux/actions/auth-action/auth-action";
import type { AppDispatch, RootState } from "@/redux/store";
import { toast } from "react-toastify";
import {
  Box,
  Stack,
  Text,
  UnstyledButton,
  Group,
  ThemeIcon,
  Divider,
  ScrollArea,
  Badge,
  Transition,
  rem,
  MantineTheme,
  Avatar,
} from "@mantine/core";
import {
  LayoutDashboard,
  Users,
  Calendar,
  Pill,
  LogOut,
  Stethoscope,
  UserCircle,
  ChevronRight,
  BrainCircuit,
} from "lucide-react";

const NAV: Record<string, { label: string; icon: any; href: string }[]> = {
  admin: [
    { label: "Dashboard", icon: LayoutDashboard, href: "/dashboard" },
    { label: "Patients", icon: Users, href: "/patients" },
    { label: "Appointments", icon: Calendar, href: "/appointments" },
    { label: "Prescriptions", icon: Pill, href: "/prescriptions" },
    { label: "AI Diagnostic", icon: BrainCircuit, href: "/ai" },
  ],
  doctor: [
    { label: "Dashboard", icon: LayoutDashboard, href: "/dashboard" },
    { label: "Patients", icon: Users, href: "/patients" },
    { label: "Appointments", icon: Calendar, href: "/appointments" },
    { label: "Prescriptions", icon: Pill, href: "/prescriptions" },
    { label: "AI Diagnostic", icon: BrainCircuit, href: "/ai" },
  ],
  receptionist: [
    { label: "Dashboard", icon: LayoutDashboard, href: "/dashboard" },
    { label: "Patients", icon: Users, href: "/patients" },
    { label: "Appointments", icon: Calendar, href: "/appointments" },
  ],
  patient: [
    { label: "Dashboard", icon: LayoutDashboard, href: "/dashboard" },
    { label: "My Appointments", icon: Calendar, href: "/appointments" },
    { label: "My Prescriptions", icon: Pill, href: "/prescriptions" },
  ],
};

const ROLE_CONFIG: Record<string, { color: string; label: string }> = {
  admin: { color: "red.6", label: "Administrator" },
  doctor: { color: "cyan.6", label: "Medical Doctor" },
  receptionist: { color: "grape.6", label: "Reception Staff" },
  patient: { color: "teal.6", label: "Clinic Patient" },
};

const roleLabels: Record<string, string> = {
  admin: "Administrator",
  doctor: "Medical Doctor",
  receptionist: "Reception Staff",
  patient: "Clinic Patient",
};

interface SidebarProps {
  role: string;
  open?: boolean;
  onClose?: () => void;
}

export default function Sidebar({ role, open, onClose }: SidebarProps) {
  const pathname = usePathname();
  const dispatch = useDispatch() as AppDispatch;
  const router = useRouter();
  const userData = useSelector((state: RootState) => state.user.userData);
  const loginData = useSelector((state: RootState) => state.auth.loginData);

  const navItems = NAV[role] || NAV.patient;
  const roleInfo = ROLE_CONFIG[role] || ROLE_CONFIG.patient;

  const displayName =
    userData?.name || loginData?.displayName || loginData?.email || "User";
    
  // Add Admin ID to sidebar footer if it exists
  const adminIdentifier = userData?.adminId || (userData?.role === 'admin' ? userData.uid : null);
  
  const initials = displayName
    .split(" ")
    .filter(Boolean)
    .map((n: string) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  const handleLogout = async () => {
    try {
      await dispatch(logoutUserAction());
      toast.success("Signed out successfully!");
      router.push("/login");
    } catch (err) {
      toast.error("Logout failed. Please try again.");
    }
  };

  const links = navItems.map((item) => {
    const isActive =
      pathname === item.href ||
      (item.href !== "/dashboard" && typeof pathname === 'string' && pathname.startsWith(item.href));
    return (
      <UnstyledButton
        key={item.label}
        component={Link}
        href={item.href}
        onClick={onClose}
        style={(theme: MantineTheme) => ({
          display: "block",
          width: "100%",
          padding: `${rem(12)} ${rem(16)}`,
          borderRadius: "14px",
          color: isActive ? "#ffffff" : "#94a3b8",
          backgroundColor: isActive ? "rgba(6, 182, 212, 0.15)" : "transparent",
          border: isActive ? "1px solid rgba(6, 182, 212, 0.3)" : "1px solid transparent",
          transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          boxShadow: isActive ? "0 10px 15px -3px rgba(6, 182, 212, 0.2)" : "none",

          "&:hover": {
            backgroundColor: isActive
              ? "rgba(6, 182, 212, 0.2)"
              : "rgba(255, 255, 255, 0.04)",
            color: "#ffffff",
            transform: "translateX(6px)",
          },
        })}
      >
        <Group justify="space-between" wrap="nowrap">
          <Group gap="md">
            <item.icon 
              size={20} 
              strokeWidth={isActive ? 2.5 : 2} 
              className={isActive ? "text-cyan-400" : "text-gray-500"} 
            />
            <Text size="sm" fw={isActive ? 800 : 600} c="inherit" className="tracking-tight">
              {item.label}
            </Text>
          </Group>
          {isActive && <ChevronRight size={14} className="text-cyan-400" />}
        </Group>
      </UnstyledButton>
    );
  });

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <Box
          className="fixed inset-0 bg-black/60 z-40 md:hidden backdrop-blur-sm"
          onClick={onClose}
        />
      )}

      <Box
        component="aside"
        className={[
          "fixed top-0 left-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)]",
          "md:static md:translate-x-0 md:block",
          open ? "translate-x-0" : "-translate-x-full",
        ].join(" ")}
        style={{
          width: rem(290),
          height: "100vh",
          backgroundColor: "#020617",
          borderRight: "1px solid rgba(255, 255, 255, 0.08)",
          display: "flex",
          flexDirection: "column",
          boxShadow: "20px 0 60px -15px rgba(0,0,0,0.5)",
        }}
      >
        {/* Header */}
        <Box p="xl" pb="30px">
          <Group gap="md">
            <Box
              className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-[14px] flex items-center justify-center shadow-2xl shadow-cyan-500/20 rotate-3"
            >
              <Stethoscope size={24} color="white" />
            </Box>
            <Box>
              <Text
                fw={900}
                size="xl"
                c="white"
                className="tracking-tighter !leading-none"
                style={{ fontSize: rem(22) }}
              >
                ClinicAI
              </Text>
              <Text
                size="xs"
                c="cyan.5"
                fw={800}
                mt={4}
                className="uppercase tracking-[0.2em] opacity-80"
                style={{ fontSize: rem(9) }}
              >
                Medical Intelligence
              </Text>
            </Box>
          </Group>
        </Box>

        {/* Navigation */}
        <ScrollArea flex={1} px="xl" py="lg" scrollbars="y" type="hover">
          <Stack gap={6}>
            <Text
              size="xs"
              fw={800}
              c="gray.7"
              px="md"
              mb={12}
              className="uppercase tracking-[0.15em] text-[10px]"
            >
              System Access
            </Text>
            {links}
          </Stack>
        </ScrollArea>

        {/* Footer */}
        <Box
          p="xl"
          style={{
            backgroundColor: "rgba(15, 23, 42, 0.4)",
            borderTop: "1px solid rgba(255, 255, 255, 0.05)",
          }}
        >
          <Box className="bg-white/[0.03] border border-white/5 p-4 rounded-2xl mb-6 shadow-sm">
            <Group gap="sm" wrap="nowrap">
              <Avatar
                radius="xl"
                size={42}
                src={userData?.avatar}
                styles={{
                  root: { border: "2px solid rgba(6, 182, 212, 0.3)" }
                }}
              >
                {initials}
              </Avatar>
              <Box style={{ flex: 1, minWidth: 0 }}>
                <Text size="sm" fw={800} c="white" truncate className="tracking-tight">
                  {displayName}
                </Text>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <div className={`w-1.5 h-1.5 rounded-full ${role === 'admin' ? 'bg-red-500' : 'bg-cyan-500'} animate-pulse`} />
                  <Text size="10px" fw={800} c="gray.5" className="uppercase tracking-widest">
                    {roleLabels[role] || role}
                  </Text>
                </div>
              </Box>
            </Group>
            {adminIdentifier && (
              <Box className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between">
                <Text size="10px" fw={700} c="cyan.6" className="uppercase tracking-wider">Access ID</Text>
                <Text size="10px" fw={600} c="gray.6" className="font-mono">
                  {adminIdentifier.slice(0, 4)}...{adminIdentifier.slice(-4)}
                </Text>
              </Box>
            )}
          </Box>

          <UnstyledButton
            onClick={handleLogout}
            style={(theme: MantineTheme) => ({
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: theme.spacing.sm,
              width: "100%",
              padding: rem(12),
              borderRadius: "14px",
              color: "#94a3b8",
              backgroundColor: "rgba(255, 255, 255, 0.02)",
              border: "1px solid rgba(255, 255, 255, 0.05)",
              transition: "all 0.3s ease",
              "&:hover": {
                backgroundColor: "rgba(239, 68, 68, 0.08)",
                borderColor: "rgba(239, 68, 68, 0.2)",
                color: theme.colors.red[5],
                transform: "translateY(-2px)",
              },
            })}
          >
            <LogOut size={16} />
            <Text size="sm" fw={800} className="text-[11px] uppercase tracking-[0.1em]">
              Terminate Session
            </Text>
          </UnstyledButton>
        </Box>
      </Box>
    </>
  );
}
