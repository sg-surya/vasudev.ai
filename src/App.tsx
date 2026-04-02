import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  ChevronRight, 
  Menu, 
  X, 
  Globe, 
  Cpu, 
  Users, 
  Layers, 
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Linkedin,
  Twitter,
  Github
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---
type Page = 'home' | 'about' | 'services' | 'work' | 'products' | 'team' | 'careers' | 'contact';

// --- Components ---

const Navbar = ({ activePage, setPage }: { activePage: Page, setPage: (p: Page) => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  const navItems: { label: string, id: Page }[] = [
    { label: 'About', id: 'about' },
    { label: 'Services', id: 'services' },
    { label: 'Work', id: 'work' },
    { label: 'Products', id: 'products' },
    { label: 'Team', id: 'team' },
    { label: 'Careers', id: 'careers' },
    { label: 'Contact', id: 'contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-brand-border">
      <div className="container-wide h-20 flex items-center justify-between">
        <div 
          className="flex items-center gap-2 cursor-pointer group" 
          onClick={() => { setPage('home'); setIsOpen(false); }}
        >
          <div className="w-8 h-8 bg-brand-ink flex items-center justify-center text-white font-bold text-lg">V</div>
          <span className="font-semibold text-xl tracking-tighter uppercase">Vasudev AI</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setPage(item.id)}
              className={`text-sm font-medium transition-colors hover:text-brand-ink ${
                activePage === item.id ? 'text-brand-ink' : 'text-brand-muted'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button 
            onClick={() => setPage('contact')}
            className="bg-brand-ink text-white px-5 py-2 text-sm font-medium hover:bg-neutral-800 transition-all"
          >
            Get in Touch
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-20 left-0 w-full bg-white border-b border-brand-border md:hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => { setPage(item.id); setIsOpen(false); }}
                  className="text-left text-lg font-medium py-2 border-b border-brand-border last:border-0"
                >
                  {item.label}
                </button>
              ))}
              <button 
                onClick={() => { setPage('contact'); setIsOpen(false); }}
                className="bg-brand-ink text-white w-full py-4 font-medium mt-4"
              >
                Get in Touch
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = ({ setPage }: { setPage: (p: Page) => void }) => {
  return (
    <footer className="bg-brand-ink text-white pt-24 pb-12">
      <div className="container-wide">
        <div className="grid-layout mb-20">
          <div className="md:col-span-4 flex flex-col gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-white flex items-center justify-center text-brand-ink font-bold text-lg">V</div>
              <span className="font-semibold text-xl tracking-tighter uppercase">Vasudev AI</span>
            </div>
            <p className="text-neutral-400 text-sm leading-relaxed max-w-xs">
              Designing and building the digital infrastructure of tomorrow. From AI systems to custom software solutions.
            </p>
            <div className="flex gap-4">
              <Twitter size={18} className="text-neutral-400 hover:text-white cursor-pointer" />
              <a href="https://www.linkedin.com/company/vasudev-ai/" target="_blank" rel="noopener noreferrer">
                <Linkedin size={18} className="text-neutral-400 hover:text-white cursor-pointer" />
              </a>
              <a href="https://github.com/Vasudev-ai" target="_blank" rel="noopener noreferrer">
                <Github size={18} className="text-neutral-400 hover:text-white cursor-pointer" />
              </a>
            </div>
          </div>
          
          <div className="md:col-span-2 flex flex-col gap-4">
            <h4 className="text-xs font-mono uppercase tracking-widest text-neutral-500">Company</h4>
            <button onClick={() => setPage('about')} className="text-sm text-neutral-400 hover:text-white text-left">About</button>
            <button onClick={() => setPage('team')} className="text-sm text-neutral-400 hover:text-white text-left">Team</button>
            <button onClick={() => setPage('careers')} className="text-sm text-neutral-400 hover:text-white text-left">Careers</button>
            <button onClick={() => setPage('contact')} className="text-sm text-neutral-400 hover:text-white text-left">Contact</button>
          </div>

          <div className="md:col-span-2 flex flex-col gap-4">
            <h4 className="text-xs font-mono uppercase tracking-widest text-neutral-500">Divisions</h4>
            <button onClick={() => setPage('services')} className="text-sm text-neutral-400 hover:text-white text-left">Services</button>
            <button onClick={() => setPage('products')} className="text-sm text-neutral-400 hover:text-white text-left">Products</button>
            <button className="text-sm text-neutral-400 hover:text-white text-left">Community</button>
            <button className="text-sm text-neutral-400 hover:text-white text-left">Labs</button>
          </div>

          <div className="md:col-span-4 flex flex-col gap-6">
            <h4 className="text-xs font-mono uppercase tracking-widest text-neutral-500">Newsletter</h4>
            <p className="text-sm text-neutral-400">Stay updated with our latest research and product launches.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-neutral-900 border border-neutral-800 px-4 py-2 text-sm w-full focus:outline-none focus:border-neutral-600"
              />
              <button className="bg-white text-brand-ink px-4 py-2 text-sm font-medium hover:bg-neutral-200 transition-colors">
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-neutral-800 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-neutral-500">© 2026 Vasudev AI. All rights reserved.</p>
          <div className="flex gap-8">
            <button className="text-xs text-neutral-500 hover:text-white">Privacy Policy</button>
            <button className="text-xs text-neutral-500 hover:text-white">Terms of Service</button>
            <button className="text-xs text-neutral-500 hover:text-white">Cookie Policy</button>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Page Components ---

const TrustPill: React.FC<{ name: string, role: string, image?: React.ReactNode, initials?: string }> = ({ name, role, image, initials }) => (
  <div className="flex items-center gap-4 bg-white/40 backdrop-blur-md border border-white/60 rounded-full pr-8 pl-1.5 py-1.5 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:bg-white/60 transition-colors cursor-default shrink-0">
    <div className="w-12 h-12 rounded-full bg-neutral-200 flex items-center justify-center overflow-hidden shrink-0 text-neutral-600 font-medium text-lg">
      {image ? image : initials}
    </div>
    <div className="flex flex-col justify-center">
      <span className="font-medium text-neutral-900 leading-tight text-[15px]">{name}</span>
      <span className="text-[13px] text-neutral-500 mt-0.5">{role}</span>
    </div>
  </div>
);

const trustedCompanies = [
  {
    name: 'Hattika',
    role: 'Fashion | Marketplace',
    image: (
      <img src="https://picsum.photos/seed/hattika/100/100" alt="Hattika Logo" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
    )
  },
  { name: 'Nextute', role: 'Tech Solutions', initials: 'NX' },
  { name: 'Elithyouth', role: 'Lifestyle Brand', initials: 'EY' },
  { name: 'Staranish Bakery', role: 'Food & Beverage', initials: 'SB' },
  { 
    name: 'GEE BHARAT', 
    role: 'Electrical & Electronic', 
    image: (
      <img src="https://picsum.photos/seed/gee/100/100" alt="GEE BHARAT Logo" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
    )
  },
  { 
    name: 'Utsavy', 
    role: 'Events & Celebrations', 
    image: (
      <img src="https://picsum.photos/seed/utsavy/100/100" alt="Utsavy Logo" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
    )
  },
  { name: 'Bhavna Institute', role: 'Education', initials: 'BI' },
];

const HomePage = ({ setPage }: { setPage: (p: Page) => void }) => {
  // Duplicate arrays to create a seamless infinite marquee effect
  const marqueeRow1 = [...trustedCompanies, ...trustedCompanies, ...trustedCompanies];
  const marqueeRow2 = [...trustedCompanies].reverse();
  const fullMarqueeRow2 = [...marqueeRow2, ...marqueeRow2, ...marqueeRow2];

  return (
    <div>
      {/* Hero Section */}
      <section className="py-24 md:py-40 border-b border-brand-border">
        <div className="container-wide">
          <div className="max-w-4xl">
            <span className="text-meta mb-6 block">Digital Infrastructure & AI</span>
            <h1 className="text-5xl md:text-8xl font-medium leading-[0.9] mb-8">
              We build the systems that power the future of intelligence.
            </h1>
            <p className="text-xl md:text-2xl text-brand-muted max-w-2xl mb-12 leading-relaxed">
              Vasudev AI is a multi-disciplinary technology firm designing AI agents, custom software platforms, and digital automation for the enterprise.
            </p>
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => setPage('services')}
                className="bg-brand-ink text-white px-8 py-4 text-lg font-medium hover:bg-neutral-800 transition-all flex items-center gap-2 group"
              >
                Our Services <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={() => setPage('contact')}
                className="border border-brand-border px-8 py-4 text-lg font-medium hover:bg-neutral-50 transition-all"
              >
                Contact Sales
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-20 border-b border-brand-border bg-[#EBEBEB] overflow-hidden">
        <div className="container-wide mb-12">
          <p className="text-meta text-center">Worked with growing businesses and institutions</p>
        </div>
        
        <div className="flex flex-col gap-5 relative w-full max-w-[100vw]">
          {/* Gradient Masks for smooth fade on edges */}
          <div className="absolute inset-y-0 left-0 w-40 bg-gradient-to-r from-[#EBEBEB] to-transparent z-10 pointer-events-none"></div>
          <div className="absolute inset-y-0 right-0 w-40 bg-gradient-to-l from-[#EBEBEB] to-transparent z-10 pointer-events-none"></div>
          
          {/* Row 1 */}
          <div className="flex w-max animate-marquee gap-5 hover:[animation-play-state:paused]">
            {marqueeRow1.map((company, i) => (
              <TrustPill key={`row1-${i}`} name={company.name} role={company.role} image={company.image} initials={company.initials} />
            ))}
          </div>
          
          {/* Row 2 */}
          <div className="flex w-max animate-marquee-reverse gap-5 hover:[animation-play-state:paused] ml-[-100px]">
            {fullMarqueeRow2.map((company, i) => (
              <TrustPill key={`row2-${i}`} name={company.name} role={company.role} image={company.image} initials={company.initials} />
            ))}
          </div>
        </div>

        <div className="container-wide mt-16">
          <p className="text-center text-xs text-brand-muted">Providing practical AI & IT solutions for local businesses and educational institutions.</p>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-24 border-b border-brand-border">
        <div className="container-wide grid-layout">
          <div className="md:col-span-4">
            <span className="text-meta">Company Overview</span>
          </div>
          <div className="md:col-span-8">
            <h2 className="text-3xl md:text-5xl font-medium leading-tight mb-8">
              A parent company for the AI era. We operate at the intersection of research, product engineering, and community growth.
            </h2>
            <button 
              onClick={() => setPage('about')}
              className="text-brand-ink font-medium flex items-center gap-2 hover:underline underline-offset-4"
            >
              Learn more about our vision <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* Core Divisions */}
      <section className="py-24 border-b border-brand-border">
        <div className="container-wide">
          <div className="mb-16">
            <span className="text-meta mb-4 block">Our Ecosystem</span>
            <h2 className="text-4xl font-medium">Core Divisions</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 border-l border-t border-brand-border">
            {[
              { title: 'Community', icon: <Users size={24} />, desc: 'A global ecosystem for builders, developers, and AI enthusiasts to learn and collaborate.' },
              { title: 'Products', icon: <Layers size={24} />, desc: 'Proprietary SaaS platforms like Learnivo AI, designed to solve specific industry challenges.' },
              { title: 'Services', icon: <Globe size={24} />, desc: 'End-to-end web development, AI automation, and custom digital infrastructure for businesses.' },
              { title: 'Labs', icon: <Cpu size={24} />, desc: 'Our research arm focused on experimental AI agents, neural systems, and future tech.' },
            ].map((div, i) => (
              <div key={i} className="p-8 border-r border-b border-brand-border hover:bg-neutral-50 transition-colors group cursor-pointer">
                <div className="mb-12 text-brand-muted group-hover:text-brand-ink transition-colors">{div.icon}</div>
                <h3 className="text-xl font-medium mb-4">{div.title}</h3>
                <p className="text-brand-muted text-sm leading-relaxed mb-8">{div.desc}</p>
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                  Explore <ChevronRight size={14} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Snapshot */}
      <section className="py-24 border-b border-brand-border bg-neutral-50">
        <div className="container-wide grid-layout">
          <div className="md:col-span-5">
            <span className="text-meta mb-4 block">Capabilities</span>
            <h2 className="text-4xl font-medium mb-8">Specialized solutions for a digital-first world.</h2>
            <p className="text-brand-muted mb-8 leading-relaxed">
              We don't just build software; we build intelligence. Our teams specialize in high-performance web systems and autonomous AI agents.
            </p>
            <button 
              onClick={() => setPage('services')}
              className="bg-brand-ink text-white px-6 py-3 text-sm font-medium hover:bg-neutral-800 transition-all"
            >
              View All Services
            </button>
          </div>
          <div className="md:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { title: 'AI Automation', items: ['Autonomous Agents', 'Workflow Optimization', 'LLM Integration'] },
              { title: 'Web Engineering', items: ['Enterprise Platforms', 'Scalable Architecture', 'Cloud Infrastructure'] },
              { title: 'Digital Strategy', items: ['AI Readiness Audit', 'Technical Consulting', 'Product Roadmap'] },
              { title: 'Custom Solutions', items: ['Bespoke SaaS', 'Internal Tooling', 'Data Systems'] },
            ].map((item, i) => (
              <div key={i} className="p-8 bg-white border border-brand-border">
                <h4 className="font-medium mb-4">{item.title}</h4>
                <ul className="space-y-2">
                  {item.items.map((li, j) => (
                    <li key={j} className="text-sm text-brand-muted flex items-center gap-2">
                      <div className="w-1 h-1 bg-brand-border rounded-full"></div> {li}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Product */}
      <section className="py-24 border-b border-brand-border">
        <div className="container-wide">
          <div className="bg-brand-ink text-white p-12 md:p-24 relative overflow-hidden">
            <div className="relative z-10 max-w-2xl">
              <span className="text-meta text-neutral-500 mb-6 block">Featured Product</span>
              <h2 className="text-4xl md:text-6xl font-medium mb-8">Learnivo AI</h2>
              <p className="text-xl text-neutral-400 mb-12 leading-relaxed">
                The next-generation learning platform powered by adaptive AI. Personalized education at scale for enterprises and institutions.
              </p>
              <button className="bg-white text-brand-ink px-8 py-4 font-medium hover:bg-neutral-200 transition-all flex items-center gap-2">
                Visit learnivo.ai <ExternalLink size={18} />
              </button>
            </div>
            <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none hidden md:block">
              <div className="w-full h-full border-l border-white/20 grid grid-cols-8 grid-rows-8">
                {Array.from({ length: 64 }).map((_, i) => (
                  <div key={i} className="border-r border-b border-white/10"></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32">
        <div className="container-wide text-center">
          <h2 className="text-4xl md:text-7xl font-medium mb-12 max-w-4xl mx-auto leading-tight">
            Ready to build the future of your enterprise?
          </h2>
          <div className="flex justify-center gap-4">
            <button 
              onClick={() => setPage('contact')}
              className="bg-brand-ink text-white px-10 py-5 text-xl font-medium hover:bg-neutral-800 transition-all"
            >
              Start a Project
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

const AboutPage = () => {
  return (
    <div>
      <section className="py-24 border-b border-brand-border">
        <div className="container-wide">
          <span className="text-meta mb-6 block">About Us</span>
          <h1 className="text-5xl md:text-7xl font-medium max-w-4xl leading-tight mb-12">
            We are a multi-disciplinary technology firm building the next generation of digital infrastructure.
          </h1>
          <div className="grid-layout">
            <div className="md:col-span-8 text-xl text-brand-muted leading-relaxed space-y-8">
              <p>
                Founded on the principles of precision, innovation, and scalability, Vasudev AI operates as a central hub for technological advancement. We don't just follow trends; we define the architecture that makes them possible.
              </p>
              <p>
                Our structure is designed for the modern era. By maintaining distinct divisions for Community, Products, Services, and Labs, we ensure that every project benefits from a holistic ecosystem of expertise.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 border-b border-brand-border bg-neutral-50">
        <div className="container-wide">
          <div className="grid-layout">
            <div className="md:col-span-4">
              <h2 className="text-3xl font-medium">Our Philosophy</h2>
            </div>
            <div className="md:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-12">
              {[
                { title: 'Scalability First', desc: 'Every line of code and every AI model we build is designed to scale from prototype to enterprise-grade production.' },
                { title: 'Human-Centric AI', desc: 'We believe AI should augment human capability, not replace it. Our systems are built to empower teams.' },
                { title: 'Radical Transparency', desc: 'We communicate clearly, build openly, and maintain high standards of integrity in all our partnerships.' },
                { title: 'Future-Proofing', desc: 'Technology moves fast. We build with the flexibility to adapt to the next decade of innovation.' },
              ].map((item, i) => (
                <div key={i}>
                  <h3 className="text-xl font-medium mb-4">{item.title}</h3>
                  <p className="text-brand-muted leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const ServicesPage = () => {
  return (
    <div>
      <section className="py-24 border-b border-brand-border">
        <div className="container-wide">
          <span className="text-meta mb-6 block">Services</span>
          <h1 className="text-5xl md:text-7xl font-medium mb-12">Capabilities</h1>
          <p className="text-2xl text-brand-muted max-w-3xl leading-relaxed">
            We provide end-to-end technical solutions, from high-level digital strategy to the implementation of complex AI systems.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="container-wide space-y-32">
          {[
            { 
              title: 'AI & Automation Systems', 
              desc: 'We design and deploy autonomous agents and intelligent workflows that reduce operational friction.',
              items: ['Custom LLM Training & Integration', 'Autonomous AI Agents', 'Predictive Analytics Systems', 'Process Automation Workflows']
            },
            { 
              title: 'Enterprise Web Engineering', 
              desc: 'High-performance, scalable web platforms built with modern architectures and security at the core.',
              items: ['Full-Stack Application Development', 'Microservices Architecture', 'Cloud Infrastructure (AWS/GCP/Azure)', 'API Design & Integration']
            },
            { 
              title: 'Digital Transformation Strategy', 
              desc: 'Consulting services to help organizations navigate the transition to an AI-first operating model.',
              items: ['AI Readiness Assessments', 'Technical Architecture Audits', 'Product Strategy & Roadmapping', 'Legacy System Modernization']
            }
          ].map((service, i) => (
            <div key={i} className="grid-layout items-start">
              <div className="md:col-span-5">
                <h2 className="text-4xl font-medium mb-6">{service.title}</h2>
                <p className="text-lg text-brand-muted leading-relaxed mb-8">{service.desc}</p>
              </div>
              <div className="md:col-span-7">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {service.items.map((item, j) => (
                    <div key={j} className="p-6 border border-brand-border bg-neutral-50 font-medium">
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

const WorkPage = () => {
  return (
    <div>
      <section className="py-24 border-b border-brand-border">
        <div className="container-wide">
          <span className="text-meta mb-6 block">Case Studies</span>
          <h1 className="text-5xl md:text-7xl font-medium mb-12">Selected Work</h1>
        </div>
      </section>

      <section className="py-24">
        <div className="container-wide grid grid-cols-1 md:grid-cols-2 gap-12">
          {[
            { 
              client: 'Global Logistics Corp', 
              title: 'Autonomous Fleet Management', 
              desc: 'Implemented an AI-driven routing system that reduced fuel consumption by 18% across 5,000 vehicles.',
              tags: ['AI Agents', 'Data Engineering']
            },
            { 
              client: 'FinTech Solutions', 
              title: 'Enterprise Banking Core', 
              desc: 'Built a scalable microservices architecture to handle 10M+ daily transactions with 99.99% uptime.',
              tags: ['Web Engineering', 'Cloud']
            },
            { 
              client: 'EduTech Inc', 
              title: 'Adaptive Learning Engine', 
              desc: 'Developed the core AI engine for a personalized learning platform serving 500k students.',
              tags: ['Machine Learning', 'Product']
            },
            { 
              client: 'Retail Systems', 
              title: 'Inventory Prediction Model', 
              desc: 'Custom ML models to predict stock requirements, reducing overstock by 25%.',
              tags: ['AI Automation', 'Strategy']
            }
          ].map((work, i) => (
            <div key={i} className="group cursor-pointer">
              <div className="aspect-video bg-neutral-100 border border-brand-border mb-6 overflow-hidden relative">
                <div className="absolute inset-0 flex items-center justify-center text-neutral-300 font-mono text-xs uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity bg-brand-ink/5 backdrop-blur-sm">
                  View Case Study
                </div>
              </div>
              <div className="flex justify-between items-start mb-4">
                <div>
                  <span className="text-xs font-mono uppercase tracking-widest text-brand-muted mb-2 block">{work.client}</span>
                  <h3 className="text-2xl font-medium group-hover:underline underline-offset-4">{work.title}</h3>
                </div>
                <div className="flex gap-2">
                  {work.tags.map((tag, j) => (
                    <span key={j} className="text-[10px] border border-brand-border px-2 py-1 uppercase tracking-tighter">{tag}</span>
                  ))}
                </div>
              </div>
              <p className="text-brand-muted leading-relaxed">{work.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

const ProductsPage = () => {
  return (
    <div>
      <section className="py-24 border-b border-brand-border">
        <div className="container-wide">
          <span className="text-meta mb-6 block">Proprietary Platforms</span>
          <h1 className="text-5xl md:text-7xl font-medium mb-12">Products</h1>
          <p className="text-2xl text-brand-muted max-w-3xl leading-relaxed">
            We build internal tools and public SaaS platforms that solve complex problems with elegant software.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="container-wide">
          <div className="bg-brand-ink text-white p-12 md:p-24 grid-layout items-center">
            <div className="md:col-span-6">
              <span className="text-meta text-neutral-500 mb-6 block">Flagship Product</span>
              <h2 className="text-5xl font-medium mb-8">Learnivo AI</h2>
              <p className="text-xl text-neutral-400 mb-12 leading-relaxed">
                A comprehensive learning management system integrated with adaptive AI agents. Designed for corporate training and higher education.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="bg-white text-brand-ink px-8 py-4 font-medium hover:bg-neutral-200 transition-all">
                  Visit Website
                </button>
                <button className="border border-neutral-700 px-8 py-4 font-medium hover:bg-neutral-900 transition-all">
                  Request Demo
                </button>
              </div>
            </div>
            <div className="md:col-span-6 hidden md:block">
              <div className="aspect-square bg-neutral-900 border border-neutral-800 flex items-center justify-center">
                <div className="w-48 h-48 border-4 border-white/20 rounded-full animate-pulse"></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const TeamPage = () => {
  return (
    <div>
      <section className="py-24 border-b border-brand-border">
        <div className="container-wide">
          <span className="text-meta mb-6 block">Our People</span>
          <h1 className="text-5xl md:text-7xl font-medium mb-12">Leadership</h1>
        </div>
      </section>

      <section className="py-24">
        <div className="container-wide">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { name: 'Surya Pratap Singh', role: 'Founder & CEO', bio: 'Vision, strategy, partnerships, overall direction.' },
              { name: 'Aman Dangi', role: 'Co-Founder & Head of Growth', bio: 'Clients, sales, revenue, execution coordination.' },
              { name: 'Ashutosh Kumar Tripathi', role: 'Chief Technology Officer (CTO)', bio: 'Tech, development, AI systems, architecture.' },
              { name: 'Biswjeet', role: 'Head of Community & Operations', bio: 'Discord, community, interns, support ops.' },
            ].map((member, i) => (
              <div key={i}>
                <div className="aspect-[3/4] bg-neutral-100 border border-brand-border mb-6 flex items-center justify-center text-neutral-300">
                  <Users size={48} strokeWidth={1} />
                </div>
                <h3 className="text-2xl font-medium mb-1">{member.name}</h3>
                <p className="text-sm font-mono uppercase tracking-widest text-brand-muted mb-4">{member.role}</p>
                <p className="text-brand-muted leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-neutral-50 border-t border-brand-border">
        <div className="container-wide">
          <div className="max-w-3xl">
            <h2 className="text-3xl md:text-5xl font-medium mb-6">Contributors & Interns</h2>
            <p className="text-xl text-brand-muted mb-8 leading-relaxed">
              Supported by a growing network of interns and collaborators contributing across development, design, and operations.
            </p>
            <div className="inline-flex items-center gap-3 px-6 py-4 bg-white border border-brand-border">
              <Users size={20} className="text-brand-ink" />
              <span className="font-medium">10+ interns and contributors across engineering, design, and operations.</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const CareersPage = () => {
  return (
    <div>
      <section className="py-24 border-b border-brand-border">
        <div className="container-wide">
          <span className="text-meta mb-6 block">Join Us</span>
          <h1 className="text-5xl md:text-7xl font-medium mb-12">Careers</h1>
          <p className="text-2xl text-brand-muted max-w-3xl leading-relaxed">
            We are always looking for exceptional engineers, designers, and researchers to help us build the future.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="container-wide">
          <div className="space-y-4">
            {[
              { title: 'Senior AI Engineer', team: 'Labs', location: 'Remote / Hybrid' },
              { title: 'Full-Stack Developer', team: 'Services', location: 'Remote' },
              { title: 'Product Designer', team: 'Products', location: 'Hybrid' },
              { title: 'Technical Project Manager', team: 'Services', location: 'Remote' },
            ].map((job, i) => (
              <div key={i} className="p-8 border border-brand-border flex flex-col md:flex-row justify-between items-center hover:bg-neutral-50 transition-colors cursor-pointer group">
                <div>
                  <h3 className="text-xl font-medium mb-2 group-hover:underline underline-offset-4">{job.title}</h3>
                  <div className="flex gap-4 text-sm text-brand-muted">
                    <span>{job.team}</span>
                    <span>•</span>
                    <span>{job.location}</span>
                  </div>
                </div>
                <button className="mt-6 md:mt-0 bg-brand-ink text-white px-6 py-3 text-sm font-medium">
                  Apply Now
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

const ContactPage = () => {
  return (
    <div>
      <section className="py-24 border-b border-brand-border">
        <div className="container-wide">
          <span className="text-meta mb-6 block">Get in Touch</span>
          <h1 className="text-5xl md:text-7xl font-medium mb-12">Contact</h1>
        </div>
      </section>

      <section className="py-24">
        <div className="container-wide grid-layout">
          <div className="md:col-span-5 space-y-12">
            <div>
              <h3 className="text-xs font-mono uppercase tracking-widest text-brand-muted mb-4">Inquiries</h3>
              <p className="text-xl font-medium">info@vasudev.online</p>
            </div>
            <div>
              <h3 className="text-xs font-mono uppercase tracking-widest text-brand-muted mb-4">Offices</h3>
              <p className="text-lg leading-relaxed">
                Digital Infrastructure Hub<br />
                Innovation District<br />
                Global HQ
              </p>
            </div>
            <div className="flex gap-6">
              <a href="https://www.linkedin.com/company/vasudev-ai/" target="_blank" rel="noopener noreferrer">
                <Linkedin size={24} className="text-brand-muted hover:text-brand-ink cursor-pointer" />
              </a>
              <Twitter size={24} className="text-brand-muted hover:text-brand-ink cursor-pointer" />
              <a href="https://github.com/Vasudev-ai" target="_blank" rel="noopener noreferrer">
                <Github size={24} className="text-brand-muted hover:text-brand-ink cursor-pointer" />
              </a>
            </div>
          </div>
          
          <div className="md:col-span-7">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-mono uppercase tracking-widest text-brand-muted">Name</label>
                  <input type="text" className="w-full border border-brand-border p-4 focus:outline-none focus:border-brand-ink" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-mono uppercase tracking-widest text-brand-muted">Email</label>
                  <input type="email" className="w-full border border-brand-border p-4 focus:outline-none focus:border-brand-ink" placeholder="john@company.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-mono uppercase tracking-widest text-brand-muted">Subject</label>
                <select className="w-full border border-brand-border p-4 focus:outline-none focus:border-brand-ink bg-white">
                  <option>New Project Inquiry</option>
                  <option>Partnership Opportunity</option>
                  <option>Careers</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-mono uppercase tracking-widest text-brand-muted">Message</label>
                <textarea rows={6} className="w-full border border-brand-border p-4 focus:outline-none focus:border-brand-ink" placeholder="How can we help you?"></textarea>
              </div>
              <button className="bg-brand-ink text-white px-10 py-5 font-medium hover:bg-neutral-800 transition-all w-full md:w-auto">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [page, setPage] = useState<Page>('home');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page]);

  const renderPage = () => {
    switch (page) {
      case 'home': return <HomePage setPage={setPage} />;
      case 'about': return <AboutPage />;
      case 'services': return <ServicesPage />;
      case 'work': return <WorkPage />;
      case 'products': return <ProductsPage />;
      case 'team': return <TeamPage />;
      case 'careers': return <CareersPage setPage={setPage} />;
      case 'contact': return <ContactPage />;
      default: return <HomePage setPage={setPage} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar activePage={page} setPage={setPage} />
      <main className="flex-grow w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer setPage={setPage} />
    </div>
  );
}
