import type {
  BookingExperience,
  BookingPeriod,
  ReservationMessageTemplates,
  VoucherTier,
} from '../types/business';

export interface ReservationSelection {
  guests: string;
  experience: BookingExperience;
  period: BookingPeriod;
  date?: string;
  notes?: string;
}

export function buildWhatsAppUrl(phoneDigits: string, message: string): string {
  const cleanDigits = phoneDigits.replace(/\D/g, '');
  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(message)}`;
}

export function buildReservationMessage(
  selection: ReservationSelection,
  templates: ReservationMessageTemplates,
): string {
  const lines: string[] = [
    templates.greeting,
    `• ${templates.guestsLabel}: ${selection.guests}`,
    `• ${templates.experienceLabel}: ${templates.experienceLabels[selection.experience]}`,
    `• ${templates.periodLabel}: ${templates.periodLabels[selection.period]}`,
  ];

  const trimmedDate = selection.date?.trim();
  if (trimmedDate) {
    lines.push(`• ${templates.dateLabel}: ${trimmedDate}`);
  }

  const trimmedNotes = selection.notes?.trim();
  if (trimmedNotes) {
    lines.push(`• ${templates.notesLabel}: ${trimmedNotes}`);
  }

  return lines.join('\n');
}

export function buildVoucherMessage(tier: VoucherTier, template: string): string {
  return template.replace('{title}', tier.title).replace('{price}', tier.price);
}
