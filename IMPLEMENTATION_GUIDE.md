# Phase 3-8 Detailed Implementation Guide

Complete code examples for implementing each user story. Copy these into your project and customize as needed.

---

## ⚡ Quick Start to Next Phase

1. **Copy starter project locally**:
   ```bash
   cp -r /Users/devinavya.nuchu/wedding-invitation-app ~/my-wedding-app
   cd ~/my-wedding-app
   npm install
   npm run dev
   ```

2. **Start Phase 3 (View Events)** using code examples below

3. **Setup mock backend** for testing (see Backend Setup section)

---

## Phase 3: User Story 1 - View Events (US1) 🎯 MVP

### Step 1: Create Event Types (T015)

**src/types/event.js**
```javascript
export const EventTypes = {
  CEREMONY: 'ceremony',
  RECEPTION: 'reception',
  MEHENDI: 'mehendi',
  SANGEET: 'sangeet',
  DINNERS: 'dinners',
  OTHER: 'other',
};

export const DietaryOptions = {
  VEGETARIAN: 'vegetarian',
  VEGAN: 'vegan',
  GLUTEN_FREE: 'gluten-free',
  NON_VEGETARIAN: 'non-vegetarian',
};
```

### Step 2: Build EventCard Component (T016)

**src/components/EventCard.jsx**
```javascript
import { useState } from 'react';

export default function EventCard({ event, onViewDetails }) {
  const [imageError, setImageError] = useState(false);

  const getEventTypeColor = (type) => ({
    ceremony: 'bg-pastel-blush-100',
    reception: 'bg-pastel-sage-100',
    mehendi: 'bg-pastel-lavender-100',
    sangeet: 'bg-pastel-blush-100',
    dinners: 'bg-pastel-sage-100',
  }[type] || 'bg-pastel-cream');

  return (
    <div 
      className={`card cursor-pointer hover:shadow-medium transition ${getEventTypeColor(event.eventType)}`}
      onClick={onViewDetails}
    >
      {!imageError && event.imageUrl ? (
        <img
          src={event.imageUrl}
          alt={event.eventName}
          loading="lazy"
          onError={() => setImageError(true)}
          className="w-full h-48 object-cover rounded-lg mb-4"
        />
      ) : (
        <div className="w-full h-48 bg-gradient-to-br from-pastel-blush-200 to-pastel-sage-200 rounded-lg mb-4 flex items-center justify-center">
          <span className="text-pastel-warmGray">Wedding Event</span>
        </div>
      )}

      <span className="inline-block bg-pastel-blush-200 text-pastel-charcoal text-xs px-3 py-1 rounded-full mb-2">
        {event.eventType.charAt(0).toUpperCase() + event.eventType.slice(1)}
      </span>

      <h3 className="text-2xl font-bold text-pastel-charcoal mb-2">{event.eventName}</h3>

      <div className="text-pastel-warmGray mb-2 text-sm">
        <div>📅 {new Date(event.eventDateTime).toLocaleDateString()}</div>
        <div>🕐 {new Date(event.eventDateTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
        <div>📍 {event.venue}</div>
      </div>

      {event.dressCode && (
        <div className="text-pastel-warmGray text-sm mb-3">
          👔 {event.dressCode}
        </div>
      )}

      <p className="text-pastel-warmGray text-sm mb-4">{event.description}</p>

      <button className="btn-primary w-full text-sm">View Details</button>
    </div>
  );
}
```

### Step 3: EventList & InvitationHeader (T017-T018)

**src/components/EventList.jsx**
```javascript
import EventCard from './EventCard';

export default function EventList({ events, onEventClick }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 py-8">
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
```

