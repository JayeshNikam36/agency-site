export const AGENCY_MAX = 28
export const AGENCY_DEFAULT = 'Your agency'

/** Drops control, zero-width and bidi-override characters, then caps the length by whole characters. */
export function limitAgencyInput(raw: string) {
  const clean = raw.replace(/[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/gu, '')
  return Array.from(clean).slice(0, AGENCY_MAX).join('')
}

/** What the page displays. Always rendered as a React text node, never as HTML. */
export function displayAgency(input: string) {
  return input.replace(/\s+/g, ' ').trim() || AGENCY_DEFAULT
}
