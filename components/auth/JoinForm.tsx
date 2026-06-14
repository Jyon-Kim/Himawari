"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";

export function JoinForm() {
  const router = useRouter();
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [inviteCode, setInviteCode] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (!isSupabaseConfigured()) {
      setError("Supabase 尚未配置，请先在 .env.local 中设置环境变量。");
      setLoading(false);
      return;
    }

    const supabase = createClient();

    const { data: authData, error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { display_name: displayName },
      },
    });

    if (authError) {
      setError(authError.message);
      setLoading(false);
      return;
    }

    if (!authData.user) {
      setError("注册失败，请重试。");
      setLoading(false);
      return;
    }

    const { data: couple, error: coupleError } = await supabase
      .from("couples")
      .select("*")
      .eq("invite_code", inviteCode.toUpperCase())
      .is("user2_id", null)
      .single();

    if (coupleError || !couple) {
      setError("邀请码无效或家庭已满。");
      setLoading(false);
      return;
    }

    const { error: updateCoupleError } = await supabase
      .from("couples")
      .update({ user2_id: authData.user.id })
      .eq("id", couple.id);

    if (updateCoupleError) {
      setError(updateCoupleError.message);
      setLoading(false);
      return;
    }

    await supabase
      .from("profiles")
      .update({
        display_name: displayName,
        couple_id: couple.id,
      })
      .eq("id", authData.user.id);

    router.push("/");
    router.refresh();
    setLoading(false);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="mb-2 block text-[11px] font-medium tracking-[0.2em] text-muted uppercase">
          邀请码
        </label>
        <input
          type="text"
          value={inviteCode}
          onChange={(e) => setInviteCode(e.target.value.toUpperCase())}
          required
          maxLength={8}
          className="w-full rounded-xl border border-primary/10 bg-background/50 px-4 py-3 text-center font-display text-[20px] tracking-[0.3em] text-foreground focus:border-primary/30 focus:outline-none"
          placeholder="XXXXXXXX"
        />
      </div>

      <div>
        <label className="mb-2 block text-[11px] font-medium tracking-[0.2em] text-muted uppercase">
          显示名称
        </label>
        <input
          type="text"
          value={displayName}
          onChange={(e) => setDisplayName(e.target.value)}
          required
          maxLength={20}
          className="w-full rounded-xl border border-primary/10 bg-background/50 px-4 py-3 text-[14px] font-light text-foreground focus:border-primary/30 focus:outline-none"
          placeholder="J"
        />
      </div>

      <div>
        <label className="mb-2 block text-[11px] font-medium tracking-[0.2em] text-muted uppercase">
          邮箱
        </label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full rounded-xl border border-primary/10 bg-background/50 px-4 py-3 text-[14px] font-light text-foreground focus:border-primary/30 focus:outline-none"
        />
      </div>

      <div>
        <label className="mb-2 block text-[11px] font-medium tracking-[0.2em] text-muted uppercase">
          密码
        </label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          minLength={6}
          className="w-full rounded-xl border border-primary/10 bg-background/50 px-4 py-3 text-[14px] font-light text-foreground focus:border-primary/30 focus:outline-none"
        />
      </div>

      {error && (
        <p className="text-[13px] font-light text-red-400/80">{error}</p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-full bg-primary/15 py-3.5 text-[14px] font-medium text-foreground transition-all hover:bg-primary/25 disabled:opacity-50"
      >
        {loading ? "加入中..." : "加入家庭"}
      </button>

      <p className="text-center text-[13px] font-light text-muted">
        已有账号？{" "}
        <Link href="/auth/login" className="text-foreground hover:underline">
          登录
        </Link>
      </p>
    </form>
  );
}
