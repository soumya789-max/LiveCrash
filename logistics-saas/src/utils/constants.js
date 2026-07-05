/**
 * Static constants and configuration parameters for the landing page.
 */

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Features', href: '#features' },
  { label: 'Solutions', href: '#solutions' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Resources', href: '#resources' }
];

export const TRUSTED_COMPANIES = [
  { name: 'Flexport', logo: 'Flexport' },
  { name: 'DHL logs', logo: 'DHL' },
  { name: 'Maersk.AI', logo: 'MAERSK' },
  { name: 'FedEx', logo: 'FedEx' },
  { name: 'Kuehne+Nagel', logo: 'KUEHNE+NAGEL' }
];

export const FAQS = [
  {
    question: 'How does the email automation agent parse rate inquiries?',
    answer: 'Our proprietary LLM models are trained on unstructured carrier communications. The agent extracts origins, destinations, container volumes, and cargo dimensions, mapping them into structured database fields instantly.'
  },
  {
    question: 'Which ERP software integrations do you support?',
    answer: 'We offer native API bridges and custom database hooks to connect with industry standards like CargoWise, SAP, Oracle Transportation Management, and NetSuite.'
  },
  {
    question: 'How accurate is the AI OCR document processor?',
    answer: 'Under production cargo trials, our document agent achieves a 99.8% precision score on complex bills of lading, packing lists, and customs declarations.'
  },
  {
    question: 'How do carrier phone VoIP agents verify shipment schedules?',
    answer: 'FreightAI agents utilize automated conversational VoIP lines to navigate carrier customer support systems and query cargo updates directly, logging voice transcripts for records.'
  }
];

export const PRICING_TIERS = [
  {
    name: 'Starter',
    price: '$450',
    desc: 'For small freight forwarding agencies looking to automate initial quote mailbags.',
    features: [
      'Up to 1,000 parsed emails/mo',
      'AI OCR document parser',
      'Direct email rate auto-reply',
      'Standard Slack integration'
    ],
    cta: 'Start with Starter',
    highlighted: false
  },
  {
    name: 'Growth',
    price: '$1,200',
    desc: 'Designed for scaling mid-market logistics operators running multi-harbor hubs.',
    features: [
      'Up to 5,000 parsed emails/mo',
      'Predictive route scheduling',
      'voip carrier calling agents',
      'Direct SAP & CargoWise sync',
      'Priority slack & email support'
    ],
    cta: 'Start with Growth',
    highlighted: true
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    desc: 'A custom-built autonomous workforce integrated with custom model fine-tuning.',
    features: [
      'Unlimited operations metrics',
      'Dedicated LLM fine-tuning',
      'SOC2 audit compliance logs',
      'Custom SLAs & phone dispatches',
      '24/7 designated solutions architect'
    ],
    cta: 'Contact Solutions',
    highlighted: false
  }
];

export const COMPARISON_FEATURES = [
  { name: 'Parsed Email Inquiries', starter: '1,000 / mo', growth: '5,000 / mo', enterprise: 'Unlimited' },
  { name: 'AI OCR Document Processor', starter: '✓', growth: '✓', enterprise: '✓' },
  { name: 'voip carrier calling agents', starter: '—', growth: '✓', enterprise: '✓' },
  { name: 'CargoWise & SAP Sync', starter: '—', growth: '✓', enterprise: 'Custom Integrations' },
  { name: 'SOC2 Security Audit Log', starter: '—', starterDetails: 'Optional addon', growth: 'Optional addon', enterprise: '✓' },
  { name: 'Dedicated Solutions Architect', starter: '—', growth: '—', enterprise: '✓' }
];

export const TESTIMONIALS = [
  {
    name: 'Marcus Vance',
    role: 'VP of Global Logistics',
    company: 'Oceanic Transport',
    avatar: 'MV',
    avatarBg: 'bg-orange-100 text-brand-orange',
    text: '“FreightAI reduced our rate quoting cycle from 3 hours to under 30 seconds. The email agent handles 80% of our incoming requests with zero human intervention. Absolutely game-changing.”'
  },
  {
    name: 'Sarah K. Cheng',
    role: 'Director of Operations',
    company: 'Asia Pacific Cargo',
    avatar: 'SC',
    avatarBg: 'bg-cyan-100 text-cyan-600',
    text: '“Integrating the OCR extraction API took us less than a day. The confidence scoring is incredibly accurate—we are now processing 10,000+ packing lists weekly with zero errors.”'
  },
  {
    name: 'David H. Miller',
    role: 'Head of Customs Compliance',
    company: 'Vanguard Freight',
    avatar: 'DM',
    avatarBg: 'bg-indigo-100 text-indigo-600',
    text: '“The compliance voice agent calls ocean terminals automatically to verify schedules. It saves our desk operators hours of phone queue time every single morning.”'
  },
  {
    name: 'Elena Rostova',
    role: 'Supply Chain Architect',
    company: 'Novex Logistics',
    avatar: 'ER',
    avatarBg: 'bg-emerald-100 text-emerald-600',
    text: '“We were skeptical about RAG and LLMs handling customs codes, but FreightAI proves it works. Their vector index rates tariffs instantly, saving us over $20k a month.”'
  },
  {
    name: 'Tariq Al-Fayed',
    role: 'Managing Partner',
    company: 'Emirates Shipping Ltd',
    avatar: 'TA',
    avatarBg: 'bg-amber-100 text-amber-600',
    text: '“Operating in multiple time zones meant pricing requests stalled overnight. Having autonomous agents respond to rates instantly doubled our lead-to-booking conversions.”'
  },
  {
    name: 'Clara Dupont',
    role: 'VP Supply Chain',
    company: 'EuroFreight Express',
    avatar: 'CD',
    avatarBg: 'bg-purple-100 text-purple-600',
    text: '“Carrier delay warnings used to require manual checking. The predictive analytics engine flags ETA changes hours before carriers update their official trackers.”'
  }
];
