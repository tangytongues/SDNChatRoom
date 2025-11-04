import { useState } from "react";
import LoginForm from "@/components/LoginForm";

interface LoginProps {
  onLogin: (username: string) => void;
}

export default function Login({ onLogin }: LoginProps) {
  const handleLogin = (username: string, password: string) => {
    console.log("Login:", username, password);
    onLogin(username);
  };

  return <LoginForm onLogin={handleLogin} />;
}
