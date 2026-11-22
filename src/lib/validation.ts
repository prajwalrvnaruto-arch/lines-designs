/**
 * Shared client-side validation helpers for the enquiry + quote forms.
 * Kept in one place so both forms surface identical, on-brand messages.
 */

/** Indian mobile number: 10 digits starting 6–9, optionally with +91 / 91 / 0 prefix. */
const MOBILE_ONLY_RE = /^[6-9]\d{9}$/;
const MOBILE_WITH_PREFIX_RE = /^(?:0|91|\+91)[6-9]\d{9}$/;

const EMAIL_RE = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const NAME_RE = /^[a-zA-Z\s.'-]+$/;

/** Returns a human message when the name value is invalid, else "". */
export function invalidNameMessage(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) return "Please enter your name.";
  if (trimmed.length < 2) return "Name must be at least 2 characters.";
  if (!NAME_RE.test(trimmed)) return "Please enter a valid name using letters only.";
  return "";
}

/** Returns a human message when the phone value is invalid, else "". */
export function invalidPhoneMessage(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) return "Please enter your phone number.";
  const digits = trimmed.replace(/\D/g, "");
  if (!MOBILE_ONLY_RE.test(digits) && !MOBILE_WITH_PREFIX_RE.test(trimmed.replace(/\s+/g, ""))) {
    return "Enter a valid 10-digit mobile number, e.g. +91 90362 30549.";
  }
  // Disallow 10 identical digits (e.g., 0000000000, 9999999999)
  const last10 = digits.slice(-10);
  if (/^(\d)\1{9}$/.test(last10)) {
    return "Please enter a valid phone number.";
  }
  return "";
}

/** Returns a human message when the email value is invalid, else "". */
export function invalidEmailMessage(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) return "Please enter your email address.";
  if (!EMAIL_RE.test(trimmed)) return "Enter a valid email address, e.g. you@example.com.";
  return "";
}

/** Returns a human message when the property location is invalid, else "". */
export function invalidLocationMessage(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) return "Please enter the property location or city.";
  if (trimmed.length < 3) return "Please enter a valid location (at least 3 characters).";
  return "";
}

/** Returns a human message when project details or message is invalid, else "". */
export function invalidDetailsMessage(value: string, minChars = 10): string {
  const trimmed = value.trim();
  if (!trimmed) return "Please tell us about your project requirements.";
  if (trimmed.length < minChars) {
    return `Please add a little more detail (at least ${minChars} characters).`;
  }
  return "";
}