**src/components/InvitationHeader.jsx**
```javascript
export default function InvitationHeader({ config }) {
  if (!config) return null;
  const { invitation } = config;

  return (
    <div
      className="relative h-96 rounded-lg overflow-hidden mb-8 bg-cover bg-center"
      style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url('${invitation?.backgroundImage || ''}')`,
      }}
    >
      <div className="h-full flex flex-col items-center justify-center text-white text-center px-4">
        <h1 className="text-5xl font-bold mb-4 drop-shadow-lg">{invitation?.coupleNames}</h1>
        {invitation?.invitationTitle && (
          <p className="text-2xl drop-shadow-lg">{invitation.invitationTitle}</p>
        )}
      </div>
    </div>
  );
}
```

### Step 4: InvitationPage Integration (T020-T021)

**src/pages/InvitationPage.jsx**
```javascript
import { useEffect, useState } from 'react';
import { getEvents } from '../services/api';
import EventList from '../components/EventList';
import InvitationHeader from '../components/InvitationHeader';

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
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  if (loading) return <div className="flex justify-center py-12">Loading...</div>;
  if (error) return <div className="text-red-600">Error: {error}</div>;

  return (
    <div>
      <InvitationHeader config={config} />
      <EventList events={events} onEventClick={setSelectedEvent} />

      {selectedEvent && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-8 max-w-md">
            <h2 className="text-2xl font-bold mb-4">{selectedEvent.eventName}</h2>
            <p className="text-pastel-warmGray mb-4">{selectedEvent.description}</p>
            {selectedEvent.specialInstructions && (
              <p className="text-blue-600 mb-4">💡 {selectedEvent.specialInstructions}</p>
            )}
            <button
              onClick={() => setSelectedEvent(null)}
              className="btn-primary w-full"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
```

### Step 5: Wire to App (Update src/App.jsx)

```javascript
import InvitationPage from './pages/InvitationPage';

// In routes:
<Route path="/" element={<InvitationPage config={config} />} />
```

---

## Phase 4: Countdown Timers (US2)

### useCountdown Hook (T026)

**src/hooks/useCountdown.js**
```javascript
import { useEffect, useState } from 'react';

export default function useCountdown(eventDateTime) {
  const [time, setTime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0, completed: false });

  useEffect(() => {
    const update = () => {
      const diff = new Date(eventDateTime).getTime() - Date.now();
      
      if (diff <= 0) {
        setTime({ days: 0, hours: 0, minutes: 0, seconds: 0, completed: true });
        return;
      }

      setTime({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000),
        completed: false,
      });
    };

    update();
    const interval = setInterval(update, 1000);
    window.addEventListener('focus', update);

    return () => {
      clearInterval(interval);
      window.removeEventListener('focus', update);
    };
  }, [eventDateTime]);

  return time;
}
```

### CountdownTimer Component (T027)

**src/components/CountdownTimer.jsx**
```javascript
import useCountdown from '../hooks/useCountdown';

export default function CountdownTimer({ eventDateTime }) {
  const { days, hours, minutes, seconds, completed } = useCountdown(eventDateTime);

  if (completed) {
    return (
      <div className="absolute top-4 right-4 bg-pastel-sage-200 text-pastel-charcoal px-3 py-1 rounded text-sm font-semibold">
        ✓ Event Completed
      </div>
    );
  }

  return (
    <div className="absolute top-4 right-4 bg-pastel-blush-200 text-pastel-charcoal px-3 py-1 rounded text-sm font-semibold">
      {days}d {String(hours).padStart(2, '0')}h {String(minutes).padStart(2, '0')}m {String(seconds).padStart(2, '0')}s
    </div>
  );
}
```

### Add to EventCard

In EventCard.jsx, add import and JSX:
```javascript
import CountdownTimer from './CountdownTimer';

// In the JSX (after event name):
<CountdownTimer eventDateTime={event.eventDateTime} />
```

---

## Phase 5: RSVP Submission (US3)

### useRSVP Hook (T037-T038)

**src/hooks/useRSVP.js**
```javascript
import { useState } from 'react';
import { submitRSVP, getRSVP } from '../services/api';

