import { renderHook } from '@testing-library/react';
import useCountdown from '../../src/hooks/useCountdown';

describe('useCountdown', () => {
  jest.useFakeTimers();

  it('should calculate countdown correctly', () => {
    const futureDate = new Date(Date.now() + 2 * 60 * 1000).toISOString(); // 2 minutes in future
    const { result } = renderHook(() => useCountdown(futureDate));

    expect(result.current.days).toBe(0);
    expect(result.current.minutes).toBe(2);
    expect(result.current.isCompleted).toBe(false);
  });

  it('should mark event as completed for past dates', () => {
    const pastDate = new Date(Date.now() - 1000).toISOString();
    const { result } = renderHook(() => useCountdown(pastDate));

    expect(result.current.isCompleted).toBe(true);
  });

  it('should mark isToday for same-day events', () => {
    const today = new Date(Date.now() + 1 * 60 * 1000).toISOString();
    const { result } = renderHook(() => useCountdown(today));

    expect(result.current.isToday).toBe(true);
  });
});
