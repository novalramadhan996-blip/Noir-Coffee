/** Small validation helpers used by the checkout form. */

export type Validator = (value: string) => string | null

export const required =
  (label: string): Validator =>
  (v) =>
    v.trim() ? null : `${label} is required`

export const email: Validator = (v) => {
  if (!v.trim()) return 'Email is required'
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? null : 'Enter a valid email address'
}

export const phone: Validator = (v) => {
  if (!v.trim()) return 'Phone number is required'
  const digits = v.replace(/[^\d]/g, '')
  return digits.length >= 7 && digits.length <= 15 ? null : 'Enter a valid phone number'
}

export const postalCode: Validator = (v) => {
  if (!v.trim()) return 'Postal code is required'
  return /^[A-Za-z0-9][A-Za-z0-9\s-]{2,9}$/.test(v.trim()) ? null : 'Enter a valid postal code'
}

export const minLength =
  (n: number, label: string): Validator =>
  (v) =>
    v.trim().length >= n ? null : `${label} must be at least ${n} characters`

export function runValidators(value: string, validators: Validator[]): string | null {
  for (const fn of validators) {
    const err = fn(value)
    if (err) return err
  }
  return null
}
