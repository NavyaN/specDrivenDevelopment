import { useState, useEffect } from 'react';
import { getEvents, getAttendanceCount } from '../services/api';
import RSVPForm from '../components/RSVPForm';

export default function RSVPPage({ config }) {
  const [submitted, setSubmitted] = useState(false);
  const [events, setEvents] = useState([]);
  const [totalCount, setTotalCount] = useState(0);

  useEffect(() => {
    fetchEvents();
    fetchCount();
  }, []);

  const fetchEvents = async () => {
    try {
      const fetchedEvents = await getEvents();
      setEvents(fetchedEvents);
    } catch (err) {
      console.error('Failed to fetch events:', err);
    }
  };

  const fetchCount = async () => {
    try {
      const count = await getAttendanceCount();
      setTotalCount(count);
    } catch (err) {
      console.error('Failed to fetch count:', err);
    }
  };

  const handleSuccess = async () => {
    setSubmitted(true);
    await fetchCount();
    setTimeout(() => setSubmitted(false), 3000);
  };

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto text-center py-24">
        <div className="text-6xl mb-6">✨</div>
        <h1 className="text-4xl font-bold text-pastel-charcoal mb-4">Thank You!</h1>
        <p className="text-lg text-pastel-warmGray mb-8">
          Your RSVP has been received. We're excited to celebrate with you!
        </p>
      </div>
    );
  }

  return (
    <div className="py-8">
      <div className="max-w-2xl mx-auto">
        {/* Guest Count */}
        <div className="text-center mb-12 p-6 bg-gradient-to-r from-pastel-blush-100 to-pastel-gold-100 rounded-lg">
          <h2 className="text-3xl font-bold text-pastel-charcoal mb-2">Total Guests Responding</h2>
          <p className="text-5xl font-bold text-pastel-copper-500">{totalCount}</p>
        </div>

        {/* RSVP Form */}
        <RSVPForm config={config} events={events} onSuccess={handleSuccess} />
      </div>
    </div>
  );
}
