"use client";

import React, { useState } from "react";
import { ArrowRight, Cpu, FileCode2, Server, ShieldCheck } from "lucide-react";

type TxPreset = "auth" | "wallet";

const PRESETS: Record<
  TxPreset,
  {
    label: string;
    mti: string;
    mtiDesc: string;
    maskedPan: string;
    procCode: string;
    procDesc: string;
    hostRoute: string;
    riskScore: string;
    latency: string;
  }
> = {
  auth: {
    label: "MTI 0100 • Card Auth",
    mti: "0100",
    mtiDesc: "Authorization Request",
    maskedPan: "4532 •••• •••• 8910",
    procCode: "000000",
    procDesc: "Goods / POS Purchase",
    hostRoute: "EAS VisionPLUS Host",
    riskScore: "0.03 (PASS)",
    latency: "11ms",
  },
  wallet: {
    label: "MTI 0120 • Wallet Advice",
    mti: "0120",
    mtiDesc: "Tokenized Wallet Advice",
    maskedPan: "5412 •••• •••• 3047",
    procCode: "001000",
    procDesc: "Mobile Wallet Tap",
    hostRoute: "Token Vault + Switch",
    riskScore: "0.02 (PASS)",
    latency: "9ms",
  },
};

/** Interactive dark-mode preview widget showing ISO 8583 AI payment routing. */
export default function IsoRoutingWidget() {
  const [preset, setPreset] = useState<TxPreset>("auth");
  const tx = PRESETS[preset];

  return (
    <div className="bg-[#0F172A] border border-slate-800 rounded-xl shadow-2xl p-5 text-[#F8FAFC]">
      {/* Window Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          <span className="ml-2 font-mono text-[11px] uppercase tracking-wider text-slate-400">
            ISO 8583 // AI Parsing Network
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-emerald-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          Live Switch
        </span>
      </div>

      {/* Interactive Preset Switcher */}
      <div className="mt-4 flex items-center gap-2">
        {(Object.keys(PRESETS) as TxPreset[]).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => setPreset(key)}
            className={`rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
              preset === key
                ? "bg-[#EA580C] text-white font-semibold"
                : "bg-slate-800/80 text-slate-400 border border-slate-700 hover:text-slate-200"
            }`}
          >
            {PRESETS[key].label}
          </button>
        ))}
      </div>

      {/* Routing Flow Diagram */}
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-[1fr_auto_1.15fr_auto_1fr] items-center gap-2.5">
        {/* Node 1: Inbound ISO Msg */}
        <div className="rounded-lg border border-slate-800 bg-slate-900/90 p-3">
          <div className="flex items-center gap-2 text-slate-300">
            <FileCode2 className="h-4 w-4 text-sky-400 shrink-0" />
            <span className="font-mono text-[11px] font-semibold">Inbound ISO Msg</span>
          </div>
          <p className="mt-1 font-mono text-[10px] text-slate-400">MTI {tx.mti} Frame</p>
        </div>

        <ArrowRight className="hidden sm:block h-4 w-4 text-slate-500 mx-auto" />

        {/* Node 2: AI Agent Rule Router */}
        <div className="rounded-lg border border-[#EA580C]/60 bg-[#EA580C]/10 p-3 shadow-[0_0_20px_rgba(234,88,12,0.15)]">
          <div className="flex items-center gap-2 text-[#F8FAFC]">
            <Cpu className="h-4 w-4 text-[#EA580C] shrink-0" />
            <span className="font-mono text-[11px] font-semibold">AI Agent Rule Router</span>
          </div>
          <p className="mt-1 font-mono text-[10px] text-orange-200/90">
            LLM Policy &amp; Risk Gate
          </p>
        </div>

        <ArrowRight className="hidden sm:block h-4 w-4 text-[#EA580C] mx-auto" />

        {/* Node 3: Core Auth Host */}
        <div className="rounded-lg border border-slate-800 bg-slate-900/90 p-3">
          <div className="flex items-center gap-2 text-slate-300">
            <Server className="h-4 w-4 text-emerald-400 shrink-0" />
            <span className="font-mono text-[11px] font-semibold">Core Auth Host</span>
          </div>
          <p className="mt-1 font-mono text-[10px] text-slate-400">{tx.hostRoute}</p>
        </div>
      </div>

      {/* Live Transaction Metadata Preview Box */}
      <div className="mt-4 rounded-lg border border-slate-800 bg-slate-950/80 p-3.5 font-mono text-xs">
        <div className="flex items-center justify-between pb-2 mb-2.5 border-b border-slate-800/80">
          <span className="text-[10px] uppercase tracking-wider text-slate-400">
            Transaction Metadata Preview
          </span>
          <span className="inline-flex items-center gap-1 text-[10px] text-emerald-400">
            <ShieldCheck className="h-3.5 w-3.5" />
            {tx.riskScore} • {tx.latency}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <span className="block text-[10px] uppercase tracking-wider text-slate-500">MTI</span>
            <span className="text-sm font-semibold text-[#EA580C]">{tx.mti}</span>
            <span className="block text-[10px] text-slate-400 mt-0.5">{tx.mtiDesc}</span>
          </div>
          <div>
            <span className="block text-[10px] uppercase tracking-wider text-slate-500">
              Masked PAN
            </span>
            <span className="text-xs font-semibold text-[#F8FAFC]">{tx.maskedPan}</span>
            <span className="block text-[10px] text-slate-400 mt-0.5">PCI-DSS Tokenized</span>
          </div>
          <div>
            <span className="block text-[10px] uppercase tracking-wider text-slate-500">
              Processing Code
            </span>
            <span className="text-sm font-semibold text-sky-400">{tx.procCode}</span>
            <span className="block text-[10px] text-slate-400 mt-0.5">{tx.procDesc}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

