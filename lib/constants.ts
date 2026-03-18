export const PRIVACY_GROUPS = [
  {
    title: 'Overview',
    fields: [
      { key: 'system_purpose', label: 'System purpose' },
      { key: 'data_subjects', label: 'Data subjects' },
      { key: 'data_categories', label: 'Data categories' },
    ],
  },
  {
    title: 'Data and sharing',
    fields: [
      { key: 'sharing_present', label: 'External sharing' },
      { key: 'sharing_recipients', label: 'Sharing recipients' },
      { key: 'retention_present', label: 'Retention specified' },
      { key: 'retention_text', label: 'Retention text' },
    ],
  },
  {
    title: 'Governance and risks',
    fields: [
      { key: 'safeguards', label: 'Safeguards / mitigations' },
      { key: 'legal_authority', label: 'Legal authority' },
      { key: 'stated_privacy_risks', label: 'Stated privacy risks' },
      { key: 'stated_mitigations', label: 'Stated mitigations' },
    ],
  },
] as const;
