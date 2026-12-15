// Pays proposés pour l'indicatif téléphonique (ISO 3166 + indicatif). Togo par défaut.
export const countries = [
  { iso: 'TG', code: '+228' }, { iso: 'BJ', code: '+229' }, { iso: 'GH', code: '+233' }, { iso: 'CI', code: '+225' },
  { iso: 'SN', code: '+221' }, { iso: 'BF', code: '+226' }, { iso: 'ML', code: '+223' }, { iso: 'NE', code: '+227' },
  { iso: 'NG', code: '+234' }, { iso: 'CM', code: '+237' }, { iso: 'FR', code: '+33' }, { iso: 'DE', code: '+49' },
  { iso: 'ES', code: '+34' }, { iso: 'IT', code: '+39' }, { iso: 'CA', code: '+1' },
] as const

// Événements proposés. `value` est enregistré et envoyé par e-mail : il doit exister aussi dans EVENTS (server/src/validation.js).
// `labelKey` (facultatif) : libellé traduit affiché dans la liste, sinon `value` est affiché.
export const events: { value: string; labelKey?: string }[] = [
  { value: 'Sénégal 2027', labelKey: 'register.events.senegal2027' },
  { value: 'AfterCatho' },
  { value: "L'Universel" },
  { value: 'Pélé Vélo' },
]

export const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'] as const
