"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Globe,
  Code2,
  Bot,
  Layers,
  Menu,
  X,
  Check,
  ChevronDown,
  Loader2,
  AlertCircle,
  ShieldCheck,
  Compass,
  TrendingUp,
} from "lucide-react";

const navItems = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Process", href: "#process" },
  { label: "FAQ", href: "#faq" },
];

const services = [
  {
    icon: Globe,
    title: "Website Development",
    description:
      "Fast, modern websites crafted to communicate your brand clearly and convert visitors into customers.",
    tags: ["Design", "Development", "SEO"],
  },
  {
    icon: Code2,
    title: "Custom Software",
    description:
      "Tailored software engineered around your operations, workflows, and long-term business goals.",
    tags: ["Platforms", "APIs", "Systems"],
  },
  {
    icon: Layers,
    title: "Web Applications",
    description:
      "Scalable, intuitive web apps that turn ambitious product ideas into reliable digital experiences.",
    tags: ["SaaS", "Dashboards", "Portals"],
  },
  {
    icon: Bot,
    title: "AI & Automation",
    description:
      "Practical AI integrations and automated workflows that eliminate repetitive work and sharpen decision-making.",
    tags: ["AI Agents", "Workflows", "Integrations"],
  },
];

const principles = [
  {
    icon: Compass,
    title: "Clarity First",
    description: "Thoughtful architecture and clean interfaces with zero unnecessary complexity.",
  },
  {
    icon: Layers,
    title: "Custom Built",
    description: "Every website, app, and automation is tailored directly to your business.",
  },
  {
    icon: ShieldCheck,
    title: "Reliable Engineering",
    description: "Maintainable, modern codebases built for speed, security, and longevity.",
  },
  {
    icon: TrendingUp,
    title: "Ready to Scale",
    description: "Flexible foundations designed to grow alongside your team and customers.",
  },
];

const steps = [
  {
    number: "01",
    title: "Discover",
    description: "We align on your goals, audience, technical requirements, and scope.",
  },
  {
    number: "02",
    title: "Design",
    description: "We shape the structure, user experience, and system architecture.",
  },
  {
    number: "03",
    title: "Build",
    description: "We engineer, integrate, and test your website, software, or AI workflow.",
  },
  {
    number: "04",
    title: "Launch",
    description: "We deploy cleanly and ensure everything is ready for real-world growth.",
  },
];

const faqs = [
  {
    q: "What services does VantaLabs provide?",
    a: "We specialize in website development, custom software, scalable web applications, AI integrations, and business automation.",
  },
  {
    q: "How does the development process work?",
    a: "We start by understanding your goals, define a clear plan and design, engineer and test the solution, and launch it smoothly with you.",
  },
  {
    q: "How much does a project cost?",
    a: "Pricing depends on scope, features, and complexity. Share your project details in the form above and we will follow up with a clear estimate.",
  },
  {
    q: "How long does development take?",
    a: "Timelines vary by project size. Focused marketing websites move quickly, while custom software and web apps follow a realistic phased schedule.",
  },
  {
    q: "Can you improve an existing website or workflow?",
    a: "Yes. We routinely redesign existing sites, build new application features, and integrate AI automation into current business systems.",
  },
];

