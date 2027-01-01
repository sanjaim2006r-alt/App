export interface CountryOption {
  iso2: string;
  name: string;
  dialCode: string;
  flag: string;
  minLength: number;
  maxLength: number;
  placeholder: string;
}

export type UserRole = 'Shopper' | 'Creator' | 'Brand';

export interface BenefitItem {
  id: string;
  line1: string;
  line2: string;
  iconBg: string;
  iconColor: string;
}
