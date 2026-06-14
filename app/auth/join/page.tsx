import { AuthLayout } from "@/components/auth/AuthLayout";
import { JoinForm } from "@/components/auth/JoinForm";

export default function JoinPage() {
  return (
    <AuthLayout title="加入家庭" subtitle="输入邀请码，与 TA 相聚">
      <JoinForm />
    </AuthLayout>
  );
}
