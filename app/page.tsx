"use client";
import { LoginPage } from "@/components/login/LoginPage";

export default function Home() {
  function handleLogin(values: { username: string; password: string }) {
    console.log("Login submitted:", values);
    // Replace with actual auth (e.g., signIn from next-auth, or API call)
  }

  function handleForgotPassword() {
    console.log("Forgot password");
    // Navigate to forgot-password or open modal
  }

  function handleRequestAccess() {
    console.log("Request access");
    // Navigate to request access page
  }

  return (
    <LoginPage
      onSubmit={handleLogin}
      onForgotPassword={handleForgotPassword}
      onRequestAccess={handleRequestAccess}
    />
  );
}
