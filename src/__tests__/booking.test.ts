import { describe, expect, it } from 'vitest';
import { BUSINESS } from '../config/business';
import {
  buildReservationMessage,
  buildVoucherMessage,
  buildWhatsAppUrl,
} from '../utils/booking';

describe('booking helpers', () => {
  it('builds encoded WhatsApp URL with digits-only phone', () => {
    const url = buildWhatsAppUrl('+351 912 480 320', 'Olá Maré & Brasa');
    expect(url).toBe('https://wa.me/351912480320?text=Ol%C3%A1%20Mar%C3%A9%20%26%20Brasa');
  });

  it('builds tasting reservation message including optional date and notes', () => {
    const msg = buildReservationMessage(
      {
        guests: '4',
        experience: 'degustacao',
        period: 'jantar',
        date: 'Sábado 20:30',
        notes: 'Sem crustáceos',
      },
      BUSINESS.bookingTemplates,
    );
    expect(msg).toContain('Pessoas: 4');
    expect(msg).toContain('Menu de Degustação (5 momentos)');
    expect(msg).toContain('Jantar');
    expect(msg).toContain('Sábado 20:30');
    expect(msg).toContain('Sem crustáceos');
  });

  it('builds voucher message from tier and template', () => {
    const tier = BUSINESS.vouchers[1]!;
    const msg = buildVoucherMessage(tier, BUSINESS.bookingTemplates.voucherTemplate);
    expect(msg).toContain(tier.title);
    expect(msg).toContain(tier.price);
  });
});
