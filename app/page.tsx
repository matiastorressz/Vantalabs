
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Globe,
  Code2,
  Bot,
  Layers,
  Zap,
  Menu,
  X,
  Check,
  ChevronDown,
  Sparkles,
  Cpu,
  Monitor,
  Workflow,
} from "lucide-react";

const services = [
  {
    icon: Globe,
    number: "01",
    title: "Website Development",
    description:
      "High-performance websites designed to elevate your brand, attract customers, and turn visitors into clients.",
    tags: ["Web Design", "Development", "SEO"],
  },
  {
    icon: Code2,
    number: "02",
    title: "Custom Software",
    description:
      "Powerful software solutions engineered around your business operations, challenges, and unique requirements.",
    tags: ["SaaS", "Platforms", "APIs"],
  },
  {
    icon: Bot,
    number: "03",
    title: "AI & Automation",
    description:
      "Intelligent AI integrations and automated workflows that help businesses operate smarter and more efficiently.",
    tags: ["AI Agents", "Automation", "Integrations"],
  },
  {
    icon: Layers,
    number: "04",
    title: "Web Applications",
    description:
      "Scalable, intuitive web applications that transform ambitious ideas into functional digital products.",
    tags: ["Dashboards", "Applications", "SaaS"],
  },
];

const faqs = [
  {
    q: "What services does VantaLabs provide?",
    a: "We specialize in website development, custom software, web applications, AI integrations, and business automation.",
  },
  {
    q: "How does the development process work?",
    a: "We begin by understanding your requirements, define the right solution, design and develop your project, and deliver the finished product.",
  },
  {
    q: "How much does a project cost?",
    a: "Pricing depends on the complexity, functionality, and scope of your project. Submit an inquiry to discuss your requirements.",
  },
  {
    q: "How long does development take?",
    a: "Timelines vary depending on the project. We establish a realistic timeline after reviewing your requirements.",
  },
  {
    q: "Can you work with an existing business?",
    a: "Absolutely. We can improve existing websites, develop new software, build applications, or integrate AI into your current workflows.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    service: "",
    budget: "",
    details: "",
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const update = (key: string, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        throw new Error("Submission failed");
      }

      setSubmitted(true);
    } catch {
      alert("Unable to submit your inquiry. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#080B12] text-white overflow-hidden selection:bg-blue-500 selection:text-white">

      {/* NAVIGATION */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/[0.07] bg-[#080B12]/85 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-[78px] flex items-center justify-between">

          <a href="#" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center">
              <Zap size={21} fill="white" />
            </div>
            <span className="text-xl font-bold tracking-tight">
              VANTA<span className="text-blue-500">LABS</span>
            </span>
          </a>

          <div className="hidden md:flex items-center gap-9 text-sm text-gray-400">
            <a href="#services" className="hover:text-white transition">Services</a>
            <a href="#about" className="hover:text-white transition">About</a>
            <a href="#process" className="hover:text-white transition">Process</a>
            <a href="#faq" className="hover:text-white transition">FAQ</a>
          </div>

          <a href="#contact" className="hidden md:flex items-center gap-2 bg-blue-600 hover:bg-blue-500 px-5 py-3 rounded-lg text-sm font-semibold transition">
            Start a Project <ArrowUpRight size={16} />
          </a>

          <button
            className="md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden bg-[#101725] border-t border-white/10 p-6 flex flex-col gap-5">
            {["Services", "About", "Process", "FAQ", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                className="text-gray-300"
              >
                {item}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* HERO */}
      <section className="relative min-h-[790px] flex items-center pt-28">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[750px] h-[500px] bg-blue-600/[0.13] blur-[140px] rounded-full" />
          <div className="absolute inset-0 opacity-[0.12]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.12) 1px, transparent 1px)",
              backgroundSize: "65px 65px",
              maskImage: "linear-gradient(to bottom, black, transparent 85%)",
            }}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 w-full grid lg:grid-cols-[1.15fr_.85fr] gap-16 items-center">

          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 border border-blue-500/30 bg-blue-500/[0.08] rounded-full px-4 py-2 text-xs text-blue-300 mb-8">
              <Sparkles size={14} />
              AI-POWERED DIGITAL AGENCY
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-[76px] font-bold leading-[1.06] tracking-[-3px]">
              We build the
              <span className="block text-blue-500">technology</span>
              that moves
              <span className="block">businesses forward.</span>
            </h1>

            <p className="mt-8 max-w-xl text-gray-400 text-lg leading-8">
              From high-performance websites to custom software and
              intelligent AI systems, we turn ambitious ideas into
              powerful digital solutions.
            </p>

            <div className="flex flex-wrap gap-4 mt-9">
              <a href="#contact" className="group flex items-center gap-3 bg-blue-600 hover:bg-blue-500 px-7 py-4 rounded-lg font-semibold transition">
                Start a Project
                <ArrowRight size={18} className="group-hover:translate-x-1 transition" />
              </a>
              <a href="#services" className="flex items-center gap-2 border border-white/15 hover:border-white/40 px-7 py-4 rounded-lg font-medium transition">
                Explore Services
              </a>
            </div>

            <div className="mt-12 flex flex-wrap gap-6 text-xs text-gray-500">
              <span className="flex items-center gap-2"><Check size={15} className="text-blue-500" /> Tailored Solutions</span>
              <span className="flex items-center gap-2"><Check size={15} className="text-blue-500" /> Modern Technology</span>
              <span className="flex items-center gap-2"><Check size={15} className="text-blue-500" /> Built for Growth</span>
            </div>
          </motion.div>

          {/* HERO VISUAL */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative hidden lg:block"
          >
            <div className="absolute inset-0 bg-blue-600/20 blur-[100px]" />

            <div className="relative rounded-2xl border border-white/10 bg-[#101725] p-5 shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-400" />
                  <span className="text-sm text-gray-300">VantaLabs Studio</span>
                </div>
                <span className="text-xs text-gray-500">DIGITAL SYSTEMS</span>
              </div>

              <div className="py-10">
                <span className="text-xs text-blue-400 tracking-[3px]">BUILD WITHOUT LIMITS</span>
                <h2 className="text-4xl font-bold mt-4 leading-tight">
                  Ideas into
                  <span className="text-blue-500"> reality.</span>
                </h2>
                <p className="text-gray-500 mt-3 text-sm">
                  Engineering the next generation of digital experiences.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {services.map((s) => (
                  <div key={s.number} className="rounded-xl bg-white/[0.035] border border-white/[0.07] p-4">
                    <s.icon className="text-blue-400 mb-5" size={22} />
                    <p className="text-sm font-semibold">{s.title}</p>
                    <p className="text-xs text-gray-500 mt-2">Digital solutions</p>
                  </div>
                ))}
              </div>

              <div className="mt-4 bg-blue-600/10 border border-blue-500/20 rounded-xl p-4 flex items-center justify-between">
                <div>
                  <p className="text-xs text-blue-300">YOUR NEXT PROJECT</p>
                  <p className="text-sm font-semibold mt-1">Starts here.</p>
                </div>
                <ArrowUpRight className="text-blue-400" />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-28 bg-[#0C111B] border-y border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <span className="text-blue-400 text-xs tracking-[3px] font-semibold">WHAT WE DO</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-5 max-w-2xl leading-tight">
              Everything you need to build your
              <span className="text-blue-500"> digital future.</span>
            </h2>
            <p className="text-gray-400 mt-5 max-w-xl leading-7">
              We combine design, development, and emerging technology
              to create solutions that help businesses move forward.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-5 mt-14">
            {services.map((service, i) => (
              <motion.div
                key={service.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group border border-white/[0.08] bg-[#111824] hover:border-blue-500/40 rounded-2xl p-8 transition duration-300"
              >
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 bg-blue-500/10 border border-blue-500/20 rounded-xl flex items-center justify-center">
                    <service.icon className="text-blue-400" size={23} />
                  </div>
                  <span className="text-gray-600 text-sm">{service.number}</span>
                </div>

                <h3 className="text-2xl font-bold mt-8">{service.title}</h3>
                <p className="text-gray-400 leading-7 mt-4 max-w-md">{service.description}</p>

                <div className="flex flex-wrap gap-2 mt-7">
                  {service.tags.map((tag) => (
                    <span key={tag} className="text-xs text-gray-400 border border-white/10 rounded-md px-3 py-2">
                      {tag}
                    </span>
                  ))}
                </div>

                <a href="#contact" className="inline-flex items-center gap-2 text-blue-400 text-sm font-semibold mt-9 group-hover:gap-4 transition-all">
                  Discuss your project <ArrowRight size={16} />
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-28">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-blue-400 text-xs tracking-[3px] font-semibold">WHY VANTALABS</span>
            <h2 className="text-4xl md:text-5xl font-bold leading-tight mt-5">
              Technology should create
              <span className="text-blue-500"> opportunities.</span>
            </h2>
            <p className="text-gray-400 leading-8 mt-7">
              We believe great technology should do more than look impressive.
              It should solve problems, improve experiences, and create
              real value for businesses.
            </p>
            <p className="text-gray-400 leading-8 mt-4">
              VantaLabs brings together modern development practices,
              thoughtful design, and intelligent technology to bring ideas to life.
            </p>
            <a href="#contact" className="inline-flex items-center gap-3 mt-9 bg-blue-600 hover:bg-blue-500 px-6 py-4 rounded-lg font-semibold transition">
              Work With Us <ArrowUpRight size={17} />
            </a>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: Zap, title: "Innovation", desc: "Modern tools and emerging technologies." },
              { icon: Layers, title: "Custom Built", desc: "Solutions designed around your needs." },
              { icon: Code2, title: "Quality", desc: "Clean, reliable development." },
              { icon: Globe, title: "Scalability", desc: "Built with future growth in mind." },
            ].map((item, i) => (
              <div key={item.title} className={`border border-white/10 bg-[#111824] rounded-2xl p-6 ${i % 2 ? "translate-y-8" : ""}`}>
                <item.icon className="text-blue-400" size={26} />
                <h3 className="font-bold text-lg mt-7">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-6 mt-3">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section id="process" className="py-28 bg-[#0C111B] border-y border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center">
            <span className="text-blue-400 text-xs tracking-[3px] font-semibold">HOW WE WORK</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-5">From concept to creation.</h2>
            <p className="text-gray-400 mt-5">A clear process designed to bring your vision to life.</p>
          </div>

          <div className="grid md:grid-cols-4 gap-5 mt-16">
            {[
              ["01", "Discover", "We learn about your business, goals, and requirements."],
              ["02", "Plan & Design", "We develop a strategy and design the right solution."],
              ["03", "Develop", "We build, test, and refine your digital product."],
              ["04", "Launch", "We deliver your project and help you move forward."],
            ].map(([number, title, desc]) => (
              <div key={number} className="border-t border-blue-500/40 pt-7">
                <span className="text-blue-500 font-bold text-3xl">{number}</span>
                <h3 className="font-bold text-xl mt-5">{title}</h3>
                <p className="text-gray-400 text-sm leading-7 mt-3">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-28 relative">
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-blue-600/10 blur-[130px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-6 grid lg:grid-cols-[.8fr_1.2fr] gap-16">
          <div>
            <span className="text-blue-400 text-xs tracking-[3px] font-semibold">START A PROJECT</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-5 leading-tight">
              Let's build something
              <span className="text-blue-500"> exceptional.</span>
            </h2>
            <p className="text-gray-400 leading-8 mt-6 max-w-md">
              Have an idea, a business that needs better technology,
              or a project ready to launch? Tell us about it.
            </p>

            <div className="mt-12 space-y-5">
              {[
                "Tell us about your vision",
                "Discuss the right solution",
                "Plan your next steps",
              ].map((text) => (
                <div key={text} className="flex items-center gap-3 text-gray-300 text-sm">
                  <div className="w-6 h-6 rounded-full bg-blue-500/15 flex items-center justify-center">
                    <Check size={14} className="text-blue-400" />
                  </div>
                  {text}
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#111824] border border-white/10 rounded-2xl p-7 md:p-10">
            {submitted ? (
              <div className="py-16 text-center">
                <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto">
                  <Check size={30} className="text-green-400" />
                </div>
                <h3 className="text-2xl font-bold mt-6">Inquiry submitted!</h3>
                <p className="text-gray-400 mt-3">Thank you for reaching out.</p>
              </div>
            ) : (
              <>
                <h3 className="text-2xl font-bold">Tell us about your project.</h3>
                <p className="text-gray-500 text-sm mt-2">Fill in the details below to get started.</p>

                <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="text-sm text-gray-300 block mb-2">Full name *</label>
                      <input required value={form.name} onChange={(e) => update("name", e.target.value)} placeholder="Your name" className="form-input" />
                    </div>
                    <div>
                      <label className="text-sm text-gray-300 block mb-2">Email address *</label>
                      <input required type="email" value={form.email} onChange={(e) => update("email", e.target.value)} placeholder="you@example.com" className="form-input" />
                    </div>
                  </div>

                  <div>
                    <label className="text-sm text-gray-300 block mb-2">Company / Business</label>
                    <input value={form.company} onChange={(e) => update("company", e.target.value)} placeholder="Your company name" className="form-input" />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="text-sm text-gray-300 block mb-2">Service required *</label>
                      <select required value={form.service} onChange={(e) => update("service", e.target.value)} className="form-input">
                        <option value="">Select a service</option>
                        <option>Website Development</option>
                        <option>Custom Software</option>
                        <option>AI & Automation</option>
                        <option>Web Application</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-sm text-gray-300 block mb-2">Estimated budget</label>
                      <select value={form.budget} onChange={(e) => update("budget", e.target.value)} className="form-input">
                        <option value="">Select budget</option>
                        <option>Under $1,000</option>
                        <option>$1,000 – $3,000</option>
                        <option>$3,000 – $5,000</option>
                        <option>$5,000 – $10,000</option>
                        <option>$10,000+</option>
                        <option>Not sure yet</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-sm text-gray-300 block mb-2">Project details *</label>
                    <textarea required rows={5} value={form.details} onChange={(e) => update("details", e.target.value)} placeholder="Tell us about your project, goals, and what you're looking to build..." className="form-input resize-none" />
                  </div>

                  <button disabled={loading} type="submit" className="w-full flex justify-center items-center gap-3 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 rounded-lg py-4 font-semibold transition">
                    {loading ? "Submitting..." : "Submit Project Inquiry"}
                    {!loading && <ArrowRight size={18} />}
                  </button>

                  <p className="text-center text-xs text-gray-600">
                    Your information will only be used to respond to your inquiry.
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-28 bg-[#0C111B] border-t border-white/[0.06]">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="text-blue-400 text-xs tracking-[3px] font-semibold">FAQ</span>
            <h2 className="text-4xl font-bold mt-5">Frequently asked questions.</h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={faq.q} className="border border-white/10 rounded-xl bg-[#111824] overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex justify-between items-center p-6 text-left"
                >
                  <span className="font-semibold pr-5">{faq.q}</span>
                  <ChevronDown className={`text-blue-400 shrink-0 transition-transform ${openFaq === i ? "rotate-180" : ""}`} size={20} />
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-6 text-sm text-gray-400 leading-7">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto rounded-3xl bg-gradient-to-br from-blue-700 to-blue-950 border border-blue-400/20 p-10 md:p-16 text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 50% 50%, white 1px, transparent 1px)", backgroundSize: "25px 25px" }} />

          <div className="relative">
            <Sparkles size={30} className="mx-auto text-blue-200" />
            <h2 className="text-4xl md:text-5xl font-bold mt-6">Your next big idea starts here.</h2>
            <p className="text-blue-100/75 mt-5 max-w-xl mx-auto leading-7">
              Let's turn your vision into a powerful digital product.
            </p>
            <a href="#contact" className="inline-flex items-center gap-3 bg-white text-blue-800 hover:bg-blue-50 px-8 py-4 rounded-lg font-bold mt-9 transition">
              Start Your Project <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/[0.08] py-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <a href="#" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
              <Zap size={17} fill="white" />
            </div>
            <span className="font-bold tracking-tight">
              VANTA<span className="text-blue-500">LABS</span>
            </span>
          </a>

          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} VantaLabs. All rights reserved.
          </p>

          <a href="#contact" className="text-sm text-gray-400 hover:text-white transition">
            Get in touch <ArrowUpRight className="inline" size={15} />
          </a>
        </div>
      </footer>

      {/* GLOBAL STYLES */}
      <style jsx global>{`
        html {
          scroll-behavior: smooth;
        }

        body {
          background: #080B12;
        }

        .form-input {
          width: 100%;
          background: #0B111C;
          border: 1px solid rgba(255,255,255,.10);
          border-radius: 8px;
          padding: 14px 15px;
          color: white;
          font-size: 14px;
          outline: none;
          transition: border-color .2s;
        }

        .form-input:focus {
          border-color: #3B82F6;
        }

        .form-input::placeholder {
          color: #647084;
        }

        .form-input option {
          background: #111824;
        }
      `}</style>
    </main>
  );
}
