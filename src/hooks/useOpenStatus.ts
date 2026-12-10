import { useEffect, useState } from 'react';
import { BUSINESS } from '../config/business';
import { computeOpenStatus, type OpenStatus } from '../utils/hours';

export function useOpenStatus(): OpenStatus {
  const [status, setStatus] = useState<OpenStatus>(() =>
    computeOpenStatus(
      new Date(),
      BUSINESS.hours.schedule,
      BUSINESS.hours.statusCopy,
      BUSINESS.location.timeZone,
    ),
  );

  useEffect(() => {
    const update = () => {
      setStatus(
        computeOpenStatus(
          new Date(),
          BUSINESS.hours.schedule,
          BUSINESS.hours.statusCopy,
          BUSINESS.location.timeZone,
        ),
      );
    };
    const intervalId = window.setInterval(update, 60_000);
    return () => window.clearInterval(intervalId);
  }, []);

  return status;
}