export default function useRSVP() {
  const [form, setForm] = useState({
    guestName: '',
    guestCode: '',
    invitationId: '',
    attendance: '',
    additionalGuestCount: 0,
    dietaryPreference: '',
    additionalGuestDetails: [],
    notes: '',
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [syncStatus, setSyncStatus] = useState(null);

  const validate = () => {
    const errs = {};
    if (!form.guestName.trim()) errs.guestName = 'Name required';
    if (form.guestName.trim().length < 2) errs.guestName = 'Min 2 characters';
    if (!form.attendance) errs.attendance = 'Attendance required';
    if ((form.attendance === 'yes' || form.attendance === 'maybe') && !form.dietaryPreference) {
      errs.dietaryPreference = 'Dietary preference required';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const submit = async () => {
    if (!validate()) return { success: false };

    setLoading(true);
    setSyncStatus('syncing');

    try {
      await submitRSVP(form);
      setSyncStatus('confirmed');
      return { success: true };
    } catch (error) {
      setSyncStatus('failed');
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  return {
    form,
    setForm,
    errors,
    loading,
    syncStatus,
    validate,
    submit,
  };
}
```

### RSVPForm Component (T039-T044)

**src/components/RSVPForm.jsx**
```javascript
import { useEffect } from 'react';
import useRSVP from '../hooks/useRSVP';

export default function RSVPForm({ config, onSuccess }) {
  const { form, setForm, errors, loading, syncStatus, submit } = useRSVP();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await submit();
    if (result.success) {
      onSuccess?.();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card max-w-2xl mx-auto space-y-6">
      <h2 className="text-3xl font-bold text-pastel-charcoal">RSVP</h2>

      {/* Guest Name */}
      <div>
        <label className="block text-pastel-charcoal font-semibold mb-2">Your Name *</label>
        <input
          type="text"
          value={form.guestName}
          onChange={(e) => setForm({ ...form, guestName: e.target.value })}
          className="input-field"
          placeholder="Full name"
        />
        {errors.guestName && <p className="error-message">{errors.guestName}</p>}
      </div>

      {/* Guest Code */}
      <div>
        <label className="block text-pastel-charcoal font-semibold mb-2">Your Code *</label>
        <input
          type="text"
          value={form.guestCode}
          onChange={(e) => setForm({ ...form, guestCode: e.target.value.toUpperCase() })}
          className="input-field"
          placeholder="From your invitation"
          maxLength="6"
        />
        <p className="text-sm text-pastel-warmGray mt-1">6-character code from your invitation</p>
      </div>

      {/* Attendance */}
      <div>
        <label className="block text-pastel-charcoal font-semibold mb-3">Will you attend? *</label>
        <div className="space-y-2">
          {['yes', 'maybe', 'no'].map((option) => (
            <label key={option} className="flex items-center">
              <input
                type="radio"
                name="attendance"
                value={option}
                checked={form.attendance === option}
                onChange={(e) => setForm({ ...form, attendance: e.target.value })}
                className="mr-3"
              />
              <span className="capitalize text-pastel-charcoal">
                {option === 'yes' ? 'Yes, I will attend' : option === 'no' ? 'No, I cannot attend' : 'Maybe'}
              </span>
            </label>
          ))}
        </div>
        {errors.attendance && <p className="error-message">{errors.attendance}</p>}
      </div>

      {/* Dietary Preference */}
      {(form.attendance === 'yes' || form.attendance === 'maybe') && (
        <div>
          <label className="block text-pastel-charcoal font-semibold mb-2">Dietary Preference *</label>
          <select
            value={form.dietaryPreference}
            onChange={(e) => setForm({ ...form, dietaryPreference: e.target.value })}
            className="input-field"
          >
            <option value="">Select...</option>
            {config?.events?.[0]?.dietaryOptionsAvailable?.map((opt) => (
              <option key={opt} value={opt}>
                {opt.charAt(0).toUpperCase() + opt.slice(1)}
              </option>
            ))}
          </select>
          {errors.dietaryPreference && <p className="error-message">{errors.dietaryPreference}</p>}
        </div>
      )}

      {/* Additional Guests */}
      <div>
        <label className="block text-pastel-charcoal font-semibold mb-2">Additional Guests</label>
        <input
          type="number"
          min="0"
          max="10"
          value={form.additionalGuestCount}
          onChange={(e) => {
            const count = parseInt(e.target.value) || 0;
            setForm({
              ...form,
              additionalGuestCount: count,
              additionalGuestDetails: Array(count).fill(null).map((_, i) => form.additionalGuestDetails[i] || {}),
            });
          }}
          className="input-field w-32"
        />
      </div>

      {/* Additional Guest Details */}
      {form.additionalGuestCount > 0 && (
        <div className="space-y-4 pl-4 border-l-4 border-pastel-blush-200">
          {Array(form.additionalGuestCount).fill(null).map((_, i) => (
            <div key={i} className="space-y-2">
              <input
                type="text"
                placeholder={`Guest ${i + 2} name`}
                value={form.additionalGuestDetails[i]?.name || ''}
                onChange={(e) => {
                  const details = [...form.additionalGuestDetails];
                  details[i] = { ...details[i], name: e.target.value };
                  setForm({ ...form, additionalGuestDetails: details });
                }}
                className="input-field"
              />
              <select
                value={form.additionalGuestDetails[i]?.dietaryPreference || ''}
                onChange={(e) => {
                  const details = [...form.additionalGuestDetails];
                  details[i] = { ...details[i], dietaryPreference: e.target.value };
                  setForm({ ...form, additionalGuestDetails: details });
                }}
                className="input-field"
              >
                <option value="">Dietary preference</option>
                {config?.events?.[0]?.dietaryOptionsAvailable?.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt.charAt(0).toUpperCase() + opt.slice(1)}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>
      )}

      {/* Notes */}
      <div>
        <label className="block text-pastel-charcoal font-semibold mb-2">Special Requests</label>
        <textarea
          value={form.notes}
          onChange={(e) => setForm({ ...form, notes: e.target.value })}
          className="input-field"
          placeholder="Any dietary restrictions or other notes..."
          rows="3"
          maxLength="500"
        />
      </div>

      {/* Sync Status */}
      {syncStatus && (
        <div className={`p-3 rounded text-sm ${syncStatus === 'confirmed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
          {syncStatus === 'confirmed' && '✓ RSVP Confirmed!'}
          {syncStatus === 'syncing' && 'Submitting...'}
          {syncStatus === 'failed' && 'Submission failed. Retrying...'}
        </div>
      )}

      {/* Submit Button */}
      <button
        type="submit"
        disabled={loading}
        className="btn-primary w-full"
      >
        {loading ? 'Submitting...' : 'Submit RSVP'}
      </button>
    </form>
  );
}
```

---

## 🚀 Backend Mock Setup (for testing)

Create **backend/server.js**:

```javascript
const express = require('express');
const fs = require('fs');
const app = express();

app.use(express.json());
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET,POST,PUT');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  next();
});

// Mock events
const events = [
  {
    id: 'evt-001',
    eventName: 'Wedding Ceremony',
    eventType: 'ceremony',
    eventDateTime: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    venue: 'Grand Hall, Mumbai',
    dressCode: 'Traditional attire',
    description: 'Sacred ceremony with family and close friends',
    imageUrl: 'https://via.placeholder.com/400x300?text=Ceremony',
    dietaryOptionsAvailable: ['vegetarian', 'vegan', 'non-vegetarian'],
    specialInstructions: 'Please arrive 15 minutes early',
  },
  {
    id: 'evt-002',
    eventName: 'Reception Dinner',
    eventType: 'reception',
    eventDateTime: new Date(Date.now() + 30.5 * 24 * 60 * 60 * 1000).toISOString(),
    venue: 'Hotel Grand, Mumbai',
    dressCode: 'Semi-formal',
    description: 'Dinner and celebration with extended guests',
    imageUrl: 'https://via.placeholder.com/400x300?text=Reception',
    dietaryOptionsAvailable: ['vegetarian', 'vegan', 'gluten-free', 'non-vegetarian'],
    specialInstructions: 'Valet parking available',
  },
];

// Routes
app.get('/api/events', (req, res) => {
  res.json({ success: true, events });
});

app.get('/api/config', (req, res) => {
  res.json({
    invitation: {
      coupleNames: 'Priya & Arjun',
      invitationTitle: 'Together at Last...',
      theme: 'modern',
      colors: { primary: '#F5D7D3', secondary: '#D4E4D4', accent: '#E6D9F0' },
      backgroundImage: 'https://via.placeholder.com/1200x400?text=Wedding',
    },
    events,
  });
});

app.post('/api/rsvp', (req, res) => {
  console.log('RSVP received:', req.body);
  res.json({ success: true, rsvpId: 'rsvp-' + Date.now() });
});

app.get('/api/rsvp', (req, res) => {
  const { guestCode, guestName } = req.query;
  res.json({
    success: true,
    rsvp: {
      guestName,
      guestCode,
      attendance: 'yes',
      dietaryPreference: 'vegetarian',
      additionalGuestCount: 0,
    },
  });
});

app.listen(3001, () => console.log('Backend running on :3001'));
```

Run with: `node backend/server.js`

---

## 📋 Remaining Phases (Quick Reference)

**Phase 6**: Enhanced event details with modal
**Phase 7**: RSVP retrieval and offline sync
**Phase 8**: WCAG accessibility, performance, documentation

Each builds incrementally on Phase 5. Happy coding! 🎉
