import { useEffect, useState } from 'react';
import { getEvents } from '../services/api';
import EventList from '../components/EventList';
import InvitationHeader from '../components/InvitationHeader';
import EventDetailsModal from '../components/EventDetailsModal';

export default function InvitationPage({ config }) {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState(null);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const fetchedEvents = await getEvents();
        setEvents(fetchedEvents);
      } catch (err) {
        setError(err.message);
        console.error('Failed to fetch events:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-24">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pastel-blush-200 mx-auto"></div>
          <p className="text-pastel-warmGray mt-4">Loading invitation...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
        Failed to load events: {error}
      </div>
    );
  }

  return (
    <div>
      <InvitationHeader config={config} />
      {events.length > 0 ? (
        <EventList events={events} onEventClick={setSelectedEvent} />
      ) : (
        <div className="text-center py-12">
          <p className="text-pastel-warmGray">No events found</p>
        </div>
      )}

      {selectedEvent && (
        <EventDetailsModal event={selectedEvent} onClose={() => setSelectedEvent(null)} />
      )}
    </div>
  );
}
