import { describe, expect, it } from 'vitest';
import { BUSINESS } from '../config/business';
import { computeOpenStatus, getLisbonTodayIsoDate } from '../utils/hours';

describe('computeOpenStatus (Europe/Lisbon)', () => {
  const { schedule, statusCopy } = BUSINESS.hours;

  it('reports open during Tuesday dinner in summer time (WEST UTC+1)', () => {
    // 2026-07-14 is Tuesday. 19:30 UTC == 20:30 WEST (Lisbon)
    const now = new Date('2026-07-14T19:30:00Z');
    const res = computeOpenStatus(now, schedule, statusCopy, 'Europe/Lisbon');
    expect(res.isOpen).toBe(true);
    expect(res.headline).toBe('Aberto agora');
    expect(res.detail).toBe('Fecha às 23:00');
  });

  it('reports open during Friday lunch in winter time (WET UTC+0)', () => {
    // 2026-12-11 is Friday. 13:15 UTC == 13:15 WET (Lisbon)
    const now = new Date('2026-12-11T13:15:00Z');
    const res = computeOpenStatus(now, schedule, statusCopy, 'Europe/Lisbon');
    expect(res.isOpen).toBe(true);
    expect(res.detail).toBe('Fecha às 15:30');
  });

  it('reports closed between Friday lunch and dinner and returns opens today', () => {
    // 2026-12-11 is Friday. 17:00 UTC == 17:00 WET
    const now = new Date('2026-12-11T17:00:00Z');
    const res = computeOpenStatus(now, schedule, statusCopy, 'Europe/Lisbon');
    expect(res.isOpen).toBe(false);
    expect(res.detail).toBe('Abre hoje às 19:00');
  });

  it('skips closed Monday on Sunday evening and resolves Tuesday opening', () => {
    // 2026-12-13 is Sunday. 18:00 UTC == 18:00 WET (after 16:00 close)
    const now = new Date('2026-12-13T18:00:00Z');
    const res = computeOpenStatus(now, schedule, statusCopy, 'Europe/Lisbon');
    expect(res.isOpen).toBe(false);
    expect(res.detail).toBe('Abre Terça-feira às 19:00');
  });

  it('reports opens tomorrow on closed Monday morning', () => {
    // 2026-12-14 is Monday. 11:00 UTC == 11:00 WET
    const now = new Date('2026-12-14T11:00:00Z');
    const res = computeOpenStatus(now, schedule, statusCopy, 'Europe/Lisbon');
    expect(res.isOpen).toBe(false);
    expect(res.detail).toBe('Abre amanhã às 19:00');
  });

  it('handles DST shift between January (WET) and July (WEST) for identical UTC hour', () => {
    // 18:30 UTC -> 18:30 WET in Jan (closed) vs 19:30 WEST in Jul (open)
    const jan = new Date('2026-01-13T18:30:00Z'); // Tuesday Jan
    const jul = new Date('2026-07-14T18:30:00Z'); // Tuesday Jul
    expect(computeOpenStatus(jan, schedule, statusCopy, 'Europe/Lisbon').isOpen).toBe(false);
    expect(computeOpenStatus(jul, schedule, statusCopy, 'Europe/Lisbon').isOpen).toBe(true);
  });

  it('treats exact opening minute as inclusive and exact closing minute as exclusive', () => {
    // Tuesday 2026-12-08
    const atOpen = new Date('2026-12-08T19:00:00Z');
    const atClose = new Date('2026-12-08T23:00:00Z');
    expect(computeOpenStatus(atOpen, schedule, statusCopy, 'Europe/Lisbon').isOpen).toBe(true);
    expect(computeOpenStatus(atClose, schedule, statusCopy, 'Europe/Lisbon').isOpen).toBe(false);
  });

  it('handles empty schedule safely without throwing', () => {
    const now = new Date('2026-12-10T12:00:00Z');
    const res = computeOpenStatus(now, [], statusCopy, 'Europe/Lisbon');
    expect(res.isOpen).toBe(false);
    expect(res.detail).toBe(statusCopy.closedFallback);
  });

  it('formats Lisbon ISO date across UTC midnight boundary', () => {
    // 2026-07-14T23:30:00Z is 2026-07-15 00:30 in Lisbon (WEST UTC+1)
    const dateStr = getLisbonTodayIsoDate(new Date('2026-07-14T23:30:00Z'), 'Europe/Lisbon');
    expect(dateStr).toBe('2026-07-15');
  });
});
