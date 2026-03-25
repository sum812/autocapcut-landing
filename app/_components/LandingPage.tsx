"use client";

import { useState } from "react";
import type { Lang, Translations } from "../../lib/translations";

const API_BASE = "https://api.aicoachtools.com/api/v1";
const GITHUB_RELEASE = "https://github.com/sum812/autocapcut/releases/latest/download/AutoCapcut-setup.exe";

type Plan = "monthly" | "6months" | "lifetime";

export default function LandingPage({ tr, lang }: { tr: Translations; lang: Lang }) {
  const otherLang = lang === "vi" ? "en" : "vi";
  const otherHref = lang === "vi" ? "/en" : "/";

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Nav tr={tr.nav} otherLang={otherLang} otherHref={otherHref} />
      <Hero tr={tr.hero} />
      <ToolsHub tr={tr.toolsHub} />
      <Features tr={tr.features} />
      <HowItWorks tr={tr.howItWorks} />
      <Pricing tr={tr.pricing} />
      <FAQ tr={tr.faq} />
      <Footer tr={tr.footer} />
    </div>
  );
}

// ─── Nav ─────────────────────────────────────────────────────────────────────

function Nav({
  tr,
  otherLang,
  otherHref,
}: {
  tr: Translations["nav"];
  otherLang: string;
  otherHref: string;
}) {
  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-600 text-white text-sm font-bold">
            AI
          </div>
          <span className="text-base font-bold text-gray-900">
            AICoach<span className="text-teal-600">Tools</span>
          </span>
        </a>

        {/* Nav links */}
        <nav className="hidden items-center gap-8 text-sm font-medium text-gray-600 sm:flex">
          <a href="#autocapcut" className="hover:text-teal-600 transition-colors">{tr.features}</a>
          <a href="#tools" className="hover:text-teal-600 transition-colors">{tr.tools}</a>
          <a href="#pricing" className="hover:text-teal-600 transition-colors">{tr.pricing}</a>
          <a href="#faq" className="hover:text-teal-600 transition-colors">FAQ</a>
        </nav>

        {/* Right */}
        <div className="flex items-center gap-3">
          <a
            href={otherHref}
            className="hidden sm:inline-flex items-center gap-1 rounded-full border border-gray-300 px-3 py-1.5 text-xs font-medium text-gray-600 hover:border-gray-400 hover:text-gray-900 transition-colors"
          >
            🌐 {otherLang.toUpperCase()}
          </a>
          <a
            href={GITHUB_RELEASE}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-teal-600 px-5 py-2 text-sm font-semibold text-white hover:bg-teal-500 transition-colors shadow-sm"
          >
            {tr.download}
          </a>
        </div>
      </div>
    </header>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

function Hero({ tr }: { tr: Translations["hero"] }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-teal-50 to-white">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-teal-100/60 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-5xl px-6 py-20 text-center">
        {/* Badge */}
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-4 py-1.5 text-xs font-semibold text-teal-700">
          <span className="h-1.5 w-1.5 rounded-full bg-teal-500" />
          {tr.badge}
        </div>

        <h1 className="mb-5 text-4xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
          {tr.title1}
          <br />
          <span className="text-teal-600">{tr.title2}</span>
        </h1>

        <p className="mx-auto mb-10 max-w-2xl text-lg text-gray-600 leading-relaxed">
          {tr.desc}
        </p>

        <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <a
            href="#tools"
            className="inline-flex items-center gap-2 rounded-full bg-teal-600 px-8 py-3.5 text-base font-semibold text-white hover:bg-teal-500 transition-colors shadow-md shadow-teal-100"
          >
            <ToolsIcon />
            {tr.ctaDownload}
          </a>
          <a
            href="#pricing"
            className="inline-flex items-center gap-2 rounded-full border border-gray-300 bg-white px-8 py-3.5 text-base font-semibold text-gray-700 hover:border-teal-400 hover:text-teal-600 transition-colors"
          >
            {tr.ctaPricing}
          </a>
        </div>

        <p className="mt-5 text-sm text-gray-400">{tr.note}</p>

        {/* Stats */}
        <div className="mt-14 flex flex-wrap justify-center gap-10 border-t border-gray-100 pt-10">
          {tr.stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-2xl font-extrabold text-gray-900">{s.value}</div>
              <div className="text-xs text-gray-500">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ToolsIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
      <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
    </svg>
  );
}

// ─── Features ─────────────────────────────────────────────────────────────────

function Features({ tr }: { tr: Translations["features"] }) {
  return (
    <section id="autocapcut" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-14 text-center">
          <span className="mb-3 inline-block rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-teal-600">
            {tr.label}
          </span>
          <h2 className="text-3xl font-bold text-gray-900">{tr.title}</h2>
          <p className="mt-3 text-gray-500">{tr.subtitle}</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {tr.items.map((f) => (
            <div
              key={f.title}
              className="group rounded-2xl border border-gray-100 bg-white p-6 shadow-sm hover:border-teal-200 hover:shadow-md transition-all"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-xl group-hover:bg-teal-100 transition-colors">
                {f.icon}
              </div>
              <h3 className="mb-2 font-semibold text-gray-900">{f.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── How It Works ─────────────────────────────────────────────────────────────

function HowItWorks({ tr }: { tr: Translations["howItWorks"] }) {
  return (
    <section className="bg-gray-50 py-24">
      <div className="mx-auto max-w-4xl px-6">
        <div className="mb-14 text-center">
          <span className="mb-3 inline-block rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-teal-600">
            {tr.label}
          </span>
          <h2 className="text-3xl font-bold text-gray-900">{tr.title}</h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          {tr.steps.map((s, i) => (
            <div key={s.title} className="flex gap-5 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-600 text-sm font-bold text-white">
                {i + 1}
              </div>
              <div>
                <h3 className="mb-1.5 font-semibold text-gray-900">{s.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Tools Hub ────────────────────────────────────────────────────────────────

function ToolsHub({ tr }: { tr: Translations["toolsHub"] }) {
  return (
    <section id="tools" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-14 text-center">
          <span className="mb-3 inline-block rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-teal-600">
            {tr.label}
          </span>
          <h2 className="text-3xl font-bold text-gray-900">{tr.title}</h2>
          <p className="mt-3 text-gray-500">{tr.subtitle}</p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {/* AutoCapCut — available */}
          <a
            href="#pricing"
            className="group relative flex flex-col rounded-2xl border-2 border-teal-500 bg-white p-6 shadow-md hover:shadow-lg transition-all"
          >
            <span className="absolute -top-3 left-5 rounded-full bg-teal-600 px-3 py-0.5 text-xs font-semibold text-white">
              {tr.available}
            </span>
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-teal-600 text-2xl text-white font-bold">
              ✂
            </div>
            <h3 className="mb-1.5 font-bold text-gray-900">AutoCapCut</h3>
            <p className="mb-4 flex-1 text-sm text-gray-500 leading-relaxed">{tr.autocapcutDesc}</p>
            <div className="flex items-center gap-1.5 text-sm font-semibold text-teal-600 group-hover:gap-2.5 transition-all">
              {tr.viewDetail} <span>→</span>
            </div>
          </a>

          {/* AutoMeta — available */}
          <a
            href="https://autometa.aicoachtools.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex flex-col rounded-2xl border-2 border-violet-500 bg-white p-6 shadow-md hover:shadow-lg transition-all"
          >
            <span className="absolute -top-3 left-5 rounded-full bg-violet-600 px-3 py-0.5 text-xs font-semibold text-white">
              {tr.autoMetaLabel}
            </span>
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-violet-600 text-2xl text-white font-bold">
              ✦
            </div>
            <h3 className="mb-1.5 font-bold text-gray-900">AutoMeta</h3>
            <p className="mb-4 flex-1 text-sm text-gray-500 leading-relaxed">{tr.autoMetaDesc}</p>
            <div className="flex items-center gap-1.5 text-sm font-semibold text-violet-600 group-hover:gap-2.5 transition-all">
              {tr.autoMetaCta} <span>→</span>
            </div>
          </a>

          {/* AutoSRT — available */}
          <a
            href="https://autosrt.aicoachtools.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-sm hover:border-emerald-200 hover:shadow-md transition-all"
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white text-xl font-bold shadow-md shadow-emerald-100">
              ⟨/⟩
            </div>
            <h3 className="mb-1.5 font-bold text-gray-900">AutoSRT</h3>
            <p className="mb-4 flex-1 text-sm text-gray-500 leading-relaxed">{tr.autoSrtDesc}</p>
            <div className="flex items-center gap-1.5 text-sm font-semibold text-emerald-600 group-hover:gap-2.5 transition-all">
              {tr.autoSrtCta} <span>→</span>
            </div>
          </a>

          {/* Coming soon slots */}
          {tr.comingSoon.map((tool) => (
            <div
              key={tool.title}
              className="flex flex-col rounded-2xl border border-dashed border-gray-300 bg-gray-50 p-6"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gray-200 text-2xl">
                {tool.icon}
              </div>
              <h3 className="mb-1.5 font-bold text-gray-400">{tool.title}</h3>
              <p className="mb-4 flex-1 text-sm text-gray-400 leading-relaxed">{tool.desc}</p>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-400">
                <span className="h-1.5 w-1.5 rounded-full bg-orange-400" />
                {tr.comingSoonLabel}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Pricing ─────────────────────────────────────────────────────────────────

function Pricing({ tr }: { tr: Translations["pricing"] }) {
  const [modal, setModal] = useState<Plan | null>(null);
  // index 0=Free(no modal), 1=monthly, 2=6months, 3=lifetime
  const planKeys: Plan[] = ["monthly", "monthly", "6months", "lifetime"];

  return (
    <section id="pricing" className="bg-gray-50 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-14 text-center">
          <span className="mb-3 inline-block rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-teal-600">
            {tr.label}
          </span>
          <h2 className="text-3xl font-bold text-gray-900">{tr.title}</h2>
          <p className="mt-3 text-gray-500">{tr.subtitle}</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {tr.plans.map((plan, i) => (
            <PricingCard
              key={plan.title}
              plan={plan}
              onBuy={i > 0 ? () => setModal(planKeys[i]) : undefined}
              downloadHref={i === 0 ? GITHUB_RELEASE : undefined}
            />
          ))}
        </div>
      </div>
      {modal && (
        <PaymentModal plan={modal} onClose={() => setModal(null)} tr={tr} />
      )}
    </section>
  );
}

function PricingCard({
  plan,
  onBuy,
  downloadHref,
}: {
  plan: Translations["pricing"]["plans"][number];
  onBuy?: () => void;
  downloadHref?: string;
}) {
  return (
    <div
      className={`relative flex flex-col rounded-2xl p-7 ${
        plan.highlight
          ? "border-2 border-teal-500 bg-white shadow-xl shadow-teal-100"
          : "border border-gray-200 bg-white shadow-sm"
      }`}
    >
      {"badge" in plan && plan.badge && (
        <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-teal-600 px-3 py-0.5 text-xs font-semibold text-white">
          {plan.badge}
        </span>
      )}
      <div className="mb-1 text-sm font-semibold text-gray-500">{plan.title}</div>
      <div className="mb-6 flex items-baseline gap-1">
        <span className="text-3xl font-extrabold text-gray-900">{plan.price}</span>
        <span className="text-sm text-gray-400">{plan.period}</span>
      </div>
      <ul className="mb-8 flex flex-col gap-3 text-sm text-gray-600">
        {plan.features.map((f) => (
          <li key={f} className="flex items-start gap-2">
            <span className="mt-0.5 text-teal-500 font-bold">✓</span>
            {f}
          </li>
        ))}
      </ul>
      {downloadHref ? (
        <a
          href={downloadHref}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto block rounded-full border border-gray-300 py-3 text-center text-sm font-semibold text-gray-700 hover:border-teal-400 hover:text-teal-600 transition-colors"
        >
          {plan.cta}
        </a>
      ) : (
        <button
          onClick={onBuy}
          className={`mt-auto block w-full rounded-full py-3 text-center text-sm font-semibold transition-colors ${
            plan.highlight
              ? "bg-teal-600 text-white hover:bg-teal-500 shadow-md shadow-teal-100"
              : "border border-gray-300 text-gray-700 hover:border-teal-400 hover:text-teal-600"
          }`}
        >
          {plan.cta}
        </button>
      )}
    </div>
  );
}

const PLAN_PRICE: Record<Plan, string> = {
  monthly:   "249,000₫/tháng",
  "6months": "1,199,000₫ / 6 tháng",
  lifetime:  "2,499,000₫ / vĩnh viễn",
};

type QrData = {
  qr_url: string;
  order_code: string;
  amount: number;
  bank_info: { bank: string; account: string; content: string };
};

function PaymentModal({
  plan,
  onClose,
  tr,
}: {
  plan: Plan;
  onClose: () => void;
  tr: Translations["pricing"];
}) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [qrData, setQrData] = useState<QrData | null>(null);
  const [resendState, setResendState] = useState<"idle" | "loading" | "done">("idle");
  const [resendVisible, setResendVisible] = useState(false);
  const planLabel = tr.plans[["monthly", "6months", "lifetime"].indexOf(plan)]?.title ?? plan;

  async function handleResend() {
    if (!email.includes("@") || resendState !== "idle") return;
    setResendState("loading");
    try {
      await fetch(`${API_BASE}/license/resend`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
    } finally {
      setResendState("done");
    }
  }

  async function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email.includes("@")) { setError("Email không hợp lệ"); return; }
    setLoading(true);
    setError("");
    try {
      const resp = await fetch(`${API_BASE}/payment/create`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan, email }),
      });
      const data = await resp.json() as QrData & { error?: string };
      if (data.qr_url) {
        setQrData(data);
        // Hiện nút resend sau 2 phút — đủ thời gian để webhook xử lý
        setTimeout(() => setResendVisible(true), 2 * 60 * 1000);
      } else {
        setError(data.error ?? "Có lỗi xảy ra, vui lòng thử lại.");
      }
    } catch {
      setError("Không thể kết nối server. Vui lòng thử lại.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4" onClick={onClose}>
      <div
        className="w-full max-w-sm rounded-2xl border border-gray-200 bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {!qrData ? (
          <>
            <h3 className="mb-1 text-lg font-bold text-gray-900">{planLabel}</h3>
            <p className="mb-6 text-sm font-semibold text-teal-600">{PLAN_PRICE[plan]}</p>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">Email nhận license key</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-100"
                />
              </div>
              {error && <p className="text-xs text-red-500">{error}</p>}
              <button
                type="submit"
                disabled={loading}
                className="rounded-full bg-teal-600 py-3 text-sm font-semibold text-white hover:bg-teal-500 disabled:opacity-60 transition-colors"
              >
                {loading ? "Đang tạo mã QR..." : "Tiếp tục →"}
              </button>
            </form>
          </>
        ) : (
          <>
            <h3 className="mb-1 text-center text-base font-bold text-gray-900">Quét QR để thanh toán</h3>
            <p className="mb-4 text-center text-xs text-gray-500">
              MoMo · Tất cả ứng dụng ngân hàng Việt Nam
            </p>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={qrData.qr_url}
              alt="QR thanh toán"
              className="mx-auto mb-4 h-52 w-52 rounded-xl border border-gray-100"
            />
            <div className="mb-4 rounded-xl border border-gray-100 bg-gray-50 p-4 text-xs space-y-2.5">
              <Row label="Ngân hàng" value={qrData.bank_info.bank} />
              <Row label="Số tài khoản" value={qrData.bank_info.account} copy />
              <Row label="Số tiền" value={qrData.amount.toLocaleString("vi-VN") + "₫"} />
              <Row label="Nội dung CK" value={qrData.bank_info.content} copy highlight />
            </div>
            <p className="text-center text-xs text-gray-400">
              Sau khi thanh toán, license key gửi đến <span className="font-medium text-gray-700">{email}</span> trong vài phút.
            </p>

            {/* Resend license — chỉ hiện sau 2 phút để tránh click trước khi thanh toán */}
            {resendVisible && (
              <div className="mt-4 rounded-xl border border-gray-100 bg-gray-50 p-3 text-center">
                <p className="text-xs text-gray-500 mb-2">Đã thanh toán nhưng chưa nhận được email?</p>
                {resendState === "done" ? (
                  <p className="text-xs font-semibold text-teal-600">✓ Đã gửi lại! Kiểm tra cả thư mục Spam.</p>
                ) : (
                  <button
                    onClick={handleResend}
                    disabled={resendState === "loading"}
                    className="text-xs font-semibold text-teal-600 hover:underline disabled:opacity-60"
                  >
                    {resendState === "loading" ? "Đang gửi lại..." : "Gửi lại license key →"}
                  </button>
                )}
              </div>
            )}
          </>
        )}
        <button onClick={onClose} className="mt-4 w-full text-center text-xs text-gray-400 hover:text-gray-600">
          Đóng
        </button>
      </div>
    </div>
  );
}

function Row({ label, value, copy, highlight }: { label: string; value: string; copy?: boolean; highlight?: boolean }) {
  const [copied, setCopied] = useState(false);
  function handleCopy() {
    navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }
  return (
    <div className="flex items-center justify-between gap-2">
      <span className="text-gray-400 shrink-0">{label}</span>
      <span className={`font-mono font-semibold ${highlight ? "text-teal-600" : "text-gray-800"}`}>{value}</span>
      {copy && (
        <button onClick={handleCopy} className="shrink-0 text-gray-400 hover:text-teal-600 transition-colors">
          {copied ? "✓" : "copy"}
        </button>
      )}
    </div>
  );
}

// ─── FAQ ─────────────────────────────────────────────────────────────────────

function FAQ({ tr }: { tr: Translations["faq"] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section id="faq" className="py-24">
      <div className="mx-auto max-w-3xl px-6">
        <div className="mb-14 text-center">
          <span className="mb-3 inline-block rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-teal-600">
            FAQ
          </span>
          <h2 className="text-3xl font-bold text-gray-900">{tr.title}</h2>
        </div>
        <div className="flex flex-col divide-y divide-gray-100 rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden">
          {tr.items.map((item, i) => (
            <div key={i}>
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between px-6 py-5 text-left hover:bg-gray-50 transition-colors"
              >
                <span className="font-semibold text-gray-900 pr-4">{item.q}</span>
                <span className={`shrink-0 text-teal-500 text-lg font-bold transition-transform ${open === i ? "rotate-45" : ""}`}>
                  +
                </span>
              </button>
              {open === i && (
                <div className="px-6 pb-5 text-sm text-gray-500 leading-relaxed border-t border-gray-50 pt-4">
                  {item.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function Footer({ tr }: { tr: Translations["footer"] }) {
  return (
    <footer className="border-t border-gray-100 bg-gray-50 py-12">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col items-center gap-8 sm:flex-row sm:items-start sm:justify-between">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-600 text-white text-sm font-bold">
                AI
              </div>
              <span className="text-base font-bold text-gray-900">
                AICoach<span className="text-teal-600">Tools</span>
              </span>
            </div>
            <p className="max-w-xs text-sm text-gray-400 leading-relaxed">{tr.tagline}</p>
          </div>

          {/* Links */}
          <div className="flex flex-col gap-2 text-center sm:text-right">
            <a href={GITHUB_RELEASE} target="_blank" rel="noopener noreferrer" className="text-sm text-gray-500 hover:text-teal-600 transition-colors">
              GitHub
            </a>
            <a href="mailto:support@aicoachtools.com" className="text-sm text-gray-500 hover:text-teal-600 transition-colors">
              {tr.contact}
            </a>
            <a href="#" className="text-sm text-gray-500 hover:text-teal-600 transition-colors">
              {tr.privacy}
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-gray-200 pt-8 text-center text-xs text-gray-400">
          © {new Date().getFullYear()} AICoachTools. {tr.rights}
        </div>
      </div>
    </footer>
  );
}
