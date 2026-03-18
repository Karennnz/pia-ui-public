export function asArray(value: unknown): string[] {
  if (!value) return [];
  if (Array.isArray(value)) return value.map((item) => String(item)).filter(Boolean);
  return [String(value)];
}

export function displayValue(value: unknown): string {
  if (value === null || value === undefined) return '-';
  if (Array.isArray(value)) return value.length ? value.join(', ') : '-';
  const text = String(value).trim();
  return text || '-';
}

export function titleCase(text: string): string {
  return text
    .replace(/[-_]/g, ' ')
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

const SYSTEM_TYPE_LABELS: Record<string, string> = {
  'social-media-platform': 'Social Media',
  'consumer-response-system': 'Consumer Complaints',
  'survey-platform': 'Surveys',
  'financial-management-system': 'Financial Management',
  'healthcare-api': 'Healthcare API',
  'healthcare-tpwa-risk': 'Advertising and Tracking',
};

export function humanizeSystemType(systemType: string): string {
  return SYSTEM_TYPE_LABELS[systemType] ?? titleCase(systemType);
}

export function shortNumber(value: number): string {
  return new Intl.NumberFormat('en-GB').format(value);
}

export function safeConfidence(value: number | string | undefined): string {
  if (value === undefined || value === null || value === '') return '-';
  if (typeof value === 'number') return value.toFixed(2);
  return String(value);
}
