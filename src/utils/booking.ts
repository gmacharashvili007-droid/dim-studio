import type { MediaAsset, MediaCategory } from '../data/media';

export interface BookingFormInput {
  name: string;
  phone: string;
  email: string;
  weddingDate: string;
  selectedServices: string[];
  notes: string;
}

export interface BookingValidationResult {
  valid: boolean;
  errors: {
    name?: boolean;
    phone?: boolean;
    date?: boolean;
    services?: boolean;
  };
}

export function validateBookingForm(input: BookingFormInput): BookingValidationResult {
  const errors: BookingValidationResult['errors'] = {};
  if (!input.name.trim() || input.name.trim().length < 2) {
    errors.name = true;
  }
  const phoneDigits = input.phone.replace(/\D/g, '');
  if (phoneDigits.length < 7) {
    errors.phone = true;
  }
  if (!input.weddingDate.trim()) {
    errors.date = true;
  }
  if (input.selectedServices.length === 0) {
    errors.services = true;
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function filterMediaByCategory(items: MediaAsset[], category: MediaCategory): MediaAsset[] {
  if (category === 'all') return items;
  return items.filter((item) => item.category === category);
}

export function formatBookingReference(seedName: string, dateStr: string): string {
  const cleanDate = dateStr.replace(/-/g, '').slice(2, 8) || '260101';
  const initials = seedName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || 'D')
    .join('');
  return `DIM-${cleanDate}-${initials || 'ST'}`;
}

export function wrapIndex(current: number, delta: number, length: number): number {
  if (length <= 0) return 0;
  return ((current + delta) % length + length) % length;
}
