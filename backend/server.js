import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

// CORS middleware
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.sendStatus(200);
  next();
});

// Allow DELETE method
app.use(express.text());
app.use(express.raw());

// Ensure data directory exists
const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// Mock events
const events = [
  {
    id: 'evt-001',
    eventName: 'Engagement',
    eventType: 'engagement',
    eventDateTime: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString(),
    venue: 'Grand Hall, 123 Main Street, Dallas, TX 75201',
    venueCoordinates: { lat: 32.7767, lng: -96.7970 },
    dressCode: 'Semi-formal',
    description: 'Join us as we celebrate the beginning of our journey together! An intimate gathering with close family and friends.',
    imageUrl: '/images/engagement.jpg',
    dietaryOptionsAvailable: ['vegetarian', 'vegan', 'non-vegetarian'],
    specialInstructions: 'Please arrive by 6 PM. Light refreshments will be served.',
  },
  {
    id: 'evt-002',
    eventName: 'Pasupu',
    eventType: 'pasupu',
    eventDateTime: new Date(Date.now() + 24 * 24 * 60 * 60 * 1000).toISOString(),
    venue: 'Uptown Venue, 2500 McKinney Avenue, Dallas, TX 75201',
    venueCoordinates: { lat: 32.8098, lng: -96.8042 },
    dressCode: 'Yellow traditional attire',
    description: 'A vibrant celebration of Pasupu (turmeric and rice) ritual. Join us for this auspicious ceremonial gathering with family and friends.',
    imageUrl: '/images/pasupu.jpg',
    dietaryOptionsAvailable: ['vegetarian', 'vegan', 'gluten-free', 'non-vegetarian'],
    specialInstructions: 'Please wear yellow or bright colors. Traditional Pasupu will be distributed.',
  },
  {
    id: 'evt-003',
    eventName: 'Mehendi',
    eventType: 'mehendi',
    eventDateTime: new Date(Date.now() + 27 * 24 * 60 * 60 * 1000).toISOString(),
    venue: 'Palladium Ballroom, 1650 S Westmoreland Road, Dallas, TX 75211',
    venueCoordinates: { lat: 32.7756, lng: -96.8063 },
    dressCode: 'Colorful traditional attire',
    description: 'A festive gathering where women apply beautiful henna and celebrate with music and dance. Come join us for a memorable evening!',
    imageUrl: '/images/mehendi.jpg',
    dietaryOptionsAvailable: ['vegetarian', 'vegan', 'non-vegetarian'],
    specialInstructions: 'Henna artist will be available. Come early for the best designs!',
  },
  {
    id: 'evt-004',
    eventName: 'Pellikuthuru & Pellikoduku',
    eventType: 'pellikuthuru',
    eventDateTime: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    venue: 'Fairmont Hotel, 1717 N Akard Street, Dallas, TX 75201',
    venueCoordinates: { lat: 32.7850, lng: -96.8019 },
    dressCode: 'Traditional yellow attire',
    description: 'A joyful post-wedding celebration where the bride and groom are welcomed with blessings and gifts. Join us for this auspicious ceremonial gathering!',
    imageUrl: '/images/pellikuthuru.jpg',
    dietaryOptionsAvailable: ['vegetarian', 'vegan', 'non-vegetarian'],
    specialInstructions: 'Traditional attire encouraged. Light refreshments and blessings will be shared.',
  },
  {
    id: 'evt-005',
    eventName: 'Wedding Ceremony',
    eventType: 'ceremony',
    eventDateTime: new Date(Date.now() + 32 * 24 * 60 * 60 * 1000).toISOString(),
    venue: 'Fairmont Hotel, 1717 N Akard Street, Dallas, TX 75201',
    venueCoordinates: { lat: 32.7850, lng: -96.8019 },
    dressCode: 'Traditional attire (Saree/Lehenga/Suit)',
    description: 'The sacred moment where two souls become one! Join us for the most important day of our lives as we exchange vows.',
    imageUrl: '/images/wedding.jpg',
    dietaryOptionsAvailable: ['vegetarian', 'vegan', 'non-vegetarian'],
    specialInstructions: 'Please arrive 15 minutes early. Photography will begin 30 minutes before the ceremony.',
  },
  {
    id: 'evt-006',
    eventName: 'Sri Satyanarayana Swamy Vratham',
    eventType: 'vratham',
    eventDateTime: new Date(Date.now() + 34 * 24 * 60 * 60 * 1000).toISOString(),
    venue: 'Fairmont Hotel, 1717 N Akard Street, Dallas, TX 75201',
    venueCoordinates: { lat: 32.7850, lng: -96.8019 },
    dressCode: 'Traditional attire',
    description: 'A sacred spiritual ceremony to invoke blessings from Lord Satyanarayana. Join us for this auspicious religious observance as we seek prosperity and happiness for our new life together.',
    imageUrl: '/images/vratham.jpg',
    dietaryOptionsAvailable: ['vegetarian', 'vegan', 'non-vegetarian'],
    specialInstructions: 'Traditional prasadam will be distributed. Please remove shoes before entering the prayer area.',
  },
];

