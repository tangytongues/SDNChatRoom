import { useState } from "react";
import LoginForm from "@/components/LoginForm";
import { login } from "@/lib/auth";
import { useToast } from "@/hooks/use-toast";

interface LoginProps {
  onLogin: (userId: string, username: string) => void;
}

export default function Login({ onLogin }: LoginProps) {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleLogin = async (username: string, password: string) => {
    setIsLoading(true);
    try {
      const user = await login(username, password);
      onLogin(user.id, user.username);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Login Failed",
        description: error instanceof Error ? error.message : "Invalid credentials",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return <LoginForm onLogin={handleLogin} />;
}
