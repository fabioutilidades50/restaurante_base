import type { DaySchedule, HoursStatusCopy } from '../types/business';

export interface OpenStatus {
  isOpen: boolean;
  headline: string;
  detail: string;
  todayWeekdayIndex: number;
}

const WEEKDAY_MAP: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

function parseMinutes(hhmm: string): number {
  const [hStr = '0', mStr = '0'] = hhmm.split(':');
  return Number(hStr) * 60 + Number(mStr);
}

function getZonedClockParts(
  now: Date,
  timeZone: string,
): { weekdayIndex: number; minutesOfDay: number } {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(now);

  let weekdayShort = 'Mon';
  let hour = 0;
  let minute = 0;

  for (const part of parts) {
    if (part.type === 'weekday') weekdayShort = part.value;
    if (part.type === 'hour') hour = Number(part.value) % 24;
    if (part.type === 'minute') minute = Number(part.value);
  }

  return {
    weekdayIndex: WEEKDAY_MAP[weekdayShort] ?? 0,
    minutesOfDay: hour * 60 + minute,
  };
}

export function getLisbonTodayIsoDate(
  now = new Date(),
  timeZone = 'Europe/Lisbon',
): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(now);

  let year = '2026';
  let month = '01';
  let day = '01';

  for (const part of parts) {
    if (part.type === 'year') year = part.value;
    if (part.type === 'month') month = part.value;
    if (part.type === 'day') day = part.value;
  }

  return `${year}-${month}-${day}`;
}

export function getLisbonWeekdayIndex(
  now: Date,
  timeZone = 'Europe/Lisbon',
): number {
  return getZonedClockParts(now, timeZone).weekdayIndex;
}

export function computeOpenStatus(
  now: Date,
  schedule: DaySchedule[],
  copy: HoursStatusCopy,
  timeZone = 'Europe/Lisbon',
): OpenStatus {
  const { weekdayIndex, minutesOfDay } = getZonedClockParts(now, timeZone);

  if (schedule.length === 0) {
    return {
      isOpen: false,
      headline: copy.closedPrefix,
      detail: copy.closedFallback,
      todayWeekdayIndex: weekdayIndex,
    };
  }

  const byWeekday = new Map<number, DaySchedule>();
  for (const day of schedule) {
    byWeekday.set(day.weekdayIndex, day);
  }

  // Check yesterday's overnight shift first (when close <= open)
  const prevWeekday = (weekdayIndex + 6) % 7;
  const prevSchedule = byWeekday.get(prevWeekday);
  if (prevSchedule && !prevSchedule.closed) {
    for (const shift of prevSchedule.shifts) {
      const openMin = parseMinutes(shift.open);
      const closeMin = parseMinutes(shift.close);
      if (closeMin <= openMin && minutesOfDay < closeMin) {
        return {
          isOpen: true,
          headline: copy.openPrefix,
          detail: `${copy.closesAtPrefix} ${shift.close}`,
          todayWeekdayIndex: weekdayIndex,
        };
      }
    }
  }

  const todaySchedule = byWeekday.get(weekdayIndex);
  if (todaySchedule && !todaySchedule.closed) {
    for (const shift of todaySchedule.shifts) {
      const openMin = parseMinutes(shift.open);
      const closeMin = parseMinutes(shift.close);
      if (closeMin > openMin) {
        if (minutesOfDay >= openMin && minutesOfDay < closeMin) {
          return {
            isOpen: true,
            headline: copy.openPrefix,
            detail: `${copy.closesAtPrefix} ${shift.close}`,
            todayWeekdayIndex: weekdayIndex,
          };
        }
      } else if (minutesOfDay >= openMin) {
        return {
          isOpen: true,
          headline: copy.openPrefix,
          detail: `${copy.closesAtPrefix} ${shift.close}`,
          todayWeekdayIndex: weekdayIndex,
        };
      }
    }

    // Check if another shift opens later today
    const nextTodayShift = todaySchedule.shifts
      .slice()
      .sort((a, b) => parseMinutes(a.open) - parseMinutes(b.open))
      .find((shift) => parseMinutes(shift.open) > minutesOfDay);

    if (nextTodayShift) {
      return {
        isOpen: false,
        headline: copy.closedPrefix,
        detail: `${copy.opensTodayPrefix} ${nextTodayShift.open}`,
        todayWeekdayIndex: weekdayIndex,
      };
    }
  }

  // Look ahead up to 7 days for the next opening shift
  for (let offset = 1; offset <= 7; offset += 1) {
    const candidateDay = byWeekday.get((weekdayIndex + offset) % 7);
    if (!candidateDay || candidateDay.closed || candidateDay.shifts.length === 0) {
      continue;
    }

    const earliest = candidateDay.shifts
      .slice()
      .sort((a, b) => parseMinutes(a.open) - parseMinutes(b.open))[0];

    if (!earliest) continue;

    if (offset === 1) {
      return {
        isOpen: false,
        headline: copy.closedPrefix,
        detail: `${copy.opensTomorrowPrefix} ${earliest.open}`,
        todayWeekdayIndex: weekdayIndex,
      };
    }

    return {
      isOpen: false,
      headline: copy.closedPrefix,
      detail: `${copy.opensOnPrefix} ${candidateDay.dayLabel} ${copy.atConnector} ${earliest.open}`,
      todayWeekdayIndex: weekdayIndex,
    };
  }

  return {
    isOpen: false,
    headline: copy.closedPrefix,
    detail: copy.closedFallback,
    todayWeekdayIndex: weekdayIndex,
  };
}
