"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";

export function RegisterForm() {
  const router = useRouter();
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [relationshipStart, setRelationshipStart] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [error, setError] = useState("");
  const [inviteCode, setInviteCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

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

    if (authData.user) {
      await supabase
        .from("profiles")
        .update({ display_name: displayName })
        .eq("id", authData.user.id);

      const code = Math.random().toString(36).substring(2, 10).toUpperCase();

      const { data: couple, error: coupleError } = await supabase
        .from("couples")
        .insert({
          user1_id: authData.user.id,
          invite_code: code,
          relationship_start_date: relationshipStart,
        })
        .select()
        .single();

      if (coupleError) {
        setError(coupleError.message);
        setLoading(false);
        return;
      }

      await supabase
        .from("profiles")
        .update({ couple_id: couple.id })
        .eq("id", authData.user.id);

      setInviteCode(code);
      setSuccess(true);
    }

    setLoading(false);
  }

  if (success) {
    return (
      <div className="space-y-6 text-center">
        <p className="font-display text-[22px] font-light text-foreground">
          家庭已创建
        </p>
        <p className="text-[14px] font-light text-muted">
          请将邀请码分享给你的另一半
        </p>
        <div className="rounded-2xl bg-primary/10 py-6">
          <p className="font-display text-[32px] tracking-[0.2em] text-primary">
            {inviteCode}
          </p>
        </div>
        <button
          type="button"
          onClick={() => router.push("/")}
          className="w-full rounded-full bg-primary/15 py-3.5 text-[14px] font-medium text-foreground transition-all hover:bg-primary/25"
        >
          进入 Himawari
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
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
          placeholder="M"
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

      <div>
        <label className="mb-2 block text-[11px] font-medium tracking-[0.2em] text-muted uppercase">
          在一起的开始日期
        </label>
        <input
          type="date"
          value={relationshipStart}
          onChange={(e) => setRelationshipStart(e.target.value)}
          required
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
        {loading ? "创建中..." : "创建家庭"}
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
