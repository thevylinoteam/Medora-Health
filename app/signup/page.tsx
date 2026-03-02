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
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { z } from "zod";
import { Stethoscope, UserPlus, ShieldAlert, Fingerprint } from "lucide-react";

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
        background:
          "radial-gradient(circle at center, #0a0f1e 0%, #050811 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <Box className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/10 rounded-full blur-[120px] animate-pulse" />
      <Box className="absolute bottom-[-10%] left-[-10%] w-[30%] h-[30%] bg-cyan-600/10 rounded-full blur-[100px]" />

      <Container size={560} className="relative z-10 w-full px-4">
        <Stack align="center" gap="xs" mb={30}>
          <Box className="w-16 h-16 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-2xl flex items-center justify-center shadow-xl shadow-cyan-500/20 -rotate-3">
            <Stethoscope size={32} color="white" />
          </Box>
          <Title order={1} size="h2" fw={900} className="text-white tracking-tight">
            ClinicAI
          </Title>
          <Text c="gray.5" size="sm">
            Join our medical network
          </Text>
        </Stack>

        <Paper
          radius="lg"
          p={35}
          style={{
            backgroundColor: "rgba(255, 255, 255, 0.03)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(255, 255, 255, 0.1)",
            boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
          }}
        >
          <Title order={2} size="h3" fw={700} mb={25} className="text-white">
            Create Account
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
            <Stack gap="md">
              <TextInput
                label={<Text c="gray.4" size="sm" fw={500}>Full Name</Text>}
                placeholder="John Doe"
                required
                size="md"
                styles={{
                  input: {
                    backgroundColor: "rgba(255, 255, 255, 0.05)",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                    color: "white",
                  },
                }}
                {...form.getInputProps("name")}
              />

              <TextInput
                label={<Text c="gray.4" size="sm" fw={500}>Email Address</Text>}
                placeholder="email@example.com"
                required
                size="md"
                styles={{
                  input: {
                    backgroundColor: "rgba(255, 255, 255, 0.05)",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                    color: "white",
                  },
                }}
                {...form.getInputProps("email")}
              />

              <Select
                label={<Text c="gray.4" size="sm" fw={500}>Account Role</Text>}
                placeholder="Select role"
                required
                size="md"
                data={[
                  { value: "patient", label: "Patient" },
                  { value: "doctor", label: "Doctor (Requires Admin ID)" },
                  { value: "receptionist", label: "Receptionist (Requires Admin ID)" },
                ]}
                styles={{
                  input: {
                    backgroundColor: "rgba(255, 255, 255, 0.05)",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                    color: "white",
                  },
                  dropdown: {
                    backgroundColor: "#0a0f1e",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                    color: "white",
                  },
                }}
                {...form.getInputProps("role")}
              />

              {showAdminId && (
                <TextInput
                  label={<Text c="gray.4" size="sm" fw={500}>Management Admin ID</Text>}
                  placeholder="Enter Admin ID"
                  required
                  size="md"
                  leftSection={<Fingerprint size={16} />}
                  styles={{
                    input: {
                      backgroundColor: "rgba(255, 255, 255, 0.05)",
                      border: "1px solid rgba(255, 255, 255, 0.1)",
                      color: "white",
                    },
                  }}
                  {...form.getInputProps("adminId")}
                />
              )}

              <PasswordInput
                label={<Text c="gray.4" size="sm" fw={500}>Password</Text>}
                placeholder="Min. 6 characters"
                required
                size="md"
                styles={{
                  input: {
                    backgroundColor: "rgba(255, 255, 255, 0.05)",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                    color: "white",
                  },
                  innerInput: { color: "white" },
                }}
                {...form.getInputProps("password")}
              />

              <PasswordInput
                label={<Text c="gray.4" size="sm" fw={500}>Confirm Password</Text>}
                placeholder="Repeat password"
                required
                size="md"
                styles={{
                  input: {
                    backgroundColor: "rgba(255, 255, 255, 0.05)",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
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
                radius="md"
                variant="gradient"
                gradient={{ from: "cyan.5", to: "blue.6" }}
                loading={loading}
                leftSection={<UserPlus size={18} />}
                className="mt-4 shadow-lg shadow-cyan-500/20"
              >
                Create Account
              </Button>
            </Stack>
          </form>

          <Text ta="center" mt="xl" size="sm" c="gray.5">
            Already have an account?{" "}
            <Anchor component={Link} href="/login" fw={700} c="cyan.4">
              Sign In
            </Anchor>
          </Text>
        </Paper>
         {/* Footer for Admin direct access */}
         <Text ta="center" mt="lg" size="xs" c="gray.6">
            Clinic Administrator? {" "}
            <Anchor component={Link} href="/signup/admin" c="gray.5" td="underline">
              Initial Setup Page
            </Anchor>
          </Text>
      </Container>
    </Box>
  );
}
