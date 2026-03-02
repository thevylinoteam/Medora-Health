"use client";

import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  loginUserAction,
  googleSignInAction,
  sendPasswordResetAction,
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
  Group,
  Anchor,
  Divider,
  Box,
  Stack,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { z } from "zod";
import { Stethoscope, LogIn, Mail, ChevronLeft } from "lucide-react";

const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export default function LoginPage() {
  const [showForgot, setShowForgot] = React.useState(false);
  const [resetSent, setResetSent] = React.useState(false);
  const dispatch = useDispatch() as AppDispatch;
  const router = useRouter();
  const loading = useSelector((state: RootState) => state.auth.loading);
  const error = useSelector((state: RootState) => state.auth.error);

  const form = useForm({
    initialValues: {
      email: "",
      password: "",
    },
  });

  const forgotForm = useForm({
    initialValues: {
      email: "",
    },
  });

  const handleLogin = async (values: typeof form.values) => {
    const result = loginSchema.safeParse(values);
    if (!result.success) {
      const errors = result.error.flatten().fieldErrors;
      form.setErrors({
        email: errors.email?.[0],
        password: errors.password?.[0],
      });
      return;
    }
    try {
      await dispatch(loginUserAction(values));
      toast.success("Welcome back! Redirecting...");
      router.push("/dashboard");
    } catch (err: any) {
      toast.error(err.message || "Login failed. Check your credentials.");
    }
  };

  const handleGoogle = async () => {
    try {
      await dispatch(googleSignInAction());
      toast.success("Signed in with Google!");
      router.push("/dashboard");
    } catch (err: any) {
      toast.error(err.message || "Google sign-in failed. Please try again.");
    }
  };

  const handleForgot = async (values: typeof forgotForm.values) => {
    try {
      await dispatch(sendPasswordResetAction(values.email));
      toast.success("Password reset email sent! Check your inbox.");
      setResetSent(true);
    } catch (err) {
      toast.error("Failed to send reset email. Please try again.");
    }
  };

  return (
    <Box
      className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden"
      style={{
        background: "#020617",
      }}
    >
      {/* Background Image / Overlay */}
      <Box 
        className="absolute inset-0 z-0 opacity-20 bg-cover bg-center"
        style={{ backgroundImage: "url('/assets/images/clinic-modern.jpg')" }}
      />
      <Box className="absolute inset-0 z-1 bg-gradient-to-br from-[#020617] via-[#020617]/90 to-cyan-900/20" />

      {/* Animated background elements */}
      <Box className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-cyan-500/10 rounded-full blur-[120px] animate-pulse" />
      <Box className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600/10 rounded-full blur-[100px]" />

      <Container size={500} className="relative z-10 w-full px-4 py-10">
        <Stack align="center" gap="xs" mb={40}>
          <Box className="w-14 h-14 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-cyan-500/20 rotate-3 hover:rotate-0 transition-transform cursor-pointer">
            <Stethoscope size={28} color="white" />
          </Box>
          <Title
            order={1}
            size="h2"
            fw={900}
            className="text-white tracking-tighter text-3xl"
          >
            ClinicAI
          </Title>
          <Text c="gray.5" size="sm" fw={500}>
            The Next Generation Health Portal
          </Text>
        </Stack>

        <Paper
          radius={32}
          p={45}
          className="group"
          style={{
            backgroundColor: "rgba(15, 23, 42, 0.6)",
            backdropFilter: "blur(40px)",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            boxShadow: "0 50px 100px -20px rgba(0, 0, 0, 0.7)",
          }}
        >
          {!showForgot ? (
            <>
              <Title
                order={2}
                size="h3"
                fw={800}
                mb={30}
                className="text-white tracking-tight text-2xl"
              >
                Welcome Back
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

              <form onSubmit={form.onSubmit(handleLogin)}>
                <Stack gap="md">
                  <TextInput
                    label={
                      <Text c="gray.4" size="sm" fw={600}>
                        Email Address
                      </Text>
                    }
                    placeholder="doctor@clinic.com"
                    required
                    size="md"
                    styles={{
                      input: {
                        backgroundColor: "rgba(255, 255, 255, 0.04)",
                        border: "1px solid rgba(255, 255, 255, 0.1)",
                        height: "54px",
                        borderRadius: "16px",
                        color: "white",
                        "&:focus": { borderColor: "#06b6d4", backgroundColor: "rgba(255,255,255,0.08)" },
                      },
                    }}
                    {...form.getInputProps("email")}
                  />

                  <Stack gap={5}>
                    <PasswordInput
                      label={
                        <Text c="gray.4" size="sm" fw={600}>
                          Password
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
                          "&:focus": { borderColor: "#06b6d4", backgroundColor: "rgba(255,255,255,0.08)" },
                        },
                        innerInput: { color: "white" },
                        visibilityToggle: { color: "gray" },
                      }}
                      {...form.getInputProps("password")}
                    />
                    <Group justify="flex-end">
                      <Anchor
                        component="button"
                        type="button"
                        size="xs"
                        fw={700}
                        c="cyan.4"
                        onClick={() => setShowForgot(true)}
                        className="hover:text-cyan-300 transition-colors uppercase tracking-wider"
                      >
                        Forgot password?
                      </Anchor>
                    </Group>
                  </Stack>

                  <Button
                    type="submit"
                    fullWidth
                    size="lg"
                    radius="xl"
                    variant="gradient"
                    gradient={{ from: "cyan.4", to: "blue.7" }}
                    loading={loading}
                    leftSection={<LogIn size={18} />}
                    className="mt-6 h-[54px] shadow-2xl shadow-cyan-500/30 hover:scale-[1.02] active:scale-[0.98] transition-all"
                  >
                    Authenticate
                  </Button>
                </Stack>
              </form>

              <Divider
                label="OR"
                labelPosition="center"
                my="xl"
                styles={{
                  label: { color: "rgba(255, 255, 255, 0.2)", fontSize: "10px", fontWeight: 700 },
                }}
              />

              <Button
                variant="outline"
                c="white"
                fullWidth
                size="lg"
                radius="xl"
                onClick={handleGoogle}
                disabled={loading}
                className="h-[54px] border-white/10 hover:bg-white/5 transition-all"
                leftSection={
                  <Box className="w-5 h-5 flex items-center">
                    <svg viewBox="0 0 24 24">
                      <path
                        fill="#4285F4"
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                      />
                      <path
                        fill="#EA4335"
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                      />
                    </svg>
                  </Box>
                }
              >
                Sign in with Google
              </Button>

              <Text ta="center" mt="xl" size="sm" c="gray.5" fw={500}>
                New to ClinicAI?{" "}
                <Anchor component={Link} href="/signup" fw={800} c="cyan.4" className="hover:underline">
                  Create Identity
                </Anchor>
              </Text>
            </>
          ) : (
            <Stack gap="xl">
              <Anchor
                component="button"
                size="xs"
                fw={800}
                c="cyan.4"
                onClick={() => {
                  setShowForgot(false);
                  setResetSent(false);
                }}
                className="flex items-center gap-2 self-start hover:text-cyan-300 transition uppercase tracking-widest"
              >
                <ChevronLeft size={16} /> <div>Go Back</div>
              </Anchor>
              <Title
                order={2}
                size="h3"
                fw={800}
                className="text-white tracking-tight"
              >
                Recovery
              </Title>
              <Text size="sm" c="gray.5" fw={500}>
                Enter account email to receive a secure reset token.
              </Text>

              {resetSent ? (
                <Box
                  className="p-6 rounded-2xl animate-fade-in"
                  style={{
                    backgroundColor: "rgba(34, 197, 94, 0.08)",
                    border: "1px solid rgba(34, 197, 94, 0.2)",
                  }}
                >
                  <Text ta="center" size="sm" fw={700} c="green.4">
                    ✅ Reset instructions dispatched!
                  </Text>
                </Box>
              ) : (
                <form onSubmit={forgotForm.onSubmit(handleForgot)}>
                  <Stack gap="lg">
                    <TextInput
                      label={<Text c="gray.4" size="sm" fw={600}>Email Address</Text>}
                      placeholder="your@email.com"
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
                      {...forgotForm.getInputProps("email")}
                    />
                    <Button
                      type="submit"
                      fullWidth
                      size="lg"
                      radius="xl"
                      variant="gradient"
                      gradient={{ from: "cyan.4", to: "blue.7" }}
                      loading={loading}
                      leftSection={<Mail size={18} />}
                      className="h-[54px] shadow-xl shadow-cyan-500/20"
                    >
                      Authorize Reset
                    </Button>
                  </Stack>
                </form>
              )}
            </Stack>
          )}
        </Paper>
      </Container>
    </Box>
  );
}
