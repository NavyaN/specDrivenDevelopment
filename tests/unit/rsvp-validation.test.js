import { renderHook, act } from '@testing-library/react';
import useRSVP from '../../src/hooks/useRSVP';

describe('useRSVP validation', () => {
  it('should validate required guest name', () => {
    const { result } = renderHook(() => useRSVP());

    act(() => {
      result.current.validateForm();
    });

    expect(result.current.errors.guestName).toBeDefined();
  });

  it('should validate guest name length', () => {
    const { result } = renderHook(() => useRSVP());

    act(() => {
      result.current.updateField('guestName', 'J');
      result.current.validateForm();
    });

    expect(result.current.errors.guestName).toContain('at least 2');
  });

  it('should require dietary preference if attending', () => {
    const { result } = renderHook(() => useRSVP());

    act(() => {
      result.current.updateField('guestName', 'John Doe');
      result.current.updateField('guestCode', 'ABC123');
      result.current.updateField('attendance', 'yes');
      result.current.validateForm();
    });

    expect(result.current.errors.dietaryPreference).toBeDefined();
  });

  it('should not require dietary preference if declining', () => {
    const { result } = renderHook(() => useRSVP());

    act(() => {
      result.current.updateField('guestName', 'John Doe');
      result.current.updateField('guestCode', 'ABC123');
      result.current.updateField('attendance', 'no');
      const valid = result.current.validateForm();
    });

    expect(result.current.errors.dietaryPreference).toBeUndefined();
  });

  it('should validate additional guests count', () => {
    const { result } = renderHook(() => useRSVP());

    act(() => {
      result.current.updateAdditionalGuests(15);
      result.current.validateForm();
    });

    expect(result.current.errors.additionalGuestCount).toBeDefined();
  });
});