// Mock config
const config = {
  invitation: {
    coupleNames: 'Navya & Vamsi',
    invitationTitle: 'Many hands, many hearts, one beautiful beginning',
    theme: 'modern',
    colors: {
      primary: '#D4845C',
      secondary: '#8B4513',
      accent: '#DAA520',
    },
    backgroundImage: '/images/banner.jpg',
    rsvpDeadline: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000).toISOString(),
  },
  events,
};

// Attendance storage
const attendees = [];

// Routes
app.get('/api/events', (req, res) => {
  res.json({ success: true, events });
});

app.get('/api/config', (req, res) => {
  res.json(config);
});

// Submit Attendance
app.post('/api/attendance', (req, res) => {
  const { name, attending, additionalGuests } = req.body;

  if (!name) {
    return res.status(400).json({ success: false, error: 'Name is required' });
  }

  if (attending === undefined) {
    return res.status(400).json({ success: false, error: 'Attendance status is required' });
  }

  const normalizedName = name.toLowerCase().trim();
  const existingIndex = attendees.findIndex(a => a.name.toLowerCase().trim() === normalizedName);

  const attendeeData = {
    name,
    attending,
    additionalGuests: attending ? (additionalGuests || 0) : 0,
    totalGuests: attending ? (additionalGuests || 0) + 1 : 0,
    updatedAt: new Date().toISOString(),
  };

  if (existingIndex !== -1) {
    // Update existing record
    attendees[existingIndex] = {
      ...attendees[existingIndex],
      ...attendeeData,
    };
    console.log(`✓ RSVP updated from ${name}`);
    res.json({ success: true, message: 'RSVP updated successfully' });
  } else {
    // Create new record
    const attendeeId = `attendee-${Date.now()}`;
    attendees.push({
      id: attendeeId,
      ...attendeeData,
      submittedAt: new Date().toISOString(),
    });
    console.log(`✓ RSVP received from ${name}`);
    res.status(201).json({ success: true, attendeeId, message: 'RSVP submitted successfully' });
  }
});

// Get Attendance Count
app.get('/api/attendance/count', (req, res) => {
  const totalCount = attendees.reduce((sum, attendee) => {
    return sum + (attendee.attending ? attendee.totalGuests : 0);
  }, 0);

  res.json({ success: true, totalCount });
});

// Get All Attendees (Admin)
app.get('/api/attendance/list', (req, res) => {
  const attendingList = attendees.filter(a => a.attending);
  res.json({ success: true, attendees: attendingList, total: attendingList.length });
});

// Clear All Attendees (Admin)
app.delete('/api/attendance/clear', (req, res) => {
  const count = attendees.length;
  attendees.length = 0;
  console.log(`✓ Cleared ${count} attendees`);
  res.json({ success: true, message: `Cleared ${count} attendees`, cleared: count });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`\n✨ Wedding Invitation Backend running on http://localhost:${PORT}`);
  console.log(`📍 API endpoints:`);
  console.log(`   GET  /api/events    - Get all events`);
  console.log(`   GET  /api/config    - Get invitation config`);
  console.log(`   POST /api/rsvp      - Submit RSVP`);
  console.log(`   GET  /api/rsvp      - Retrieve RSVP by code+name`);
  console.log(`   GET  /api/admin/rsvps - Get all RSVPs\n`);
});
