import { useState, useEffect } from 'react';
import {
  Activity,
  BookOpen,
  ClipboardCheck,
  GraduationCap,
  Menu,
  Search,
  Shield,
  ShieldCheck,
  Star,
  Users,
  X,
  Zap,
  CheckCircle,
  ArrowRight,
  Phone,
  Mail,
  MapPin,
  Loader2,
} from 'lucide-react';
import { submitDemoRequest, type DemoRequest } from './lib/supabase';

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-md' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between py-4">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center">
            <Search className="w-5 h-5 text-white" />
          </div>
          <span
            className={`font-bold text-xl tracking-tight transition-colors ${
              scrolled ? 'text-slate-900' : 'text-white'
            }`}
          >
            SurgicalFinder<span className="text-blue-400"> AI</span>
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          {['Features', 'Solutions', 'Testimonials', 'Contact'].map((item) => (
            <button
              key={item}
              onClick={() => scrollTo(item.toLowerCase())}
              className={`text-sm font-medium transition-colors hover:text-blue-400 ${
                scrolled ? 'text-slate-600' : 'text-slate-200'
              }`}
            >
              {item}
            </button>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={() => scrollTo('contact')}
            className="px-5 py-2.5 text-sm font-semibold bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Request Demo
          </button>
        </div>

        <button
          className={`md:hidden transition-colors ${scrolled ? 'text-slate-800' : 'text-white'}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 shadow-lg px-6 py-4 flex flex-col gap-4">
          {['Features', 'Solutions', 'Testimonials', 'Contact'].map((item) => (
            <button
              key={item}
              onClick={() => scrollTo(item.toLowerCase())}
              className="text-left text-sm font-medium text-slate-700 hover:text-blue-600"
            >
              {item}
            </button>
          ))}
          <button
            onClick={() => scrollTo('contact')}
            className="mt-2 px-5 py-2.5 text-sm font-semibold bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Request Demo
          </button>
        </div>
      )}
    </header>
  );
}

function Hero() {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900">
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `radial-gradient(circle at 25% 40%, #2563eb 0%, transparent 55%), radial-gradient(circle at 75% 60%, #0ea5e9 0%, transparent 55%)`,
        }}
      />
      <div className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `linear-gradient(rgba(59,130,246,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.3) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 pt-28 pb-20 grid lg:grid-cols-2 gap-16 items-center w-full">
        <div>
          <div className="inline-flex items-center gap-2 bg-blue-600/20 border border-blue-500/30 rounded-full px-4 py-1.5 mb-6">
            <Zap className="w-3.5 h-3.5 text-blue-400" />
            <span className="text-blue-300 text-xs font-semibold tracking-wide uppercase">AI-Powered Surgical Intelligence</span>
          </div>

          <h1 className="text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            Identify Any
            <span className="text-blue-400"> Surgical Instrument</span>
            {' '}in Seconds
          </h1>

          <p className="text-slate-300 text-lg leading-relaxed mb-8 max-w-xl">
            SurgicalFinder AI combines computer vision and clinical intelligence to instantly identify instruments, surface IFU documentation, guide staff training, and automate compliance workflows — all in one platform.
          </p>

          <div className="flex flex-wrap gap-4 mb-12">
            <button
              onClick={() => scrollTo('contact')}
              className="flex items-center gap-2 px-7 py-3.5 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 active:scale-95 transition-all shadow-lg shadow-blue-900/40"
            >
              Request a Demo
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => scrollTo('features')}
              className="flex items-center gap-2 px-7 py-3.5 bg-white/10 text-white font-semibold rounded-lg border border-white/20 hover:bg-white/15 transition-all"
            >
              See How It Works
            </button>
          </div>

          <div className="flex flex-wrap gap-6">
            {[
              { label: '99.7%', sub: 'ID Accuracy' },
              { label: '< 3s', sub: 'Average Response' },
              { label: '40K+', sub: 'Instruments Indexed' },
              { label: 'FDA', sub: 'Class II Cleared' },
            ].map(({ label, sub }) => (
              <div key={sub} className="text-center">
                <div className="text-2xl font-bold text-white">{label}</div>
                <div className="text-xs text-slate-400 mt-0.5">{sub}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="hidden lg:flex justify-center">
          <div className="relative w-[440px] h-[480px]">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600/30 to-sky-500/20 rounded-3xl border border-blue-500/30 backdrop-blur-sm" />
            <div className="absolute inset-0 flex flex-col p-8 gap-4">
              <div className="bg-slate-800/80 rounded-xl p-4 border border-slate-700/50">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                    <Search className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <div className="text-white text-sm font-semibold">Instrument Scan</div>
                    <div className="text-slate-400 text-xs">Camera input processing...</div>
                  </div>
                </div>
                <div className="h-1.5 bg-slate-700 rounded-full overflow-hidden">
                  <div className="h-full w-4/5 bg-gradient-to-r from-blue-600 to-sky-400 rounded-full animate-pulse" />
                </div>
              </div>

              <div className="bg-slate-800/80 rounded-xl p-4 border border-blue-500/40">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-blue-400 text-xs font-semibold uppercase tracking-wide">Identified</span>
                  <span className="text-green-400 text-xs font-bold">99.2% match</span>
                </div>
                <div className="text-white font-semibold text-sm mb-1">Metzenbaum Scissors, Curved</div>
                <div className="text-slate-400 text-xs mb-3">Codman #23-1162 · Stainless Steel · 145mm</div>
                <div className="flex gap-2">
                  <span className="px-2 py-0.5 bg-blue-600/30 text-blue-300 rounded text-xs">Laparoscopic</span>
                  <span className="px-2 py-0.5 bg-slate-700 text-slate-300 rounded text-xs">IFU Available</span>
                </div>
              </div>

              <div className="bg-slate-800/80 rounded-xl p-4 border border-slate-700/50">
                <div className="text-slate-400 text-xs font-semibold uppercase tracking-wide mb-2">Quick Actions</div>
                <div className="flex flex-col gap-2">
                  {['View IFU Documentation', 'Add to Training Module', 'Log Compliance Record'].map((a) => (
                    <div key={a} className="flex items-center gap-2 text-slate-200 text-xs">
                      <CheckCircle className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                      {a}
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-slate-800/80 rounded-xl p-3 border border-slate-700/50 flex items-center gap-3">
                <div className="w-7 h-7 bg-green-600/30 rounded-lg flex items-center justify-center">
                  <ShieldCheck className="w-4 h-4 text-green-400" />
                </div>
                <div>
                  <div className="text-white text-xs font-semibold">Compliance Status</div>
                  <div className="text-green-400 text-xs">All records up to date</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const features = [
  {
    icon: Search,
    color: 'blue',
    title: 'Instrument Identification',
    description:
      'Capture any surgical instrument via camera or image upload. Our vision AI cross-references a database of 40,000+ instruments to return name, manufacturer, catalog number, material, and intended use in under 3 seconds.',
    bullets: [
      'Supports all major OEMs and generic suppliers',
      'Identifies worn, corroded, or reprocessed instruments',
      'Batch scan entire trays in one pass',
    ],
  },
  {
    icon: BookOpen,
    color: 'sky',
    title: 'IFU Assistance',
    description:
      'Surface the right Instructions for Use (IFU) at the point of care. SurgicalFinder AI automatically retrieves the most current manufacturer documentation, highlights key reprocessing steps, and flags revision updates.',
    bullets: [
      'Always-current document library with change alerts',
      'Supports multi-language IFU delivery',
      'Direct integration with sterile processing systems',
    ],
  },
  {
    icon: GraduationCap,
    color: 'blue',
    title: 'Staff Training',
    description:
      'Build and assign instrument-specific training modules directly from scan events. Competency assessments, quizzes, and simulated reprocessing scenarios accelerate on-boarding and reduce errors.',
    bullets: [
      'Auto-generated modules from IFU content',
      'Role-based learning paths (OR tech, SPD, nursing)',
      'Competency tracking with audit-ready reports',
    ],
  },
  {
    icon: ClipboardCheck,
    color: 'sky',
    title: 'Compliance Support',
    description:
      'Stay inspection-ready year-round. Automated logging, reprocessing cycle tracking, and real-time alerts for out-of-compliance instruments keep your facility aligned with AAMI, AORN, TJC, and FDA standards.',
    bullets: [
      'One-click audit reports for TJC and DNV surveys',
      'Deviation alerts with corrective action workflows',
      'HIPAA-compliant, SOC 2 Type II certified',
    ],
  },
];

const colorMap: Record<string, { bg: string; icon: string; bullet: string; border: string }> = {
  blue: {
    bg: 'bg-blue-600/10',
    icon: 'text-blue-500',
    bullet: 'text-blue-500',
    border: 'border-blue-200',
  },
  sky: {
    bg: 'bg-sky-500/10',
    icon: 'text-sky-500',
    bullet: 'text-sky-500',
    border: 'border-sky-200',
  },
};

function Features() {
  return (
    <section id="features" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-semibold uppercase tracking-widest mb-4">
            Core Capabilities
          </span>
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            Everything your OR and SPD team needs
          </h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">
            A unified platform purpose-built for surgical instrument management — from identification to compliance.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {features.map(({ icon: Icon, color, title, description, bullets }) => {
            const c = colorMap[color];
            return (
              <div
                key={title}
                className={`rounded-2xl border ${c.border} bg-white p-8 hover:shadow-xl transition-shadow duration-300 group`}
              >
                <div className={`w-12 h-12 ${c.bg} rounded-xl flex items-center justify-center mb-5`}>
                  <Icon className={`w-6 h-6 ${c.icon}`} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{title}</h3>
                <p className="text-slate-500 leading-relaxed mb-5">{description}</p>
                <ul className="space-y-2">
                  {bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-sm text-slate-600">
                      <CheckCircle className={`w-4 h-4 ${c.bullet} mt-0.5 shrink-0`} />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    { n: '01', title: 'Scan', body: 'Point a device camera at any surgical instrument or upload a photo. Our vision model processes the image in real time.' },
    { n: '02', title: 'Identify', body: 'AI matches against 40K+ instruments, returning catalog data, manufacturer specs, and sterility classification instantly.' },
    { n: '03', title: 'Act', body: 'Retrieve the IFU, launch a training module, log a compliance event, or flag a deviation — all within the same workflow.' },
    { n: '04', title: 'Audit', body: 'Every action is timestamped and stored. Generate inspection-ready audit reports in one click, any time.' },
  ];

  return (
    <section id="solutions" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-semibold uppercase tracking-widest mb-4">
            How It Works
          </span>
          <h2 className="text-4xl font-bold text-slate-900 mb-4">From scan to compliance in four steps</h2>
          <p className="text-slate-500 text-lg max-w-xl mx-auto">
            A streamlined workflow designed for the pace and precision of surgical environments.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map(({ n, title, body }) => (
            <div key={n} className="bg-white rounded-2xl p-7 border border-slate-200 hover:shadow-lg transition-shadow relative overflow-hidden">
              <div className="absolute top-4 right-4 text-5xl font-black text-slate-50 select-none leading-none">{n}</div>
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center mb-4">
                <span className="text-white text-sm font-bold">{n}</span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">{title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stats() {
  const items = [
    { value: '99.7%', label: 'Instrument ID Accuracy', icon: Activity },
    { value: '60%', label: 'Reduction in IFU Retrieval Time', icon: Zap },
    { value: '3x', label: 'Faster Staff Competency Sign-Off', icon: GraduationCap },
    { value: '100%', label: 'Audit Trail Completeness', icon: ShieldCheck },
  ];

  return (
    <section className="py-20 bg-blue-700">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 text-center">
          {items.map(({ value, label, icon: Icon }) => (
            <div key={label}>
              <div className="flex justify-center mb-3">
                <div className="w-10 h-10 bg-white/15 rounded-xl flex items-center justify-center">
                  <Icon className="w-5 h-5 text-white" />
                </div>
              </div>
              <div className="text-4xl font-black text-white mb-1">{value}</div>
              <div className="text-blue-200 text-sm">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const items = [
    {
      quote: "SurgicalFinder AI eliminated our IFU retrieval bottleneck entirely. Our SPD team went from hunting through binders to having documentation on-screen before the tray leaves the decontamination sink.",
      name: 'Sarah K., RN, MSN',
      title: 'Director of Perioperative Services',
      org: 'Regional Medical Center',
      rating: 5,
    },
    {
      quote: "Our TJC survey last quarter was the smoothest we've ever had. Every instrument event was logged with a timestamp, the IFU version used was documented, and corrective actions were already closed out.",
      name: 'Michael T., CRCST',
      title: 'SPD Manager',
      org: 'University Hospital System',
      rating: 5,
    },
    {
      quote: "New surgical tech orientation used to take six weeks. With the AI-generated training modules tied directly to the instruments in our trays, we've cut that to three weeks without sacrificing competency scores.",
      name: 'Linda P., CST, CFA',
      title: 'Surgical Services Education Coordinator',
      org: 'Community Health Network',
      rating: 5,
    },
  ];

  return (
    <section id="testimonials" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-semibold uppercase tracking-widest mb-4">
            Testimonials
          </span>
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Trusted by surgical teams nationwide</h2>
          <p className="text-slate-500 text-lg">Real outcomes from real perioperative professionals.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {items.map(({ quote, name, title, org, rating }) => (
            <div key={name} className="bg-slate-50 rounded-2xl p-8 border border-slate-100 flex flex-col">
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-slate-700 leading-relaxed text-sm mb-6 flex-1 italic">"{quote}"</p>
              <div className="border-t border-slate-200 pt-4">
                <div className="font-semibold text-slate-900 text-sm">{name}</div>
                <div className="text-slate-500 text-xs mt-0.5">{title}</div>
                <div className="text-blue-600 text-xs font-medium mt-0.5">{org}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Certifications() {
  const certs = [
    { icon: ShieldCheck, label: 'FDA 510(k) Cleared' },
    { icon: Shield, label: 'HIPAA Compliant' },
    { icon: CheckCircle, label: 'SOC 2 Type II' },
    { icon: ClipboardCheck, label: 'AAMI ST91 Aligned' },
    { icon: Users, label: 'TJC Survey Ready' },
    { icon: Activity, label: 'HL7 FHIR Integration' },
  ];

  return (
    <section className="py-16 bg-slate-900">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-center text-slate-400 text-sm uppercase tracking-widest mb-10 font-semibold">
          Certifications & Standards
        </p>
        <div className="flex flex-wrap justify-center gap-8">
          {certs.map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-2 text-slate-300">
              <Icon className="w-4 h-4 text-blue-400" />
              <span className="text-sm font-medium">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const FACILITY_SIZES = [
  '< 50 beds',
  '50–200 beds',
  '201–500 beds',
  '501–1000 beds',
  '1000+ beds / Health System',
];

const ROLES = [
  'Perioperative/OR Nurse',
  'SPD / CS Technician',
  'Surgical Services Director',
  'Clinical Education Coordinator',
  'Biomedical / Supply Chain',
  'C-Suite / Administration',
  'IT / Informatics',
  'Other',
];

function DemoForm() {
  const [form, setForm] = useState<DemoRequest>({
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    organization: '',
    role: '',
    facility_size: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const update = (field: keyof DemoRequest) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await submitDemoRequest(form);
      setSubmitted(true);
    } catch {
      setError('Something went wrong. Please try again or email us directly.');
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    'w-full bg-white border border-slate-200 rounded-lg px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all';

  return (
    <section id="contact" className="py-24 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-start">
        <div className="lg:pt-4">
          <span className="inline-block px-4 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-semibold uppercase tracking-widest mb-5 border border-blue-100">
            Request a Demo
          </span>
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            See SurgicalFinder AI in your environment
          </h2>
          <p className="text-slate-500 text-lg leading-relaxed mb-10">
            Schedule a personalized 30-minute demo with a clinical solutions specialist. We'll walk through your specific workflows and show how SurgicalFinder AI fits into your existing stack.
          </p>

          <div className="space-y-6">
            {[
              { icon: Phone, label: 'Talk to Sales', value: '1-800-SURGICAL' },
              { icon: Mail, label: 'Email Us', value: 'demo@surgicalfinder.ai' },
              { icon: MapPin, label: 'Headquarters', value: 'San Francisco, CA' },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-center gap-4">
                <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-medium">{label}</div>
                  <div className="text-sm font-semibold text-slate-800">{value}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 p-5 bg-blue-700 rounded-2xl text-white">
            <div className="text-sm font-semibold mb-1">No commitment required</div>
            <div className="text-blue-200 text-sm">
              Our demos are educational, not sales-heavy. If SurgicalFinder AI isn't right for your facility, we'll tell you that too.
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-8">
          {submitted ? (
            <div className="flex flex-col items-center justify-center text-center py-10 gap-4">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Request Received!</h3>
              <p className="text-slate-500 max-w-xs">
                A clinical solutions specialist will reach out within one business day to schedule your personalized demo.
              </p>
              <button
                onClick={() => { setSubmitted(false); setForm({ first_name: '', last_name: '', email: '', phone: '', organization: '', role: '', facility_size: '', message: '' }); }}
                className="mt-2 text-sm text-blue-600 hover:underline font-medium"
              >
                Submit another request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <h3 className="text-lg font-bold text-slate-900 mb-1">Schedule Your Demo</h3>
              <p className="text-sm text-slate-500 mb-4">All fields marked * are required.</p>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">First Name *</label>
                  <input
                    required
                    type="text"
                    placeholder="Jane"
                    value={form.first_name}
                    onChange={update('first_name')}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">Last Name *</label>
                  <input
                    required
                    type="text"
                    placeholder="Smith"
                    value={form.last_name}
                    onChange={update('last_name')}
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">Work Email *</label>
                <input
                  required
                  type="email"
                  placeholder="jane.smith@hospital.org"
                  value={form.email}
                  onChange={update('email')}
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">Phone</label>
                <input
                  type="tel"
                  placeholder="+1 (555) 000-0000"
                  value={form.phone}
                  onChange={update('phone')}
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">Organization / Facility *</label>
                <input
                  required
                  type="text"
                  placeholder="General Hospital"
                  value={form.organization}
                  onChange={update('organization')}
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">Your Role *</label>
                <select required value={form.role} onChange={update('role')} className={inputClass}>
                  <option value="" disabled>Select your role</option>
                  {ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">Facility Size *</label>
                <select required value={form.facility_size} onChange={update('facility_size')} className={inputClass}>
                  <option value="" disabled>Select facility size</option>
                  {FACILITY_SIZES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">Additional Notes</label>
                <textarea
                  rows={3}
                  placeholder="Tell us about your current challenges or specific areas of interest..."
                  value={form.message}
                  onChange={update('message')}
                  className={`${inputClass} resize-none`}
                />
              </div>

              {error && (
                <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-3">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full flex items-center justify-center gap-2 py-3.5 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed transition-all active:scale-[0.99]"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    Request My Demo
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              <p className="text-center text-xs text-slate-400">
                By submitting, you agree to our Privacy Policy. We never sell your data.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-slate-900 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Search className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-white text-lg">
              SurgicalFinder<span className="text-blue-400"> AI</span>
            </span>
          </div>
          <div className="flex flex-wrap justify-center gap-6 text-slate-400 text-sm">
            {['Privacy Policy', 'Terms of Service', 'HIPAA Notice', 'Accessibility'].map((link) => (
              <a key={link} href="#" className="hover:text-white transition-colors">{link}</a>
            ))}
          </div>
          <div className="text-slate-500 text-sm">
            &copy; {new Date().getFullYear()} SurgicalFinder AI, Inc.
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen font-sans antialiased">
      <Navbar />
      <Hero />
      <Features />
      <HowItWorks />
      <Stats />
      <Testimonials />
      <Certifications />
      <DemoForm />
      <Footer />
    </div>
  );
}
