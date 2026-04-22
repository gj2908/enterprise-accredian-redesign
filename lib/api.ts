// lib/api.ts — Mock API layer for enterprise data

export interface Program {
  id: string;
  title: string;
  category: string;
  duration: string;
  level: string;
  participants: number;
  rating: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  initials: string;
}

export interface Stat {
  label: string;
  value: string;
  suffix?: string;
}

export interface Partner {
  name: string;
  domain: string;
}

export interface PricingTier {
  id: string;
  name: string;
  description: string;
  price: string;
  billing: string;
  features: string[];
  highlighted: boolean;
  cta: string;
}

// ─── Mock API functions ───────────────────────────────────────────────────────

export async function fetchPrograms(): Promise<Program[]> {
  await new Promise((r) => setTimeout(r, 300)); // simulate latency
  return [
    {
      id: "1",
      title: "Data Science & Machine Learning",
      category: "Technology",
      duration: "6 months",
      level: "Intermediate",
      participants: 1240,
      rating: 4.8,
    },
    {
      id: "2",
      title: "Product Management",
      category: "Business",
      duration: "4 months",
      level: "Advanced",
      participants: 870,
      rating: 4.7,
    },
    {
      id: "3",
      title: "Digital Marketing & Growth",
      category: "Marketing",
      duration: "3 months",
      level: "Beginner",
      participants: 1560,
      rating: 4.6,
    },
    {
      id: "4",
      title: "Cloud Architecture & DevOps",
      category: "Technology",
      duration: "5 months",
      level: "Advanced",
      participants: 690,
      rating: 4.9,
    },
    {
      id: "5",
      title: "Business Analytics",
      category: "Business",
      duration: "4 months",
      level: "Intermediate",
      participants: 1100,
      rating: 4.7,
    },
    {
      id: "6",
      title: "UX & Product Design",
      category: "Design",
      duration: "3 months",
      level: "Intermediate",
      participants: 530,
      rating: 4.8,
    },
  ];
}

export async function fetchTestimonials(): Promise<Testimonial[]> {
  await new Promise((r) => setTimeout(r, 200));
  return [
    {
      id: "1",
      name: "Priya Mehta",
      role: "Head of L&D",
      company: "Infosys",
      initials: "PM",
      content:
        "Accredian Enterprise transformed our upskilling strategy. We onboarded over 800 employees across data and product tracks in a single quarter. The cohort model drives accountability in ways that self-paced platforms never could.",
    },
    {
      id: "2",
      name: "Arjun Sharma",
      role: "VP Engineering",
      company: "Razorpay",
      initials: "AS",
      content:
        "Our engineering teams gained real, applicable skills — not certificates. The curriculum is current, the instructors are practitioners, and the analytics dashboard gave our HR teams visibility they hadn't had before.",
    },
    {
      id: "3",
      name: "Neha Kapoor",
      role: "CHRO",
      company: "Tata Consultancy",
      initials: "NK",
      content:
        "We evaluated five platforms before choosing Accredian. The enterprise dashboard, dedicated success manager, and co-branded credential program set them apart. ROI was evident within the first cohort.",
    },
    {
      id: "4",
      name: "Vikram Bose",
      role: "Director, Talent Strategy",
      company: "Wipro",
      initials: "VB",
      content:
        "Integration with our existing HRMS was seamless. The SSO setup, custom learning paths, and compliance-ready reporting made it easy to justify the investment to our CFO.",
    },
  ];
}

export async function fetchStats(): Promise<Stat[]> {
  await new Promise((r) => setTimeout(r, 150));
  return [
    { label: "Professionals Trained", value: "50,000", suffix: "+" },
    { label: "Enterprise Partners", value: "300", suffix: "+" },
    { label: "Program Completion Rate", value: "87", suffix: "%" },
    { label: "NPS Score", value: "72", suffix: "" },
  ];
}

export async function fetchPartners(): Promise<Partner[]> {
  await new Promise((r) => setTimeout(r, 100));
  return [
    { name: "Infosys", domain: "infosys.com" },
    { name: "Wipro", domain: "wipro.com" },
    { name: "Razorpay", domain: "razorpay.com" },
    { name: "Swiggy", domain: "swiggy.com" },
    { name: "HDFC Bank", domain: "hdfcbank.com" },
    { name: "Byju's", domain: "byjus.com" },
    { name: "PhonePe", domain: "phonepe.com" },
    { name: "Ola", domain: "olacabs.com" },
  ];
}

export async function fetchPricingTiers(): Promise<PricingTier[]> {
  await new Promise((r) => setTimeout(r, 200));
  return [
    {
      id: "starter",
      name: "Starter",
      description: "For teams beginning their upskilling journey",
      price: "Custom",
      billing: "Annual billing",
      highlighted: false,
      cta: "Get a Quote",
      features: [
        "Up to 50 learners",
        "5 curated programs",
        "Basic analytics dashboard",
        "Email support",
        "Standard certificates",
      ],
    },
    {
      id: "growth",
      name: "Growth",
      description: "For scaling organizations with diverse learning needs",
      price: "Custom",
      billing: "Annual billing",
      highlighted: true,
      cta: "Talk to Sales",
      features: [
        "50–500 learners",
        "Unlimited programs",
        "Advanced analytics & reporting",
        "Dedicated success manager",
        "SSO & HRMS integration",
        "Co-branded certificates",
        "Custom learning paths",
      ],
    },
    {
      id: "enterprise",
      name: "Enterprise",
      description: "For large organizations with complex requirements",
      price: "Custom",
      billing: "Flexible billing",
      highlighted: false,
      cta: "Contact Us",
      features: [
        "500+ learners",
        "Bespoke curriculum design",
        "White-label platform",
        "SLA-backed support",
        "On-premise or private cloud",
        "Compliance & audit reporting",
        "Executive dashboard",
        "API access",
      ],
    },
  ];
}

export async function submitEnquiry(data: {
  name: string;
  email: string;
  company: string;
  teamSize: string;
  message?: string;
}): Promise<{ success: boolean; message: string }> {
  await new Promise((r) => setTimeout(r, 800)); // simulate API
  console.log("Enquiry submitted:", data);
  return {
    success: true,
    message: "Thank you! A member of our enterprise team will reach out within one business day.",
  };
}
