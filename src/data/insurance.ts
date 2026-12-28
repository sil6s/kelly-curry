/**
 * Plans Kelly accepts for individual therapy. The fees page, service page,
 * appointment form, and form API all read this list, so edit it only here.
 * `value` is what the form submits. `onDark` marks logos published only in
 * white, which need a dark tile.
 */
export const INSURANCE_PLANS: Array<{
  value: string;
  name: string;
  logo: string;
  onDark?: boolean;
}> = [
  { value: 'Aetna', name: 'Aetna', logo: '/insurance/aetna.svg' },
  { value: 'Cigna', name: 'Cigna', logo: '/insurance/cigna.svg' },
  {
    value: 'BCBS',
    name: 'Blue Cross Blue Shield',
    logo: '/insurance/bcbs.svg',
  },
  {
    value: 'UnitedHealthcare',
    name: 'UnitedHealthcare',
    logo: '/insurance/unitedhealthcare.svg',
  },
  { value: 'MedBen', name: 'MedBen', logo: '/insurance/medben.png' },
  {
    value: 'Custom Design Benefits',
    name: 'Custom Design Benefits',
    logo: '/insurance/custom-design-benefits.svg',
    onDark: true,
  },
  { value: 'Lyra', name: 'Lyra', logo: '/insurance/lyra.svg' },
];

export const INSURANCE_OPTIONS = [
  ...INSURANCE_PLANS.map((plan) => plan.value),
  'Not sure',
];
