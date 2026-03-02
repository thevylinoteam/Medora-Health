"use client";

import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { signupUserAction } from "@/redux/actions/auth-action/auth-action";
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
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { z } from "zod";
import { Stethoscope, UserPlus, ShieldAlert } from "lucide-react";

const signupSchema = z
  .object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

export default function AdminSignupPage() {
  const dispatch = useDispatch() as AppDispatch;
  const router = useRouter();
  const loading = useSelector((state: RootState) => state.auth.loading);
  const error = useSelector((state: RootState) => state.auth.error);

  const form = useForm({
    initialValues: {
      name: "",
      email: "",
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
        password: errors.password?.[0],
        confirmPassword: errors.confirmPassword?.[0],
      });
      return;
    }
    const { confirmPassword: _, ...signupData } = values;
    try {
      await dispatch(signupUserAction({ ...signupData, role: "admin" }));
      toast.success("Admin account created! Welcome to ClinicAI!");
      router.push("/dashboard");
    } catch (err: any) {
      toast.error(err.message || "Signup failed. Please try again.");
    }
  };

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
        style={{ backgroundImage: "url('/assets/images/clinic-modern.jpg')" }}
      />
      <Box className="absolute inset-0 z-1 bg-gradient-to-br from-[#020617] via-[#020617]/95 to-blue-950/20" />

      {/* Animated background elements */}
      <Box className="absolute top-[5%] right-[-5%] w-[45%] h-[45%] bg-blue-500/10 rounded-full blur-[100px]" />
      <Box className="absolute bottom-[5%] left-[-5%] w-[45%] h-[45%] bg-cyan-600/10 rounded-full blur-[100px]" />

      <Container size={560} className="relative z-10 w-full px-4">
        <Stack align="center" gap="xs" mb={30}>
          <Box className="w-16 h-16 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-cyan-500/20 rotate-3 transition-transform">
            <Stethoscope size={32} color="white" />
          </Box>
          <Title
            order={1}
            size="h2"
            fw={900}
            className="text-white tracking-tighter text-3xl"
          >
            ClinicAI
          </Title>
          <Text
            c="gray.5"
            size="sm"
            fw={500}
            className="uppercase tracking-[0.2em]"
          >
            Administrator Setup
          </Text>
        </Stack>

        <Alert
          icon={<ShieldAlert size={20} />}
          mb="xl"
          radius={16}
          styles={{
            root: {
              backgroundColor: "rgba(234,179,8,0.04)",
              border: "1px solid rgba(234,179,8,0.2)",
              backdropFilter: "blur(10px)",
            },
            message: { color: "#fef08a", fontWeight: 600, fontSize: "13px" },
            icon: { color: "#fde047" },
          }}
        >
          SECURITY NOTICE: This gateway is restricted to authorized Clinic
          Administrators for initial system deployment.
        </Alert>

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
          <Title
            order={2}
            size="h3"
            fw={800}
            mb={30}
            className="text-white tracking-tight"
          >
            Provision Admin Identity
          </Title>

          <form onSubmit={form.onSubmit(handleSubmit)}>
            <Stack gap="lg">
              <TextInput
                label={
                  <Text c="gray.4" size="sm" fw={600}>
                    Admin Full Name
                  </Text>
                }
                placeholder="Clinic Director Name"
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
                {...form.getInputProps("name")}
              />
              <TextInput
                label={
                  <Text c="gray.4" size="sm" fw={600}>
                    Official Email
                  </Text>
                }
                placeholder="admin@clinic.com"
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
              <PasswordInput
                label={
                  <Text c="gray.4" size="sm" fw={600}>
                    System Password
                  </Text>
                }
                placeholder="••••••••"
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
                }}
                {...form.getInputProps("password")}
              />
              <PasswordInput
                label={
                  <Text c="gray.4" size="sm" fw={600}>
                    Confirm System Password
                  </Text>
                }
                placeholder="••••••••"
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
                }}
                {...form.getInputProps("confirmPassword")}
              />
              <Button
                type="submit"
                fullWidth
                size="lg"
                radius="xl"
                variant="gradient"
                gradient={{ from: "cyan.4", to: "blue.7" }}
                loading={loading}
                leftSection={<UserPlus size={18} />}
                className="mt-6 h-[54px] shadow-2xl shadow-cyan-500/30 hover:scale-[1.01] active:scale-[0.99] transition-all"
              >
                Deploy Admin Profile
              </Button>
            </Stack>
          </form>

          <Text ta="center" mt="xl" size="sm" c="gray.5" fw={500}>
            Registered already?{" "}
            <Anchor
              component={Link}
              href="/login"
              fw={800}
              c="cyan.4"
              className="hover:underline"
            >
              Authenticate
            </Anchor>
          </Text>
        </Paper>
      </Container>
    </Box>
  );
}
