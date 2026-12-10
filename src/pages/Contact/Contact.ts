export interface ContactFormState {
  fullName: string;
  phone: string;
  packageName: string;
  details: string;
}

export const PACKAGE_OPTIONS = [
  'Basic Build (₹1,550/sqft)',
  'Standard Build (₹2,050/sqft)',
  'Premium Build (₹2,750/sqft)',
  'Renovation / Custom Consultation',
];

export function mapPlanToOption(planName: string): string {
  const matched = PACKAGE_OPTIONS.find((opt) =>
    opt.toLowerCase().startsWith(planName.toLowerCase())
  );
  return matched ?? PACKAGE_OPTIONS[1];
}

export function validateContactForm(form: ContactFormState): string | null {
  if (form.fullName.trim().length < 2) {
    return 'Please enter your full name.';
  }
  const digits = form.phone.replace(/\D/g, '');
  if (digits.length < 10) {
    return 'Please enter a valid 10-digit phone number.';
  }
  return null;
}

export function buildWhatsAppHref(form: ContactFormState): string {
  const lines = [
    'Hello TamilaNex Constructions,',
    `Name: ${form.fullName || 'Not provided'}`,
    `Phone: ${form.phone || 'Not provided'}`,
    `Package: ${form.packageName}`,
    form.details ? `Project details: ${form.details}` : '',
  ].filter(Boolean);

  return `https://wa.me/914567220450?text=${encodeURIComponent(lines.join('\n'))}`;
}
