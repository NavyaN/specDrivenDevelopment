import { useState } from 'react';

export default function EventDetailsModal({ event, onClose }) {
  const [imageError, setImageError] = useState(false);

  const formatDateTime = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg shadow-medium max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Image */}
        {!imageError && event.imageUrl ? (
          <img
            src={event.imageUrl}
            alt={event.eventName}
            onError={() => setImageError(true)}
            className="w-full h-64 object-cover"
          />
        ) : (
          <div className="w-full h-64 bg-gradient-to-br from-pastel-blush-200 to-pastel-sage-200 flex items-center justify-center">
            <span className="text-pastel-warmGray">Event Image</span>
          </div>
        )}

        {/* Content */}
        <div className="p-8">
          {/* Event Type Badge */}
          <span className="inline-block bg-pastel-blush-200 text-pastel-charcoal text-xs px-3 py-1 rounded-full font-semibold mb-4">
            {event.eventType.charAt(0).toUpperCase() + event.eventType.slice(1)}
          </span>

          {/* Event Name */}
          <h2 className="text-3xl font-bold text-pastel-charcoal mb-4">{event.eventName}</h2>

          {/* Date & Time */}
          <div className="bg-pastel-blush-50 p-4 rounded-lg mb-6">
            <div className="flex items-center text-lg">
              <span className="text-2xl mr-3">📅</span>
              <span className="font-semibold text-pastel-charcoal">
                {formatDateTime(event.eventDateTime)}
              </span>
            </div>
          </div>

          {/* Venue */}
          <div className="mb-6">
            <h3 className="text-lg font-bold text-pastel-charcoal mb-2">📍 Venue</h3>
            <p className="text-pastel-warmGray">{event.venue}</p>
            {event.venueCoordinates && (
              <p className="text-sm text-pastel-warmGray mt-2">
                Coordinates: {event.venueCoordinates.lat}, {event.venueCoordinates.lng}
              </p>
            )}
          </div>

          {/* Description */}
          <div className="mb-6">
            <h3 className="text-lg font-bold text-pastel-charcoal mb-2">About</h3>
            <p className="text-pastel-warmGray leading-relaxed">{event.description}</p>
          </div>

          {/* Dress Code */}
          {event.dressCode && (
            <div className="mb-6">
              <h3 className="text-lg font-bold text-pastel-charcoal mb-2">👔 Dress Code</h3>
              <p className="text-pastel-warmGray">{event.dressCode}</p>
            </div>
          )}

          {/* Special Instructions */}
          {event.specialInstructions && (
            <div className="mb-6 bg-blue-50 border-l-4 border-blue-400 p-4 rounded">
              <h3 className="text-lg font-bold text-blue-900 mb-2">💡 Special Instructions</h3>
              <p className="text-blue-800">{event.specialInstructions}</p>
            </div>
          )}

          {/* Dietary Options */}
          {event.dietaryOptionsAvailable && event.dietaryOptionsAvailable.length > 0 && (
            <div className="mb-6">
              <h3 className="text-lg font-bold text-pastel-charcoal mb-2">🍽️ Dietary Options</h3>
              <div className="flex flex-wrap gap-2">
                {event.dietaryOptionsAvailable.map((option) => (
                  <span
                    key={option}
                    className="bg-pastel-sage-100 text-pastel-charcoal px-3 py-1 rounded-full text-sm"
                  >
                    {option.charAt(0).toUpperCase() + option.slice(1)}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Close Button */}
          <button
            onClick={onClose}
            className="btn-primary w-full font-semibold"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
