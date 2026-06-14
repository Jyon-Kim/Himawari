import { AuthLayout } from "@/components/auth/AuthLayout";
import { LoginForm } from "@/components/auth/LoginForm";

export default function LoginPage() {
  return (
    <AuthLayout title="欢迎回来" subtitle="Just You.">
      <LoginForm />
    </AuthLayout>
  );
}
