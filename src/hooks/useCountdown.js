import { useEffect, useState } from 'react';

export default function useCountdown(eventDateTime) {
  const [timeData, setTimeData] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isCompleted: false,
    isToday: false,
  });

  useEffect(() => {
    const calculateCountdown = () => {
      const eventDate = new Date(eventDateTime).getTime();
      const now = new Date().getTime();
      const diff = eventDate - now;

      if (diff <= 0) {
        setTimeData((prev) => ({ ...prev, isCompleted: true }));
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeData({
        days,
        hours,
        minutes,
        seconds,
        isCompleted: false,
        isToday: days === 0,
      });
    };

    calculateCountdown();
    const interval = setInterval(calculateCountdown, 1000);

    // Recalibrate on window focus to handle device clock skew
    const handleFocus = () => calculateCountdown();
    window.addEventListener('focus', handleFocus);

    return () => {
      clearInterval(interval);
      window.removeEventListener('focus', handleFocus);
    };
  }, [eventDateTime]);

  return timeData;
}
