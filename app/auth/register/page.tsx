import { AuthLayout } from "@/components/auth/AuthLayout";
import { RegisterForm } from "@/components/auth/RegisterForm";

export default function RegisterPage() {
  return (
    <AuthLayout title="创建家庭" subtitle="开始你们的 Himawari 之旅">
      <RegisterForm />
    </AuthLayout>
  );
}
