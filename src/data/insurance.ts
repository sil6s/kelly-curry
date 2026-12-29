/**
 * Plans Kelly accepts for individual therapy. The fees page, service page,
 * appointment form, and form API all read this list, so edit it only here.
 * `value` is what the form submits. `onDark` marks logos published only in
 * white, which need a dark tile.
 */
export const INSURANCE_PLANS: Array<{
  value: string;
  name: string;
  /** Without a logo file, the plan's name is set in type instead. */
  logo?: string;
  /** The page about using this plan here. */
  page: string;
  onDark?: boolean;
}> = [
  {
    value: 'Aetna',
    name: 'Aetna',
    logo: '/insurance/aetna.svg',
    page: '/insurance/aetna',
  },
  {
    value: 'Cigna',
    name: 'Cigna',
    logo: '/insurance/cigna.svg',
    page: '/insurance/cigna',
  },
  {
    value: 'BCBS',
    name: 'Blue Cross Blue Shield',
    logo: '/insurance/bcbs.svg',
    page: '/insurance/blue-cross-blue-shield',
  },
  {
    value: 'UnitedHealthcare',
    name: 'UnitedHealthcare',
    logo: '/insurance/unitedhealthcare.svg',
    page: '/insurance/unitedhealthcare',
  },
  { value: 'UMR', name: 'UMR', page: '/insurance/umr' },
  {
    value: 'Medical Mutual',
    name: 'Medical Mutual',
    page: '/insurance/medical-mutual',
  },
  {
    value: 'MedBen',
    name: 'MedBen',
    logo: '/insurance/medben.png',
    page: '/insurance/medben',
  },
  {
    value: 'Custom Design Benefits',
    name: 'Custom Design Benefits',
    logo: '/insurance/custom-design-benefits.svg',
    page: '/insurance/custom-design-benefits',
    onDark: true,
  },
  {
    value: 'Lyra',
    name: 'Lyra',
    logo: '/insurance/lyra.svg',
    page: '/insurance/lyra',
  },
];

export const INSURANCE_OPTIONS = [
  ...INSURANCE_PLANS.map((plan) => plan.value),
  'Not sure',
];
