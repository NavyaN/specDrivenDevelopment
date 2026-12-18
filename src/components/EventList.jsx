import EventCard from './EventCard';

export default function EventList({ events, onEventClick }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-8 auto-rows-max max-w-4xl mx-auto">
      {events?.map((event) => (
        <EventCard
          key={event.id}
          event={event}
          onViewDetails={() => onEventClick?.(event)}
        />
      ))}
    </div>
  );
}
