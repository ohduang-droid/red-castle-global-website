"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import {
  Shield,
  Code,
  Zap,
  Database,
  Activity,
  Plug,
  CheckCircle2,
  ArrowRight,
  Menu,
  X,
  Moon,
  Sun,
  Mail,
  MapPin,
} from "lucide-react"

export default function RedCastleGlobal() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [darkMode, setDarkMode] = useState(false)
  const [privacyOpen, setPrivacyOpen] = useState(false)
  const [termsOpen, setTermsOpen] = useState(false)

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setMobileMenuOpen(false)
    }
  }

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
    document.documentElement.classList.toggle("dark")
  }

  const services = [
    {
      icon: Shield,
      title: "AI Strategy & Consulting",
      description:
        "Navigate AI adoption with confidence. We assess your use cases, build business cases, and design scalable AI strategies.",
      deliverables: ["Feasibility studies", "Technology assessments", "Implementation roadmaps"],
    },
    {
      icon: Code,
      title: "Product & Software Development",
      description: "Full-stack engineering for web and mobile applications. Modern, maintainable, and secure.",
      deliverables: ["Custom web apps", "API development", "UI/UX implementation"],
    },
    {
      icon: Zap,
      title: "LLM/Agent Systems",
      description: "Build production-ready AI systems: RAG pipelines, tool-calling agents, and multi-step workflows.",
      deliverables: ["RAG systems", "Agent orchestration", "Prompt optimization"],
    },
    {
      icon: Database,
      title: "Data Engineering & Knowledge Bases",
      description: "Design and build data pipelines, vector databases, and knowledge management systems.",
      deliverables: ["ETL pipelines", "Vector stores", "Document processing"],
    },
    {
      icon: Activity,
      title: "MLOps / Deployment & Monitoring",
      description: "Deploy AI systems reliably. Set up monitoring, evaluation frameworks, and cost controls.",
      deliverables: ["Model deployment", "Evaluation pipelines", "Cost dashboards"],
    },
    {
      icon: Plug,
      title: "Enterprise Integrations",
      description: "Connect AI systems to your existing infrastructure: CRM, ERP, databases, and third-party APIs.",
      deliverables: ["API integrations", "Workflow automation", "Legacy system connectors"],
    },
  ]

  const approach = [
    {
      number: "01",
      title: "Discover",
      description:
        "We start by understanding your requirements, constraints, and success metrics. What problem are we solving? What does good look like?",
    },
    {
      number: "02",
      title: "Design",
      description:
        "We design the technical architecture, data strategy, and evaluation framework. Every decision is documented and reviewed.",
    },
    {
      number: "03",
      title: "Build",
      description: "Rapid iterations with continuous QA and security checks. You see progress weekly, not monthly.",
    },
    {
      number: "04",
      title: "Operate",
      description:
        "We help you monitor performance, control costs, and continuously improve the system based on real usage.",
    },
  ]

  const industries = [
    {
      title: "Manufacturing & Supply Chain",
      description: "Optimize operations with predictive maintenance, demand forecasting, and intelligent logistics.",
    },
    {
      title: "Energy & Sustainability",
      description: "Drive efficiency and sustainability through data-driven insights and automated workflows.",
    },
    {
      title: "Financial Services",
      description: "Build secure, compliant AI systems for risk analysis, fraud detection, and customer service.",
    },
    {
      title: "Media & Knowledge Work",
      description: "Automate content workflows, enhance search and discovery, and accelerate knowledge management.",
    },
    {
      title: "Public Sector",
      description: "Support government and public sector initiatives with transparent, ethical AI solutions.",
    },
  ]

  const caseStudies = [
    {
      title: "Internal Knowledge Assistant",
      problem:
        "A mid-sized professional services firm struggled with finding information across thousands of internal documents, leading to duplicated work and slow decision-making.",
      solution:
        "We built a RAG-powered knowledge assistant that indexes company documents, wikis, and project files. Natural language search with citation tracking.",
      outcome:
        "Reduced time spent searching for information. Improved onboarding for new hires with instant access to institutional knowledge.",
    },
    {
      title: "Meeting Notes to CRM Automation",
      problem:
        "Sales team spent hours manually updating CRM records after customer calls, creating a lag in pipeline visibility.",
      solution:
        "Deployed an agent workflow that transcribes meetings, extracts key information (action items, next steps, sentiment), and automatically updates CRM fields.",
      outcome:
        "Faster CRM updates. Sales leadership gained real-time pipeline visibility with less manual effort from the team.",
    },
    {
      title: "Multilingual Content Operations",
      problem:
        "A content platform needed to localize articles into multiple languages quickly, while maintaining quality and brand voice.",
      solution:
        "Built an automated translation and review pipeline using LLMs, with human-in-the-loop quality checks and terminology management.",
      outcome:
        "Improved turnaround time for localized content. Maintained quality standards with reduced manual translation costs.",
    },
  ]

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="min-h-screen bg-background text-foreground">
        {/* Navigation */}
        <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-red-600 flex items-center justify-center">
                  <Shield className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-semibold">RedCastle Global</span>
              </div>

              {/* Desktop Navigation */}
              <div className="hidden md:flex items-center gap-8">
                <button
                  onClick={() => scrollToSection("services")}
                  className="text-sm hover:text-red-600 transition-colors"
                >
                  Services
                </button>
                <button
                  onClick={() => scrollToSection("approach")}
                  className="text-sm hover:text-red-600 transition-colors"
                >
                  Approach
                </button>
                <button
                  onClick={() => scrollToSection("industries")}
                  className="text-sm hover:text-red-600 transition-colors"
                >
                  Industries
                </button>
                <button
                  onClick={() => scrollToSection("work")}
                  className="text-sm hover:text-red-600 transition-colors"
                >
                  Work
                </button>
                <button
                  onClick={() => scrollToSection("about")}
                  className="text-sm hover:text-red-600 transition-colors"
                >
                  About
                </button>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="text-sm hover:text-red-600 transition-colors"
                >
                  Contact
                </button>
                <button onClick={toggleDarkMode} className="p-2 hover:bg-accent rounded-md transition-colors">
                  {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                </button>
                <Button onClick={() => scrollToSection("contact")} className="bg-red-600 hover:bg-red-700 text-white">
                  Book a Call
                </Button>
              </div>

              {/* Mobile Menu Button */}
              <div className="md:hidden flex items-center gap-2">
                <button onClick={toggleDarkMode} className="p-2 hover:bg-accent rounded-md transition-colors">
                  {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                </button>
                <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2">
                  {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
              </div>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
              <div className="md:hidden pb-4 border-t border-border mt-2">
                <div className="flex flex-col gap-4 pt-4">
                  <button
                    onClick={() => scrollToSection("services")}
                    className="text-left text-sm hover:text-red-600 transition-colors"
                  >
                    Services
                  </button>
                  <button
                    onClick={() => scrollToSection("approach")}
                    className="text-left text-sm hover:text-red-600 transition-colors"
                  >
                    Approach
                  </button>
                  <button
                    onClick={() => scrollToSection("industries")}
                    className="text-left text-sm hover:text-red-600 transition-colors"
                  >
                    Industries
                  </button>
                  <button
                    onClick={() => scrollToSection("work")}
                    className="text-left text-sm hover:text-red-600 transition-colors"
                  >
                    Work
                  </button>
                  <button
                    onClick={() => scrollToSection("about")}
                    className="text-left text-sm hover:text-red-600 transition-colors"
                  >
                    About
                  </button>
                  <button
                    onClick={() => scrollToSection("contact")}
                    className="text-left text-sm hover:text-red-600 transition-colors"
                  >
                    Contact
                  </button>
                  <Button
                    onClick={() => scrollToSection("contact")}
                    className="bg-red-600 hover:bg-red-700 text-white w-full"
                  >
                    Book a Call
                  </Button>
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* Hero Section */}
        <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 text-balance">
                Build AI products that ship — not demos.
              </h1>
              <p className="text-xl sm:text-2xl text-muted-foreground mb-12 text-pretty">
                RedCastle Global is a Singapore-based AI consulting and engineering partner. We design, build, and
                deploy AI software, LLM systems, and agent workflows for modern teams.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
                <Button
                  onClick={() => scrollToSection("contact")}
                  size="lg"
                  className="bg-red-600 hover:bg-red-700 text-white text-lg px-8"
                >
                  Schedule a Consultation
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Button
                  onClick={() => scrollToSection("services")}
                  size="lg"
                  variant="outline"
                  className="text-lg px-8"
                >
                  See Our Services
                </Button>
              </div>

              {/* Trust Row */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
                <div className="flex flex-col items-center gap-2 p-4">
                  <CheckCircle2 className="w-6 h-6 text-red-600" />
                  <p className="text-sm font-medium">Singapore-based delivery</p>
                </div>
                <div className="flex flex-col items-center gap-2 p-4">
                  <CheckCircle2 className="w-6 h-6 text-red-600" />
                  <p className="text-sm font-medium">Security-first engineering</p>
                </div>
                <div className="flex flex-col items-center gap-2 p-4">
                  <CheckCircle2 className="w-6 h-6 text-red-600" />
                  <p className="text-sm font-medium">From prototype to production</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl sm:text-5xl font-bold mb-4">Services</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                End-to-end AI and software engineering. From strategy to deployment.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((service, index) => {
                const Icon = service.icon
                return (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="w-12 h-12 bg-red-600/10 rounded-lg flex items-center justify-center mb-4">
                        <Icon className="w-6 h-6 text-red-600" />
                      </div>
                      <CardTitle className="text-xl">{service.title}</CardTitle>
                      <CardDescription className="text-base">{service.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <p className="text-sm font-medium text-muted-foreground">Typical deliverables:</p>
                        <ul className="space-y-1">
                          {service.deliverables.map((item, idx) => (
                            <li key={idx} className="text-sm flex items-start gap-2">
                              <span className="text-red-600 mt-1">•</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        </section>

        {/* Approach Section */}
        <section id="approach" className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl sm:text-5xl font-bold mb-4">Our Approach</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                A proven framework for delivering AI systems that work in production.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
              {approach.map((step, index) => (
                <div key={index} className="relative">
                  <div className="text-6xl font-bold text-red-600/20 mb-4">{step.number}</div>
                  <h3 className="text-2xl font-semibold mb-3">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </div>
              ))}
            </div>

            <Card className="bg-red-600/5 border-red-600/20">
              <CardHeader>
                <CardTitle>Cost & Reliability</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  We build systems with observability from day one. Track latency, evaluation metrics, token costs, and
                  system health in real-time.
                </p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center p-3 bg-background rounded-md">
                    <p className="text-sm text-muted-foreground">Latency</p>
                    <p className="font-semibold">Monitored</p>
                  </div>
                  <div className="text-center p-3 bg-background rounded-md">
                    <p className="text-sm text-muted-foreground">Eval Metrics</p>
                    <p className="font-semibold">Tracked</p>
                  </div>
                  <div className="text-center p-3 bg-background rounded-md">
                    <p className="text-sm text-muted-foreground">Cost Control</p>
                    <p className="font-semibold">Built-in</p>
                  </div>
                  <div className="text-center p-3 bg-background rounded-md">
                    <p className="text-sm text-muted-foreground">Observability</p>
                    <p className="font-semibold">Day One</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Industries Section */}
        <section id="industries" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl sm:text-5xl font-bold mb-4">Industries We Serve</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Deep expertise across sectors. Tailored solutions for your industry.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {industries.map((industry, index) => (
                <Card key={index} className="hover:border-red-600/50 transition-colors">
                  <CardHeader>
                    <CardTitle className="text-xl">{industry.title}</CardTitle>
                    <CardDescription className="text-base">{industry.description}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Work / Case Studies Section */}
        <section id="work" className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl sm:text-5xl font-bold mb-4">Selected Work</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Real problems. Practical solutions. Measurable outcomes.
              </p>
            </div>

            <div className="space-y-8">
              {caseStudies.map((study, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle className="text-2xl">{study.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-red-600 mb-2">Problem</h4>
                      <p className="text-muted-foreground">{study.problem}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-red-600 mb-2">Solution</h4>
                      <p className="text-muted-foreground">{study.solution}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-red-600 mb-2">Outcome</h4>
                      <p className="text-muted-foreground">{study.outcome}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">About Us</h2>
            <div className="space-y-4 text-lg text-muted-foreground">
              <p>
                We're a small senior team with experience across AI, full-stack engineering, and production deployment.
              </p>
              <p>
                <strong className="text-foreground">Registered in Singapore.</strong> Global delivery. We work with
                teams across time zones, with a focus on pragmatism, security, and measurable outcomes.
              </p>
              <p>
                Our approach is simple: understand the problem, design the right solution, build it iteratively, and
                operate it reliably. No hype. No demos that don't ship. Just production-ready systems.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl sm:text-5xl font-bold mb-4">Get in Touch</h2>
              <p className="text-xl text-muted-foreground">
                Ready to start a project? Let's talk about your requirements.
              </p>
            </div>

            <div className="max-w-md mx-auto">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Mail className="w-5 h-5" />
                    Email
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <a href="mailto:info@redcastleglobal.co" className="text-red-600 hover:underline text-lg">
                    info@redcastleglobal.co
                  </a>
                </CardContent>
              </Card>

              <Card className="mt-6">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="w-5 h-5" />
                    Location
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p>Singapore</p>
                  <p className="text-sm text-muted-foreground mt-2">
                    We work with clients globally across all time zones.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-border py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-red-600 flex items-center justify-center">
                  <Shield className="w-5 h-5 text-white" />
                </div>
                <span className="text-lg font-semibold">RedCastle Global</span>
              </div>

              <div className="text-center md:text-left">
                <p className="text-sm text-muted-foreground mb-2">
                  RedCastle Global is an AI consulting and software engineering firm.
                </p>
                <p className="text-sm text-muted-foreground">
                  © {new Date().getFullYear()} RedCastle Global. All rights reserved.
                </p>
              </div>

              <div className="flex gap-6">
                <button onClick={() => setPrivacyOpen(true)} className="text-sm hover:text-red-600 transition-colors">
                  Privacy Policy
                </button>
                <button onClick={() => setTermsOpen(true)} className="text-sm hover:text-red-600 transition-colors">
                  Terms
                </button>
              </div>
            </div>
          </div>
        </footer>

        {/* Privacy Policy Modal */}
        <Dialog open={privacyOpen} onOpenChange={setPrivacyOpen}>
          <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Privacy Policy</DialogTitle>
              <DialogDescription>Last updated: {new Date().toLocaleDateString()}</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 text-sm">
              <p>
                RedCastle Global ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy
                explains how we collect, use, and safeguard your information.
              </p>
              <h3 className="font-semibold text-base">Information We Collect</h3>
              <p>
                We may collect personal information such as your name, email address, company name, and project details
                when you contact us through our website.
              </p>
              <h3 className="font-semibold text-base">How We Use Your Information</h3>
              <p>
                We use the information we collect to respond to your inquiries, provide our services, and communicate
                with you about projects and updates.
              </p>
              <h3 className="font-semibold text-base">Data Security</h3>
              <p>
                We implement appropriate technical and organizational measures to protect your personal information
                against unauthorized access, alteration, or destruction.
              </p>
              <h3 className="font-semibold text-base">Your Rights</h3>
              <p>
                You have the right to access, correct, or delete your personal information. Please contact us at{" "}
                <a href="mailto:info@redcastleglobal.co" className="text-red-600 hover:underline">
                  info@redcastleglobal.co
                </a>{" "}
                to exercise these rights.
              </p>
              <h3 className="font-semibold text-base">Contact Us</h3>
              <p>
                If you have any questions about this Privacy Policy, please contact us at{" "}
                <a href="mailto:info@redcastleglobal.co" className="text-red-600 hover:underline">
                  info@redcastleglobal.co
                </a>
              </p>
            </div>
          </DialogContent>
        </Dialog>

        {/* Terms Modal */}
        <Dialog open={termsOpen} onOpenChange={setTermsOpen}>
          <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Terms of Service</DialogTitle>
              <DialogDescription>Last updated: {new Date().toLocaleDateString()}</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 text-sm">
              <p>
                By accessing and using the RedCastle Global website, you agree to be bound by these Terms of Service.
              </p>
              <h3 className="font-semibold text-base">Services</h3>
              <p>
                RedCastle Global provides AI consulting and software engineering services. Specific terms for projects
                are defined in separate service agreements.
              </p>
              <h3 className="font-semibold text-base">Intellectual Property</h3>
              <p>
                All content on this website, including text, graphics, logos, and software, is the property of RedCastle
                Global and protected by copyright laws.
              </p>
              <h3 className="font-semibold text-base">Limitation of Liability</h3>
              <p>
                RedCastle Global shall not be liable for any indirect, incidental, special, or consequential damages
                arising from the use of our services or website.
              </p>
              <h3 className="font-semibold text-base">Governing Law</h3>
              <p>
                These terms are governed by the laws of Singapore. Any disputes shall be resolved in Singapore courts.
              </p>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
