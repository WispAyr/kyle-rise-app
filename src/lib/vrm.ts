// UK VRM validation - covers current format and common older formats
const UK_VRM_PATTERNS = [
  /^[A-Z]{2}[0-9]{2}\s?[A-Z]{3}$/,  // Current: AB12 CDE
  /^[A-Z][0-9]{1,3}\s?[A-Z]{3}$/,    // Prefix: A123 BCD
  /^[A-Z]{3}\s?[0-9]{1,3}[A-Z]$/,    // Suffix: ABC 123D
  /^[0-9]{1,4}\s?[A-Z]{1,3}$/,       // Dateless
  /^[A-Z]{1,3}\s?[0-9]{1,4}$/,       // Dateless
]

export function validateVRM(vrm: string): boolean {
  const clean = vrm.toUpperCase().replace(/\s+/g, ' ').trim()
  return UK_VRM_PATTERNS.some(p => p.test(clean))
}

export function normalizeVRM(vrm: string): string {
  return vrm.toUpperCase().replace(/\s+/g, '').trim()
}
