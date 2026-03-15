"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Shield } from "lucide-react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { PasswordInput } from "@/components/login/PasswordInput";
import { cn } from "@/lib/utils";

const loginSchema = z.object({
  username: z
    .string()
    .min(1, "Username is required")
    .max(64, "Username must be 64 characters or less"),
  password: z
    .string()
    .min(1, "Password is required")
    .min(8, "Password must be at least 8 characters"),
});

export type LoginFormValues = z.infer<typeof loginSchema>;

const defaultValues: LoginFormValues = {
  username: "",
  password: "",
};

export interface LoginPageProps {
  onSubmit?: (values: LoginFormValues) => Promise<void> | void;
  onForgotPassword?: () => void;
  onRequestAccess?: () => void;
  className?: string;
}

function BinaryRainBackground() {
  const lines = 12;
  const chars = "01";

  return (
    <div
      className="absolute inset-0 overflow-hidden pointer-events-none select-none opacity-[0.03]"
      aria-hidden
    >
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className="absolute font-mono text-sm text-blue-400 whitespace-nowrap animate-pulse"
          style={{
            left: `${(i / lines) * 100}%`,
            animationDelay: `${i * 0.5}s`,
            animationDuration: "3s",
          }}
        >
          {Array.from({ length: 40 }).map((_, j) => (
            <span key={j} className="opacity-70">
              {chars[Math.floor(Math.random() * chars.length)]}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

function GridBackground() {
  return (
    <div
      className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:48px_48px]"
      aria-hidden
    />
  );
}

export function LoginPage({
  onSubmit,
  onForgotPassword,
  onRequestAccess,
  className,
}: LoginPageProps) {
  const [isLoading, setIsLoading] = React.useState(false);

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues,
  });

  async function handleSubmit(values: LoginFormValues) {
    setIsLoading(true);
    try {
      await onSubmit?.(values);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div
      className={cn(
        "min-h-screen w-full flex items-center justify-center p-4 bg-[#020617] relative",
        className
      )}
      role="main"
      aria-label="CyberGAP login"
    >
      <GridBackground />
      <BinaryRainBackground />

      <Card className="relative w-full max-w-md border-slate-800 rounded-lg shadow-2xl shadow-black/30 bg-slate-900/70 backdrop-blur-md">
        <CardHeader className="space-y-4 text-center pb-2">
          <div
            className="mx-auto flex h-14 w-14 items-center justify-center rounded-lg border border-slate-700 bg-slate-800/50 text-blue-400 ring-2 ring-blue-500/20"
            aria-hidden
          >
            <Shield className="h-7 w-7" />
          </div>
          <div className="space-y-1.5">
            <CardTitle className="text-xl font-semibold text-slate-100">
              CyberGAP
            </CardTitle>
            <CardDescription className="text-slate-400">
              Secure access to the platform
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent className="pt-2">
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(handleSubmit)}
              className="space-y-4"
              noValidate
            >
              <FormField
                control={form.control}
                name="username"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Username</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Enter your username"
                        autoComplete="username"
                        className="focus:shadow-glow-blue-focus"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <PasswordInput
                        placeholder="Enter your password"
                        className="focus:shadow-glow-blue-focus"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button
                type="submit"
                className="w-full mt-2 h-11 font-medium"
                disabled={isLoading}
                aria-busy={isLoading}
              >
                {isLoading ? (
                  <>
                    <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-slate-300 border-t-transparent" />
                    Signing in…
                  </>
                ) : (
                  "Login"
                )}
              </Button>
            </form>
          </Form>
        </CardContent>

        <CardFooter className="flex flex-col gap-2 pt-0">
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-sm">
            {onForgotPassword && (
              <button
                type="button"
                onClick={onForgotPassword}
                className="text-blue-400 hover:text-blue-300 hover:underline focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:ring-offset-2 focus:ring-offset-[#020617] rounded px-1"
              >
                Forgot Password?
              </button>
            )}
            {onRequestAccess && (
              <button
                type="button"
                onClick={onRequestAccess}
                className="text-slate-400 hover:text-slate-200 hover:underline focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:ring-offset-2 focus:ring-offset-[#020617] rounded px-1"
              >
                Request Access
              </button>
            )}
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
