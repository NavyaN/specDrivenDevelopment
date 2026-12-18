import useCountdown from '../hooks/useCountdown';

export default function CountdownTimer({ eventDateTime }) {
  const { days, hours, minutes, seconds, isCompleted, isToday } = useCountdown(eventDateTime);

  if (isCompleted) {
    return (
      <div className="absolute top-4 right-4 bg-pastel-sage-200 text-pastel-charcoal px-4 py-2 rounded-lg text-sm font-semibold shadow-soft">
        ✓ Event Completed
      </div>
    );
  }

  return (
    <div className="absolute top-4 right-4 bg-pastel-blush-200 text-pastel-charcoal px-4 py-2 rounded-lg text-sm font-semibold shadow-soft">
      {isToday ? (
        <span>
          Today: {String(hours).padStart(2, '0')}h {String(minutes).padStart(2, '0')}m
        </span>
      ) : (
        <span>
          {days}d {String(hours).padStart(2, '0')}h {String(minutes).padStart(2, '0')}m {String(seconds).padStart(2, '0')}s
        </span>
      )}
    </div>
  );
}
