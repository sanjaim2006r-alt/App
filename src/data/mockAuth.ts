import type { CountryOption } from '../types/auth';

/**
 * Frontend-only mock OTP configuration.
 * Matches the 6 digits featured in the DROPLINE OTP reference design.
 */
export const MOCK_OTP_CODE = '529741';
export const OTP_LENGTH = 6;
export const RESEND_COUNTDOWN_SECONDS = 30;
export const SPLASH_DURATION_MS = 2300;

export function sanitizeDigits(value: string): string {
  return value.replace(/[^0-9]/g, '');
}

export function validatePhoneNumber(digits: string, country: CountryOption): string | null {
  const cleaned = sanitizeDigits(digits);
  if (!cleaned) {
    return 'Please enter your mobile number.';
  }
  if (cleaned.length < country.minLength) {
    return `Enter a valid ${country.minLength}-digit mobile number for ${country.name}.`;
  }
  if (country.iso2 === 'IN' && !/^[6-9]/.test(cleaned)) {
    return 'Indian mobile numbers start with 6, 7, 8, or 9.';
  }
  return null;
}

/**
 * Formats phone numbers cleanly matching reference spacing (e.g. "+91 98 765 43210").
 */
export function formatDisplayPhone(country: CountryOption, digits: string): string {
  const clean = sanitizeDigits(digits);
  if (country.iso2 === 'IN' && clean.length === 10) {
    return `${country.dialCode} ${clean.slice(0, 2)} ${clean.slice(2, 5)} ${clean.slice(5)}`;
  }
  if (clean.length === 10) {
    return `${country.dialCode} ${clean.slice(0, 3)} ${clean.slice(3, 6)} ${clean.slice(6)}`;
  }
  return `${country.dialCode} ${clean}`;
}

export function formatCountdown(seconds: number): string {
  const clamped = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function verifyMockOtp(otp: string): Promise<{ valid: boolean; error?: string }> {
  return new Promise((resolve) => {
    setTimeout(() => {
      if (otp === MOCK_OTP_CODE) {
        resolve({ valid: true });
      } else {
        resolve({
          valid: false,
          error: `Invalid OTP. For this demo, enter ${MOCK_OTP_CODE}.`,
        });
      }
    }, 900);
  });
}

export function sendMockOtp(): Promise<{ sent: boolean }> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ sent: true });
    }, 650);
  });
}
