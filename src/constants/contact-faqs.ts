export interface ContactFAQ {
  question: string;
  answer: string;
}

export const CONTACT_FAQS: ContactFAQ[] = [
  {
    question: 'What services does ARRTECH offer?',
    answer:
      'ARRTECH offers high-fidelity custom enterprise software development, cross-platform mobile apps (using Flutter), advanced AI & LLM integration, desktop platforms, and secure cloud & cyber infrastructure.',
  },
  {
    question: 'How can I integrate ARRTECH technologies into my existing platforms?',
    answer:
      'Our systems engineers specialize in seamless integrations. We build custom SDKs, robust REST/GraphQL APIs, and secure middleware to sync new AI, mobile, or cloud solutions with your legacy systems.',
  },
  {
    question: 'Is ARRTECH compliant with enterprise data protection regulations?',
    answer:
      'Yes, security and compliance are built into our DNA. We strictly adhere to SOC2, GDPR, HIPAA, and ISO 27001 standards, ensuring your enterprise and customer data are fully protected.',
  },
  {
    question: 'How does ARRTECH ensure the security of my intellectual property?',
    answer:
      'We enforce strict NDAs and deliver full source-code ownership to our clients. All applications are designed with secure-by-default protocols, and we conduct thorough vulnerability assessments prior to deployment.',
  },
  {
    question: 'Does ARRTECH support international projects and systems?',
    answer:
      'Absolutely. We architect globally distributed cloud platforms and localized mobile app systems that serve enterprise clients across India, North America, Europe, and Asia.',
  },
  {
    question: 'Does ARRTECH offer support and maintenance packages after launch?',
    answer:
      'Yes, we provide dedicated post-launch support SLA packages, 24/7 technical monitoring, database optimization, and continuous feature updates to keep your systems running at peak performance.',
  },
];
