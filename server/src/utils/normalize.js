const DIGIT_MAP = {
  '۰': '0',
  '۱': '1',
  '۲': '2',
  '۳': '3',
  '۴': '4',
  '۵': '5',
  '۶': '6',
  '۷': '7',
  '۸': '8',
  '۹': '9',
  '٠': '0',
  '١': '1',
  '٢': '2',
  '٣': '3',
  '٤': '4',
  '٥': '5',
  '٦': '6',
  '٧': '7',
  '٨': '8',
  '٩': '9',
};

export function toAsciiDigits(value) {
  return String(value ?? '').replace(/[۰-۹٠-٩]/g, (ch) => DIGIT_MAP[ch] ?? ch);
}

export function normalizeAddressPart(value) {
  return toAsciiDigits(value)
    .trim()
    .toLowerCase()
    .replace(/^(no\.?|#|house|gali|street|st\.?)\s*/i, '')
    .replace(/\s+/g, ' ');
}

export function buildAddressKey(areaId, streetNumber, galiNumber, houseNumber) {
  return [
    String(areaId),
    normalizeAddressPart(streetNumber),
    normalizeAddressPart(galiNumber),
    normalizeAddressPart(houseNumber),
  ].join(':');
}
