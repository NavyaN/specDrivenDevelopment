import { useState } from 'react';
import CountdownTimer from './CountdownTimer';

export default function EventCard({ event, onViewDetails }) {
  const [imageError, setImageError] = useState(false);

  const getEventTypeColor = (type) => {
    const colors = {
      engagement: 'from-pink-50 to-rose-50',
      ceremony: 'from-amber-50 to-orange-50',
      reception: 'from-green-50 to-emerald-50',
      mehendi: 'from-purple-50 to-pink-50',
      haldi: 'from-yellow-50 to-amber-50',
      sangeet: 'from-pink-50 to-rose-50',
      dinners: 'from-green-50 to-emerald-50',
      other: 'from-pastel-cream to-pastel-cream',
    };
    return colors[type] || 'from-pastel-cream to-pastel-cream';
  };

  const getEventEmoji = (type) => {
    const emojis = {
      engagement: '💍👑',
      ceremony: '👰🤵',
      reception: '🎉',
      mehendi: '👐',
      haldi: '💛',
      sangeet: '🎵',
    };
    return emojis[type] || '✨';
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatTime = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div
      className={`card cursor-pointer transition transform hover:shadow-lg relative bg-gradient-to-br ${getEventTypeColor(event.eventType)} border-2 border-opacity-30 flex flex-col`}
      onClick={onViewDetails}
    >

      {/* Countdown Timer */}
      <div className="mb-4">
        <CountdownTimer eventDateTime={event.eventDateTime} />
      </div>

      {/* Event Image/Background */}
      {!imageError && event.imageUrl ? (
        <img
          src={event.imageUrl}
          alt={event.eventName}
          loading="lazy"
          onError={() => setImageError(true)}
          className="w-full h-40 rounded-xl mb-4 shadow-soft hover:shadow-medium transition object-cover"
          style={
            event.eventType === 'mehendi' ? { objectPosition: 'center center' } :
            event.eventType === 'pasupu' ? { objectPosition: 'center center' } :
            {}
          }
        />
      ) : (
        <div className="w-full h-48 bg-gradient-to-br from-pastel-blush-200 to-pastel-sage-200 rounded-xl mb-4 flex items-center justify-center">
          <span className="text-pastel-warmGray text-center px-4 text-xl">{getEventEmoji(event.eventType)} Wedding Event</span>
        </div>
      )}

      {/* Event Type Badge */}
      <div className="mb-3">
        <span className="inline-block bg-gradient-to-r from-pastel-copper-300 to-pastel-gold-300 text-white text-xs px-4 py-2 rounded-full font-bold shadow-soft">
          {event.eventType.charAt(0).toUpperCase() + event.eventType.slice(1)}
        </span>
      </div>

      {/* Event Name */}
      <h3 className="text-2xl font-bold text-pastel-charcoal mb-3 drop-shadow">{event.eventName}</h3>

      {/* Date & Time */}
      <div className="text-pastel-charcoal text-sm space-y-2 mb-4 font-semibold">
        <div className="flex items-center gap-2 bg-white bg-opacity-50 px-3 py-2 rounded-lg">
          <span>{formatDate(event.eventDateTime)}</span>
          <span>{formatTime(event.eventDateTime)}</span>
        </div>
      </div>

      {/* Venue */}
      <div className="text-pastel-charcoal text-sm mb-3 font-semibold bg-white bg-opacity-50 px-3 py-2 rounded-lg">
        <span>{event.venue}</span>
      </div>

      {/* Dress Code */}
      {event.dressCode && (
        <div className="text-pastel-charcoal text-sm mb-3">
          <span className="inline-block bg-gradient-to-r from-amber-100 to-yellow-100 px-4 py-2 rounded-lg font-semibold shadow-soft">
            {event.dressCode}
          </span>
        </div>
      )}

      {/* Description */}
      <p className="text-pastel-charcoal text-sm mb-4 line-clamp-2 italic flex-grow">{event.description}</p>

      {/* CTA */}
      <button className="btn-primary w-full text-sm font-bold transition shadow-soft mt-auto">
        View Details
      </button>
    </div>
  );
}
