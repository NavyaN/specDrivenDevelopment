import { useState } from 'react';

export default function RSVPForm({ config, events = [] }) {
  const [formData, setFormData] = useState({
    guestName: '',
    attendance: '',
    additionalGuestCount: 0,
    dietaryPreference: '',
    additionalGuestDetails: [],
  });

  const dietaryOptions = config?.events?.[0]?.dietaryOptionsAvailable || ['vegetarian', 'vegan', 'non-vegetarian'];

  const formatEventDateTime = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const updateField = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const updateAdditionalGuests = (count) => {
    const newCount = Math.min(Math.max(0, count), 10);
    const newDetails = Array(newCount).fill(null).map((_, idx) =>
      formData.additionalGuestDetails[idx] || { name: '', dietaryPreference: '' }
    );

    setFormData((prev) => ({
      ...prev,
      additionalGuestCount: newCount,
      additionalGuestDetails: newDetails,
    }));
  };

  const updateAdditionalGuestDetail = (index, field, value) => {
    const newDetails = [...formData.additionalGuestDetails];
    newDetails[index] = { ...newDetails[index], [field]: value };

    setFormData((prev) => ({
      ...prev,
      additionalGuestDetails: newDetails,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your RSVP!');
    setFormData({
      guestName: '',
      attendance: '',
      additionalGuestCount: 0,
      dietaryPreference: '',
      additionalGuestDetails: [],
    });
  };

  return (
    <div className="max-w-2xl mx-auto">
      <form onSubmit={handleSubmit} className="card space-y-6">
        <div>
          <h2 className="text-3xl font-bold text-pastel-charcoal mb-2">RSVP</h2>
          <p className="text-pastel-warmGray">Please let us know if you'll be joining us</p>
        </div>

        {/* Guest Name */}
        <div>
          <label className="block text-pastel-charcoal font-semibold mb-2">Your Name *</label>
          <input
            type="text"
            value={formData.guestName}
            onChange={(e) => updateField('guestName', e.target.value)}
            className="input-field"
            placeholder="Full name"
            required
          />
        </div>

        {/* Events Overview */}
        {events && events.length > 0 && (
          <div className="mb-6">
            <label className="block text-pastel-charcoal font-semibold mb-3">Events</label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {events.map((event) => (
                <div key={event.id} className="border-l-4 border-pastel-blush-200 pl-3 py-2 bg-pastel-cream-50 rounded text-sm">
                  <h4 className="font-semibold text-pastel-charcoal">{event.eventName}</h4>
                  <p className="text-xs text-pastel-warmGray">{formatEventDateTime(event.eventDateTime)}</p>
                  {event.venue && <p className="text-xs text-pastel-warmGray">📍 {event.venue}</p>}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Attendance */}
        <div>
          <label className="block text-pastel-charcoal font-semibold mb-3">Will you attend? *</label>
          <div className="space-y-2">
            {['yes', 'maybe', 'no'].map((option) => (
              <label key={option} className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="attendance"
                  value={option}
                  checked={formData.attendance === option}
                  onChange={(e) => updateField('attendance', e.target.value)}
                  className="mr-3 w-4 h-4 cursor-pointer"
                  required
                />
                <span className="text-pastel-charcoal">
                  {option === 'yes' ? '✓ Yes, I will attend' : option === 'no' ? '✗ No, I cannot attend' : '? Maybe'}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Dietary Preference */}
        {(formData.attendance === 'yes' || formData.attendance === 'maybe') && (
          <div>
            <label className="block text-pastel-charcoal font-semibold mb-2">Dietary Preference *</label>
            <select
              value={formData.dietaryPreference}
              onChange={(e) => updateField('dietaryPreference', e.target.value)}
              className="input-field"
              required
            >
              <option value="">Select...</option>
              {dietaryOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt.charAt(0).toUpperCase() + opt.slice(1)}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Additional Guests */}
        <div>
          <label className="block text-pastel-charcoal font-semibold mb-2">Additional Guests</label>
          <input
            type="number"
            min="0"
            max="10"
            value={formData.additionalGuestCount}
            onChange={(e) => updateAdditionalGuests(parseInt(e.target.value) || 0)}
            className="input-field w-32"
          />
        </div>

        {/* Additional Guest Details */}
        {formData.additionalGuestCount > 0 && (
          <div className="space-y-4 pl-4 border-l-4 border-pastel-blush-200">
            {Array(formData.additionalGuestCount).fill(null).map((_, i) => (
              <div key={i} className="space-y-2">
                <label className="text-sm font-semibold text-pastel-charcoal">Guest {i + 2}</label>
                <input
                  type="text"
                  placeholder="Full name"
                  value={formData.additionalGuestDetails[i]?.name || ''}
                  onChange={(e) => updateAdditionalGuestDetail(i, 'name', e.target.value)}
                  className="input-field"
                  required
                />

                <select
                  value={formData.additionalGuestDetails[i]?.dietaryPreference || ''}
                  onChange={(e) => updateAdditionalGuestDetail(i, 'dietaryPreference', e.target.value)}
                  className="input-field"
                  required
                >
                  <option value="">Dietary preference</option>
                  {dietaryOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt.charAt(0).toUpperCase() + opt.slice(1)}
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          className="btn-primary w-full font-semibold text-lg py-3"
        >
          Submit RSVP
        </button>
      </form>
    </div>
  );
}
