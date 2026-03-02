"use client";

import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  signupUserAction,
} from "@/redux/actions/auth-action/auth-action";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { AppDispatch, RootState } from "@/redux/store";
import { toast } from "react-toastify";
import {
  TextInput,
  PasswordInput,
  Button,
  Paper,
  Title,
  Text,
  Container,
  Anchor,
  Box,
  Stack,
  Alert,
  Select,
  Group,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { z } from "zod";
import { Stethoscope, UserPlus, Fingerprint, ShieldEllipsis, UserCircle, BriefcaseMedical, Building2 } from "lucide-react";

const signupSchema = z
  .object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Invalid email address"),
    role: z.enum(["patient", "doctor", "receptionist"]),
    adminId: z.string().optional(),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  })
  .refine((data) => {
    if ((data.role === "doctor" || data.role === "receptionist") && !data.adminId) {
      return false;
    }
    return true;
  }, {
    message: "Management Admin ID is required for this role",
    path: ["adminId"],
  });

export default function SignupPage() {
  const dispatch = useDispatch() as AppDispatch;
  const router = useRouter();
  const loading = useSelector((state: RootState) => state.auth.loading);
  const error = useSelector((state: RootState) => state.auth.error);
  const currentUser = useSelector((state: RootState) => state.user.userData);

  const form = useForm({
    initialValues: {
      name: "",
      email: "",
      role: "patient",
      adminId: currentUser?.uid || "",
      password: "",
      confirmPassword: "",
    },
  });

  const handleSubmit = async (values: typeof form.values) => {
    const result = signupSchema.safeParse(values);
    if (!result.success) {
      const errors = result.error.flatten().fieldErrors;
      form.setErrors({
        name: errors.name?.[0],
        email: errors.email?.[0],
        adminId: errors.adminId?.[0],
        password: errors.password?.[0],
        confirmPassword: errors.confirmPassword?.[0],
      });
      return;
    }
    const { confirmPassword: _, ...signupData } = values;
    try {
      await dispatch(signupUserAction({ ...signupData, role: values.role as any }));
      toast.success(`${values.role.toUpperCase()} account created successfully!`);
      router.push("/dashboard");
    } catch (err: any) {
      toast.error(err.message || "Signup failed. Please try again.");
    }
  };

  const showAdminId = form.values.role === "doctor" || form.values.role === "receptionist";

  return (
    <Box
      className="min-h-screen flex items-center justify-center p-4 py-12"
      style={{
        backgroundColor: "#020617",
      }}
    >
      {/* Background Image / Overlay */}
      <Box 
        className="absolute inset-0 z-0 opacity-20 bg-cover bg-center"
        style={{ backgroundImage: "url('/assets/images/medical-tech.jpg')" }}
      />
      <Box className="absolute inset-0 z-1 bg-gradient-to-br from-[#020617] via-[#020617]/95 to-blue-950/20" />

      {/* Animated background elements */}
      <Box className="absolute top-[5%] right-[-5%] w-[45%] h-[45%] bg-blue-500/10 rounded-full blur-[100px]" />
      <Box className="absolute bottom-[5%] left-[-5%] w-[45%] h-[45%] bg-cyan-600/10 rounded-full blur-[100px]" />

      <Container size={560} className="relative z-10 w-full px-4">
        <Stack align="center" gap="xs" mb={40}>
          <Box className="w-16 h-16 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-cyan-500/20 -rotate-3 hover:rotate-0 transition-transform cursor-pointer">
            <Stethoscope size={32} color="white" />
          </Box>
          <Title order={1} size="h2" fw={900} className="text-white tracking-tighter text-3xl">
            ClinicAI
          </Title>
          <Text c="gray.5" size="sm" fw={500} className="uppercase tracking-[0.2em] font-bold">
            Network Enrollment
          </Text>
        </Stack>

        <Paper
          radius={32}
          p={45}
          style={{
            backgroundColor: "rgba(15, 23, 42, 0.6)",
            backdropFilter: "blur(40px)",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            boxShadow: "0 50px 100px -20px rgba(0, 0, 0, 0.7)",
          }}
        >
          <Title order={2} size="h3" fw={800} mb={30} className="text-white tracking-tight text-2xl">
            Create Identity
          </Title>

          {error && (
            <Text
              c="red.4"
              size="sm"
              mb={20}
              p="md"
              style={{
                backgroundColor: "rgba(239, 68, 68, 0.1)",
                border: "1px solid rgba(239, 68, 68, 0.2)",
                borderRadius: "8px",
              }}
            >
              {error}
            </Text>
          )}

          <form onSubmit={form.onSubmit(handleSubmit)}>
            <Stack gap="lg">
              <TextInput
                label={<Text c="gray.4" size="sm" fw={600}>Full Legal Name</Text>}
                placeholder="John Doe"
                required
                size="md"
                leftSection={<UserCircle size={18} className="text-gray-500" />}
                styles={{
                  input: {
                    backgroundColor: "rgba(255, 255, 255, 0.04)",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                    height: "54px",
                    borderRadius: "16px",
                    color: "white",
                    "&:focus": { borderColor: "#06b6d4" },
                  },
                }}
                {...form.getInputProps("name")}
              />

              <TextInput
                label={<Text c="gray.4" size="sm" fw={600}>Primary Email</Text>}
                placeholder="email@example.com"
                required
                size="md"
                styles={{
                  input: {
                    backgroundColor: "rgba(255, 255, 255, 0.04)",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                    height: "54px",
                    borderRadius: "16px",
                    color: "white",
                  },
                }}
                {...form.getInputProps("email")}
              />

              <Select
                label={<Text c="gray.4" size="sm" fw={600}>Account Privilege</Text>}
                placeholder="Select role"
                required
                size="md"
                data={[
                  { value: "patient", label: "Patient Account" },
                  { value: "doctor", label: "Medical Staff (Doctor)" },
                  { value: "receptionist", label: "Administration (Receptionist)" },
                ]}
                leftSection={<ShieldEllipsis size={18} className="text-cyan-500" />}
                styles={{
                  input: {
                    backgroundColor: "rgba(255, 255, 255, 0.04)",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                    height: "54px",
                    borderRadius: "16px",
                    color: "white",
                  },
                  dropdown: {
                    backgroundColor: "#0a0f1e",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                    color: "white",
                    borderRadius: "16px",
                  },
                  option: {
                    borderRadius: "8px",
                    margin: "4px",
                    "&[data-selected]": { backgroundColor: "#0891b2" },
                    "&[data-hovered]": { backgroundColor: "rgba(255,255,255,0.05)" },
                  },
                }}
                {...form.getInputProps("role")}
              />

              {showAdminId && (
                <TextInput
                  label={<Text c="gray.4" size="sm" fw={700} className="text-cyan-400">Clinic Authorization Key (Admin ID)</Text>}
                  placeholder="Paste Key Provided by Clinic Admin"
                  required
                  size="md"
                  leftSection={<Fingerprint size={18} className="text-cyan-500" />}
                  styles={{
                    input: {
                      backgroundColor: "rgba(6, 182, 212, 0.05)",
                      border: "2px solid rgba(6, 182, 212, 0.2)",
                      height: "54px",
                      borderRadius: "16px",
                      color: "white",
                      "&::placeholder": { color: "rgba(255,255,255,0.3)" },
                    },
                  }}
                  {...form.getInputProps("adminId")}
                />
              )}

              <Stack gap="xl">
                <PasswordInput
                  label={<Text c="gray.4" size="sm" fw={600}>Secure Password</Text>}
                  placeholder="Min. 6 characters"
                  required
                  size="md"
                  styles={{
                    input: {
                      backgroundColor: "rgba(255, 255, 255, 0.04)",
                      border: "1px solid rgba(255, 255, 255, 0.1)",
                      height: "54px",
                      borderRadius: "16px",
                      color: "white",
                    },
                    innerInput: { color: "white" },
                    visibilityToggle: { color: "gray" },
                  }}
                  {...form.getInputProps("password")}
                />

                <PasswordInput
                  label={<Text c="gray.4" size="sm" fw={600}>Confirm Secure Password</Text>}
                  placeholder="Verify password"
                  required
                  size="md"
                  styles={{
                    input: {
                      backgroundColor: "rgba(255, 255, 255, 0.04)",
                      border: "1px solid rgba(255, 255, 255, 0.1)",
                      height: "54px",
                      borderRadius: "16px",
                      color: "white",
                    },
                    innerInput: { color: "white" },
                    visibilityToggle: { color: "gray" },
                  }}
                  {...form.getInputProps("confirmPassword")}
                />
              </Stack>

              <Button
                type="submit"
                fullWidth
                size="lg"
                radius="xl"
                variant="gradient"
                gradient={{ from: "cyan.4", to: "blue.7" }}
                loading={loading}
                leftSection={<UserPlus size={18} />}
                className="mt-6 h-[54px] shadow-2xl shadow-cyan-500/30 hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                Register Account
              </Button>
            </Stack>
          </form>

          <Text ta="center" mt="xl" size="sm" c="gray.5" fw={500}>
            Registered already?{" "}
            <Anchor component={Link} href="/login" fw={800} c="cyan.4" className="hover:underline">
              Authenticate Now
            </Anchor>
          </Text>
        </Paper>

         {/* Specialized initial setup for admins */}
         <Box 
            className="mt-10 p-6 rounded-[24px] border border-cyan-500/10 hover:border-cyan-500/30 transition-all cursor-pointer group"
            style={{ backgroundColor: "rgba(6, 182, 212, 0.03)" }}
            component={Link}
            href="/signup/admin"
          >
            <Group justify="space-between">
               <Stack gap={0}>
                 <Text size="xs" fw={800} c="cyan.5" className="uppercase tracking-widest mb-1">Clinic Administrator?</Text>
                 <Text size="sm" c="gray.5" fw={500}>Initialize a new medical center footprint.</Text>
               </Stack>
               <Building2 className="text-cyan-500 group-hover:scale-110 transition-transform" />
            </Group>
          </Box>
      </Container>
    </Box>
  );
}
