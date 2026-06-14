"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";

export function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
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
    const { error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (authError) {
      setError(authError.message);
      setLoading(false);
      return;
    }

    router.push("/");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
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
          placeholder="you@example.com"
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
          className="w-full rounded-xl border border-primary/10 bg-background/50 px-4 py-3 text-[14px] font-light text-foreground focus:border-primary/30 focus:outline-none"
          placeholder="••••••••"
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
        {loading ? "登录中..." : "登录"}
      </button>

      <div className="flex justify-center gap-6 pt-2 text-[13px] font-light text-muted">
        <Link href="/auth/register" className="hover:text-foreground">
          创建家庭
        </Link>
        <Link href="/auth/join" className="hover:text-foreground">
          加入家庭
        </Link>
      </div>
    </form>
  );
}