const initialForm = {
  name: "",
  email: "",
  company: "",
  service: "",
  budget: "",
  details: "",
};

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const update = (key: keyof typeof initialForm, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (error) setError(null);
  };

  const resetForm = () => {
    setForm(initialForm);
    setSubmitted(false);
    setError(null);
  };

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          data?.error || "Unable to submit your inquiry. Please try again."
        );
      }

      setSubmitted(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to submit your inquiry. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-white text-[#0F1020] selection:bg-[#5551F0]/15 selection:text-[#3E3BC4]">
      {/* NAVIGATION */}
      <header className="sticky top-0 z-50 border-b border-[#ECECF4] bg-white/90 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 h-[72px] grid grid-cols-2 md:grid-cols-3 items-center">
          <a href="#" className="flex items-center gap-2.5 shrink-0 justify-self-start">
            <Image
              src="/logo.png"
              alt="VantaLabs logo"
              width={399}
              height={178}
              priority
              className="h-6 sm:h-7 w-auto"
            />
            <span className="text-lg sm:text-[19px] font-semibold tracking-tight text-[#0F1020]">
              Vanta<span className="text-[#5551F0]">Labs</span>
            </span>
          </a>

          <nav
            aria-label="Primary"
            className="hidden md:flex items-center justify-center gap-8 text-sm text-[#575B75]"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hover:text-[#0F1020] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center justify-self-end">
            <a
              href="#contact"
              className="hidden md:inline-flex items-center gap-1.5 rounded-full bg-[#5551F0] hover:bg-[#4642DC] px-5 py-2.5 text-sm font-medium text-white transition-colors"
            >
              Start a Project
              <ArrowUpRight size={15} />
            </a>

            <button
              type="button"
              className="md:hidden p-2 -mr-2 text-[#0F1020] hover:text-[#5551F0] transition-colors"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav
            aria-label="Mobile"
            className="md:hidden border-t border-[#ECECF4] bg-white px-6 py-6 flex flex-col items-center gap-5 text-center"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm font-medium text-[#575B75] hover:text-[#0F1020] transition-colors"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-[#5551F0] hover:bg-[#4642DC] px-6 py-2.5 text-sm font-medium text-white transition-colors"
            >
              Start a Project
              <ArrowUpRight size={15} />
            </a>
          </nav>
        )}
      </header>

      {/* HERO */}
      <section className="py-24 sm:py-32 lg:py-40 bg-white">
        <div className="max-w-3xl mx-auto px-5 sm:px-6 text-center">
          <div className="inline-flex items-center justify-center rounded-full border border-[#E4E3FA] bg-[#F6F6FD] px-4 py-1.5 text-xs font-medium tracking-[0.12em] uppercase text-[#5551F0]">
            Web Development &amp; AI Agency
          </div>

          <h1 className="mt-8 text-4xl sm:text-6xl lg:text-[64px] font-semibold leading-[1.08] tracking-[-0.035em] text-[#0F1020]">
            Modern websites, software &amp;{" "}
            <span className="bg-gradient-to-r from-[#5551F0] via-[#7370F5] to-[#9896FA] bg-clip-text text-transparent">
              intelligent automation
            </span>
          </h1>

          <p className="mt-6 max-w-2xl mx-auto text-base sm:text-lg leading-7 sm:leading-8 text-[#575B75]">
            VantaLabs designs and engineers refined websites, custom software,
            scalable web applications, and AI workflows for ambitious businesses.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <a
              href="#contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#5551F0] hover:bg-[#4642DC] px-7 py-3.5 text-sm font-medium text-white transition-colors"
            >
              Start a Project
              <ArrowRight size={16} />
            </a>
            <a
              href="#services"
              className="w-full sm:w-auto inline-flex items-center justify-center rounded-full border border-[#DDDDE9] bg-white hover:border-[#B9B8EC] hover:text-[#5551F0] px-7 py-3.5 text-sm font-medium text-[#0F1020] transition-colors"
            >
              Explore Services
            </a>
          </div>

          <div className="mt-14 pt-8 border-t border-[#ECECF4] flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs sm:text-sm text-[#6B6F8A]">
            {["Websites", "Custom Software", "Web Apps", "AI Automation"].map(
              (item) => (
                <span key={item} className="inline-flex items-center gap-2">
                  <Check size={14} className="text-[#5551F0]" />
                  {item}
                </span>
              )
            )}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section
        id="services"
        className="py-24 sm:py-28 bg-[#FAFAFE] border-y border-[#ECECF4]"
      >
        <div className="max-w-5xl mx-auto px-5 sm:px-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5551F0]">
            Services
          </p>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.025em] leading-tight text-[#0F1020]">
            Focused capabilities for digital growth
          </h2>
          <p className="mt-4 max-w-xl mx-auto text-base leading-7 text-[#575B75]">
            Clear strategy, clean engineering, and practical AI built around what
            your business actually needs.
          </p>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((service) => (
              <div
                key={service.title}
                className="flex flex-col items-center text-center rounded-2xl border border-[#ECECF4] bg-white p-8 sm:p-10 hover:border-[#D3D2F6] transition-colors"
              >
                <div className="w-11 h-11 rounded-xl bg-[#F3F2FE] border border-[#E6E5FA] flex items-center justify-center">
                  <service.icon className="text-[#5551F0]" size={20} strokeWidth={1.8} />
                </div>

                <h3 className="mt-6 text-xl font-semibold tracking-tight text-[#0F1020]">
                  {service.title}
                </h3>

                <p className="mt-3 max-w-sm text-sm sm:text-[15px] leading-7 text-[#575B75]">
                  {service.description}
                </p>

                <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-[#F6F6FD] px-3 py-1 text-xs font-medium text-[#575B75]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href="#contact"
                  className="mt-7 inline-flex items-center gap-1.5 text-sm font-medium text-[#5551F0] hover:text-[#3E3BC4] transition-colors"
                >
                  Discuss a project
                  <ArrowRight size={15} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-24 sm:py-28 bg-white">
        <div className="max-w-5xl mx-auto px-5 sm:px-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5551F0]">
            About VantaLabs
          </p>
          <h2 className="mt-4 max-w-2xl mx-auto text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.025em] leading-tight text-[#0F1020]">
            Precision engineering with a minimal aesthetic
          </h2>
          <p className="mt-5 max-w-2xl mx-auto text-base leading-8 text-[#575B75]">
            We partner with founders and growing teams to build digital products
            that feel effortless to use, perform reliably at scale, and deliver
            measurable business value without the clutter.
          </p>

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {principles.map((item) => (
              <div
                key={item.title}
                className="flex flex-col items-center text-center rounded-2xl border border-[#ECECF4] bg-[#FAFAFE] p-7"
              >
                <item.icon className="text-[#5551F0]" size={22} strokeWidth={1.75} />
                <h3 className="mt-5 text-base font-semibold text-[#0F1020]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-6 text-[#575B75]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#5551F0] hover:bg-[#4642DC] px-7 py-3.5 text-sm font-medium text-white transition-colors"
            >
              Work With Us
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section
        id="process"
        className="py-24 sm:py-28 bg-[#FAFAFE] border-y border-[#ECECF4]"
      >
        <div className="max-w-5xl mx-auto px-5 sm:px-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5551F0]">
            Process
          </p>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.025em] leading-tight text-[#0F1020]">
            Simple from concept to launch
          </h2>
          <p className="mt-4 max-w-xl mx-auto text-base leading-7 text-[#575B75]">
            A straightforward four-step workflow designed to keep every project
            clear, collaborative, and on schedule.
          </p>

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step) => (
              <div
                key={step.number}
                className="flex flex-col items-center text-center border-t border-[#DCDBF5] pt-7"
              >
                <span className="text-xs font-semibold tracking-[0.2em] text-[#5551F0]">
                  {step.number}
                </span>
                <h3 className="mt-3 text-lg font-semibold text-[#0F1020]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-6 text-[#575B75] max-w-[220px]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-24 sm:py-28 bg-white">
        <div className="max-w-2xl mx-auto px-5 sm:px-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5551F0]">
            Contact
          </p>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.025em] leading-tight text-[#0F1020]">
            Start your next project
          </h2>
          <p className="mt-4 max-w-lg mx-auto text-base leading-7 text-[#575B75]">
            Tell us what you&apos;re building and we&apos;ll respond with clear
            next steps.
          </p>

          <div className="mt-12 rounded-2xl border border-[#ECECF4] bg-white p-6 sm:p-10 shadow-[0_1px_3px_rgba(15,16,32,0.03)]">
            {submitted ? (
              <div
                className="py-10 sm:py-12 text-center"
                role="status"
                aria-live="polite"
              >
                <div className="w-14 h-14 rounded-full bg-[#F3F2FE] border border-[#E4E3FA] flex items-center justify-center mx-auto">
                  <Check size={26} className="text-[#5551F0]" />
                </div>
                <h3 className="mt-6 text-2xl font-semibold text-[#0F1020]">
                  Inquiry received
                </h3>
                <p className="mt-3 max-w-sm mx-auto text-sm sm:text-base leading-7 text-[#575B75]">
                  Thank you for reaching out. We&apos;ll review your project
                  details and follow up shortly.
                </p>
                <button
                  type="button"
                  onClick={resetForm}
                  className="mt-8 inline-flex items-center justify-center rounded-full border border-[#DDDDE9] bg-white hover:border-[#B9B8EC] hover:text-[#5551F0] px-6 py-2.5 text-sm font-medium text-[#0F1020] transition-colors cursor-pointer"
                >
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="space-y-5"
                aria-busy={loading}
              >
                {error && (
                  <div
                    role="alert"
                    className="flex items-center justify-center gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 text-center"
                  >
                    <AlertCircle size={17} className="shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-left">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-[#2D3148] mb-2"
                    >
                      Full name *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      autoComplete="name"
                      required
                      disabled={loading}
                      maxLength={120}
                      value={form.name}
                      onChange={(e) => update("name", e.target.value)}
                      placeholder="Your name"
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-[#2D3148] mb-2"
                    >
                      Email address *
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      disabled={loading}
                      maxLength={254}
                      value={form.email}
                      onChange={(e) => update("email", e.target.value)}
                      placeholder="you@company.com"
                      className="form-input"
                    />
                  </div>
                </div>

                <div className="text-left">
                  <label
                    htmlFor="contact-company"
                    className="block text-sm font-medium text-[#2D3148] mb-2"
                  >
                    Company
                  </label>
                  <input
                    id="contact-company"
                    name="company"
                    autoComplete="organization"
                    disabled={loading}
                    maxLength={160}
                    value={form.company}
                    onChange={(e) => update("company", e.target.value)}
                    placeholder="Your company name"
                    className="form-input"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-left">
                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-sm font-medium text-[#2D3148] mb-2"
                    >
                      Service *
                    </label>
                    <div className="relative">
                      <select
                        id="contact-service"
                        name="service"
                        required
                        disabled={loading}
                        value={form.service}
                        onChange={(e) => update("service", e.target.value)}
                        className="form-input appearance-none pr-10"
                      >
                        <option value="">Select a service</option>
                        <option>Website Development</option>
                        <option>Custom Software</option>
                        <option>Web Application</option>
                        <option>AI &amp; Automation</option>
                        <option>Other</option>
                      </select>
                      <ChevronDown
                        size={16}
                        aria-hidden="true"
                        className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[#767A94]"
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="contact-budget"
                      className="block text-sm font-medium text-[#2D3148] mb-2"
                    >
                      Estimated budget
                    </label>
                    <div className="relative">
                      <select
                        id="contact-budget"
                        name="budget"
                        disabled={loading}
                        value={form.budget}
                        onChange={(e) => update("budget", e.target.value)}
                        className="form-input appearance-none pr-10"
                      >
                        <option value="">Select budget</option>
                        <option>Under $1,000</option>
                        <option>$1,000 – $3,000</option>
                        <option>$3,000 – $5,000</option>
                        <option>$5,000 – $10,000</option>
                        <option>$10,000+</option>
                        <option>Not sure yet</option>
                      </select>
                      <ChevronDown
                        size={16}
                        aria-hidden="true"
                        className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[#767A94]"
                      />
                    </div>
                  </div>
                </div>

                <div className="text-left">
                  <label
                    htmlFor="contact-details"
                    className="block text-sm font-medium text-[#2D3148] mb-2"
                  >
                    Project details *
                  </label>
                  <textarea
                    id="contact-details"
                    name="details"
                    required
                    disabled={loading}
                    rows={5}
                    maxLength={5000}
                    value={form.details}
                    onChange={(e) => update("details", e.target.value)}
                    placeholder="Share a brief overview of your project, goals, and timeline..."
                    className="form-input resize-y min-h-[120px]"
                  />
                </div>

                <div className="pt-2">
                  <button
                    disabled={loading}
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#5551F0] hover:bg-[#4642DC] disabled:opacity-60 disabled:cursor-not-allowed py-3.5 px-6 text-sm font-medium text-white transition-colors cursor-pointer"
                  >
                    {loading ? (
                      <>
                        <Loader2 size={17} className="animate-spin" />
                        Sending inquiry...
                      </>
                    ) : (
                      <>
                        Submit Inquiry
                        <ArrowRight size={16} />
                      </>
                    )}
                  </button>
                </div>

                <p className="text-center text-xs text-[#767A94]">
                  Your information is only used to respond to your inquiry.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section
        id="faq"
        className="py-24 sm:py-28 bg-[#FAFAFE] border-y border-[#ECECF4]"
      >
        <div className="max-w-2xl mx-auto px-5 sm:px-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5551F0]">
            FAQ
          </p>
          <h2 className="mt-4 text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#0F1020]">
            Common questions
          </h2>

          <div className="mt-12 space-y-3">
            {faqs.map((faq, i) => (
              <div
                key={faq.q}
                className="rounded-2xl border border-[#ECECF4] bg-white overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  aria-expanded={openFaq === i}
                  className="relative w-full flex items-center justify-center px-12 py-5 text-center cursor-pointer"
                >
                  <span className="text-sm sm:text-[15px] font-medium text-[#0F1020]">
                    {faq.q}
                  </span>
                  <ChevronDown
                    size={18}
                    aria-hidden="true"
                    className={`absolute right-5 text-[#5551F0] transition-transform duration-200 ${
                      openFaq === i ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openFaq === i && (
                  <div className="px-6 sm:px-10 pb-6 text-sm leading-7 text-[#575B75] text-center">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-24 sm:py-28 bg-white px-5 sm:px-6">
        <div className="max-w-3xl mx-auto rounded-3xl border border-[#E6E5FA] bg-[#F6F6FD] px-6 py-14 sm:px-12 sm:py-20 text-center">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#0F1020]">
            Ready to build something lasting?
          </h2>
          <p className="mt-4 max-w-md mx-auto text-base leading-7 text-[#575B75]">
            Partner with VantaLabs to launch your next website, application, or
            AI-powered system.
          </p>
          <a
            href="#contact"
            className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-[#5551F0] hover:bg-[#4642DC] px-7 py-3.5 text-sm font-medium text-white transition-colors"
          >
            Start a Project
            <ArrowUpRight size={16} />
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#ECECF4] bg-white py-12">
        <div className="max-w-5xl mx-auto px-5 sm:px-6 flex flex-col items-center gap-6 text-center">
          <a href="#" className="flex items-center gap-2.5">
            <Image
              src="/logo.png"
              alt="VantaLabs logo"
              width={399}
              height={178}
              className="h-6 w-auto"
            />
            <span className="text-base font-semibold tracking-tight text-[#0F1020]">
              Vanta<span className="text-[#5551F0]">Labs</span>
            </span>
          </a>

          <nav
            aria-label="Footer"
            className="flex flex-wrap items-center justify-center gap-x-7 gap-y-2 text-sm text-[#575B75]"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hover:text-[#0F1020] transition-colors"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              className="hover:text-[#0F1020] transition-colors"
            >
              Contact
            </a>
          </nav>

          <p className="text-xs text-[#767A94]">
            © 2026 VantaLabs. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
