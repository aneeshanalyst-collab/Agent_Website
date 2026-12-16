import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bot,
  Code2,
  Cpu,
  CreditCard,
  Layers,
  Server,
  ShieldCheck,
  Terminal,
  Users,
} from "lucide-react";
import Container from "@/components/Container";
import IsoRoutingWidget from "@/components/IsoRoutingWidget";

export default function Home() {
  const focusItems = [
    {
      title: "Agentic AI",
      description: "Autonomous systems for financial services",
      Icon: Bot,
    },
    {
      title: "Payment Infrastructure",
      description: "Engineering intelligent payment platforms",
      Icon: CreditCard,
    },
    {
      title: "Modern Engineering",
      description: "Cloud-native, API-first architectures, LLMs, RAG, MCP & AI Agents",
      Icon: Layers,
    },
    {
      title: "Modern Full Stack",
      description: "FastAPI • React • Docker • Cloud",
      Icon: Code2,
    },
  ];

  const expertiseAreas = [
    {
      title: "Payment Authorization",
      description:
        "Expertise in Enhanced Authorization Systems (EAS), wallet transactions (Samsung Pay / Mobile Wallets), and QR transaction processing.",
      Icon: CreditCard,
    },
    {
      title: "Mainframe Engineering",
      description:
        "Proficient with COBOL, CICS online programming, JCL batch runs, DB2 databases, VSAM file systems, and performance tuning (RLS).",
      Icon: Server,
    },
    {
      title: "Team Leadership",
      description:
        "Led offshore engineering teams, aligned requirements with global client stakeholders, and managed critical batch schedules.",
      Icon: Users,
    },
    {
      title: "AI & Future Tech",
      description:
        "Extending legacy core systems using modern AI, creating agentic copilots for banking rules, and implementing FastAPI applications.",
      Icon: Cpu,
    },
  ];

  const roadmapPhases = [
    {
      phase: "Phase 1",
      title: "Payment Switch & Rule Engine",
      status: "In Progress",
      active: true,
    },
    {
      phase: "Phase 2",
      title: "Real-time AI Authorization Copilot",
      status: "Upcoming",
      active: false,
    },
    {
      phase: "Phase 3",
      title: "Agentic Compliance Operations",
      status: "Planned",
      active: false,
    },
  ];

  const finAgentStack = ["Python", "FastAPI", "OpenAI API", "React", "Docker"];

  return (
    <div className="flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      {/* Hero Section (Split 2-Column Layout + Architectural Dot Grid) */}
      <section className="relative overflow-hidden bg-[#F8FAFC] pt-16 pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-dot-matrix opacity-80"
        />

        <Container className="relative z-10 grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Column */}
          <div className="flex flex-col gap-5 lg:col-span-6">
            <p className="font-mono text-xs tracking-wider uppercase text-[#0F172A] font-semibold">
              Authorization/Payment Expert | Agentic AI Specialist | Modernisation Consultant
            </p>

            <h1 className="text-4xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
              Engineering the Future of{" "}
              <span className="text-[#EA580C]">AI-Powered Payments</span>
            </h1>

            <div className="flex flex-col gap-3.5 text-[#475569] max-w-2xl leading-relaxed text-sm sm:text-base">
              <p>
                Technology has continually transformed the way we move money—from cash to cards,
                online banking to real-time payments—making every generation of financial systems
                faster, more secure, and more accessible.
              </p>
              <p>
                For over a decade, I&apos;ve worked behind the scenes where every payment demanded
                reliability, resilience, and trust.
              </p>
              <p>
                Today, I&apos;m bridging traditional payment infrastructure with Agentic AI and
                modern full-stack engineering to explore what&apos;s possible next.
              </p>
              <p className="text-[#C2410C] font-semibold">
                Building the next generation of intelligent payment infrastructure—where AI makes
                financial systems faster, smarter, and more resilient.
              </p>
            </div>

            {/* 3-Tier Button Hierarchy */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/projects"
                className="inline-flex items-center justify-center rounded-lg bg-[#EA580C] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#C2410C] hover:shadow focus:outline-none focus:ring-2 focus:ring-[#EA580C] focus:ring-offset-2"
              >
                Explore Projects
              </Link>
              <Link
                href="/resume"
                className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition-all duration-200 hover:bg-slate-50 hover:border-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2"
              >
                View Resume
              </Link>
              <Link
                href="/contact"
                className="group inline-flex items-center gap-1.5 px-2 py-2.5 text-sm font-semibold text-[#0F172A] transition-colors duration-200 hover:text-[#EA580C]"
              >
                <span>Get In Touch</span>
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-200 group-hover:translate-x-1"
                >
                  &rarr;
                </span>
              </Link>
            </div>
          </div>

          {/* Right Column: Interactive Dark-Mode ISO 8583 Widget */}
          <div className="lg:col-span-6">
            <IsoRoutingWidget />
          </div>
        </Container>
      </section>

      {/* Current Focus Ticker / Strip (Navy Blue Theme) */}
      <section className="border-y border-slate-800 bg-[#0F172A] py-8">
        <Container>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {focusItems.map((item) => {
              const Icon = item.Icon;
              return (
                <div
                  key={item.title}
                  className="flex items-start gap-3 rounded-xl border border-slate-800 bg-slate-900/80 p-4"
                >
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#EA580C]/40 bg-[#EA580C]/15 text-[#EA580C]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#F8FAFC]">
                      {item.title}
                    </span>
                    <span className="mt-1 text-xs text-[#94A3B8] leading-snug">
                      {item.description}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Core Expertise Areas (4-Column / 2x2 Bento Grid) */}
      <section className="bg-[#F8FAFC] py-20">
        <Container>
          <div className="mb-12 max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-wider text-[#EA580C] font-semibold mb-2">
              Enterprise Capabilities
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
              Core Expertise Areas
            </h2>
            <p className="mt-2 text-sm text-[#475569]">
              Deep understanding of high-throughput payment architectures combined with hands-on
              systems analysis.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {expertiseAreas.map((area) => {
              const Icon = area.Icon;
              return (
                <div
                  key={area.title}
                  className="flex flex-col gap-3 rounded-xl border-2 border-[#EA580C] bg-white p-6 shadow-sm transition-all hover:shadow-md"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-orange-200/70 bg-orange-50 text-[#EA580C] mb-1">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-semibold text-[#0F172A]">{area.title}</h3>
                  <p className="text-xs text-[#475569] leading-relaxed">{area.description}</p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Featured Flagship Project: "FinAgent AI" (Full-Width Dark Navy Section) */}
      <section className="bg-[#0F172A] py-20 text-[#F8FAFC]">
        <Container>
          {/* Header Badge */}
          <div className="mb-8 flex flex-col gap-3">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#EA580C]/40 bg-[#EA580C]/10 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-orange-200">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#EA580C] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#EA580C]" />
              </span>
              FEATURED OPEN-SOURCE PROJECT • ACTIVE DEVELOPMENT
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
              Featured Flagship Project
            </h2>
            <p className="max-w-2xl text-sm text-[#94A3B8]">
              Introducing my active open-source project bridging Generative AI and core payment
              processing lines.
            </p>
          </div>

          {/* 2-Column Content */}
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            {/* Left: Description & Tech Stack */}
            <div className="flex flex-col gap-5 lg:col-span-6">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[#EA580C] mb-1">
                  Open-Source Payment Intelligence
                </p>
                <h3 className="text-3xl font-extrabold tracking-tight text-[#F8FAFC]">
                  FinAgent AI
                </h3>
              </div>

              <p className="text-sm text-[#94A3B8] leading-relaxed">
                An open-source platform demonstrating how Generative and Agentic AI can transform
                traditional payment systems. It combines credit card authorization principles with
                intelligent assistant routing to construct compliance audits, ISO 8583 parsers, and
                smart routing networks.
              </p>

              <div className="flex flex-wrap gap-2 py-1">
                {finAgentStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-slate-700 bg-slate-800/80 px-3 py-1 font-mono text-xs text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="pt-2">
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#EA580C] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#C2410C]"
                >
                  <span>Project Architecture Details</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Right: Dark Code / Architecture Preview Window */}
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950/90 shadow-2xl">
                {/* Preview Window Header */}
                <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900/90 px-4 py-2.5">
                  <div className="flex items-center gap-2 font-mono text-[11px] text-slate-400">
                    <Terminal className="h-3.5 w-3.5 text-[#EA580C]" />
                    <span>iso8583_copilot_payload.json</span>
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-400">
                    Schema Validated
                  </span>
                </div>

                {/* JSON Payload */}
                <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-slate-300">
                  <code>{`{
  "mti": "0100",
  "de02_masked_pan": "4532********8910",
  "de03_processing_code": "000000",
  "de04_amount_minor": "000000014500",
  "ai_copilot": {
    "policy_match": "CARD_PRESENT_EMV",
    "anomaly_score": 0.03,
    "route_target": "CORE_SWITCH_PRIMARY"
  }
}`}</code>
                </pre>

                {/* Connected Routing Node Diagram */}
                <div className="border-t border-slate-800 bg-slate-900/70 px-4 py-3.5">
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_auto_1fr_auto_1fr] sm:items-center">
                    <div className="rounded-md border border-slate-700/80 bg-slate-800/70 px-3 py-2 text-center font-mono text-[11px] text-slate-200">
                      ISO 8583 Parser
                    </div>
                    <ArrowRight className="hidden sm:block h-3.5 w-3.5 text-slate-500 mx-auto" />
                    <div className="rounded-md border border-[#EA580C]/60 bg-[#EA580C]/15 px-3 py-2 text-center font-mono text-[11px] font-semibold text-orange-200">
                      Agentic Rule Router
                    </div>
                    <ArrowRight className="hidden sm:block h-3.5 w-3.5 text-[#EA580C] mx-auto" />
                    <div className="flex items-center justify-center gap-1.5 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 font-mono text-[11px] text-emerald-300">
                      <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                      <span>Audit &amp; Host</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Horizontal System Roadmap Stepper */}
          <div className="mt-14 border-t border-slate-800 pt-10">
            <div className="mb-6 flex items-center justify-between">
              <h4 className="font-mono text-xs uppercase tracking-wider text-[#EA580C]">
                System Roadmap
              </h4>
              <span className="font-mono text-[11px] text-[#94A3B8]">
                v0.1.0 &bull; Architecture Progression
              </span>
            </div>

            <div className="relative grid gap-6 md:grid-cols-3">
              {/* Connecting Track on Desktop */}
              <div
                aria-hidden="true"
                className="hidden md:block absolute top-4 left-6 right-6 h-0.5 bg-slate-800"
              />

              {roadmapPhases.map((step) => (
                <div key={step.phase} className="relative flex flex-col gap-2.5">
                  <div className="flex items-center gap-3">
                    <span
                      className={`relative z-10 flex h-8 w-8 items-center justify-center rounded-full border font-mono text-xs font-bold ${
                        step.active
                          ? "border-[#EA580C] bg-[#EA580C] text-white shadow-[0_0_18px_rgba(234,88,12,0.7)]"
                          : "border-slate-700 bg-slate-900 text-slate-400"
                      }`}
                    >
                      {step.phase.replace("Phase ", "0")}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                        step.active
                          ? "border border-[#EA580C]/50 bg-[#EA580C]/15 text-orange-300"
                          : "border border-slate-700 bg-slate-800/70 text-slate-400"
                      }`}
                    >
                      {step.status}
                    </span>
                  </div>

                  <div
                    className={`rounded-lg border p-4 ${
                      step.active
                        ? "border-[#EA580C]/40 bg-slate-900/90"
                        : "border-slate-800 bg-slate-900/40"
                    }`}
                  >
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#94A3B8]">
                      {step.phase}
                    </p>
                    <p
                      className={`mt-1 text-sm font-semibold ${
                        step.active ? "text-[#F8FAFC]" : "text-slate-300"
                      }`}
                    >
                      {step.title}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Bottom CTA Banner */}
      <section className="border-t border-slate-800 bg-[#0F172A] py-20 text-[#F8FAFC]">
        <Container className="flex flex-col items-center gap-6 text-center">
          <p className="font-mono text-xs uppercase tracking-wider text-[#EA580C]">
            Advisory &amp; Engineering Inquiries
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight text-[#F8FAFC] sm:text-4xl">
            Interested in working together?
          </h2>
          <p className="max-w-xl text-sm text-[#94A3B8] leading-relaxed">
            I am currently open to senior engineering roles, architectural consultations, and
            FinTech product design opportunities. Let&apos;s discuss how we can modernize your
            payment systems or integrate AI solutions.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-lg bg-[#EA580C] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#C2410C]"
            >
              Contact Me
            </Link>
            <Link
              href="/resume"
              className="inline-flex items-center justify-center rounded-lg border border-slate-700 bg-slate-800/60 px-6 py-3 text-sm font-semibold text-[#F8FAFC] transition-all duration-200 hover:border-slate-500 hover:bg-slate-800"
            >
              View Skills Directory
            </Link>
          </div>
        </Container>
      </section>
    </div>
  );
}
