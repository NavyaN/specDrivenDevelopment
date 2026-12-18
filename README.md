# Wedding Invitation SPA 💒

Beautiful multi-event wedding invitation with RSVP collection, countdown timers, and guest management.

## Project Status

✅ **Phase 1 & 2 Complete**: Project initialized with foundational infrastructure
- React 18 + React Router + Tailwind CSS setup
- API client service with error handling
- localStorage utilities for draft management
- Error boundary & layout components
- Configuration loader for invitation data
- Pastel color theme configured

🚀 **Ready for Phase 3+**: User story implementation

## Quick Start

### 1. Setup Environment

```bash
# Navigate to project
cd wedding-invitation-app

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will run at `http://localhost:3000`

### 2. Backend API (Needed for Phase 3+)

Create a simple backend at `http://localhost:3001/api` with these endpoints:

**GET /events** - Returns all events
```json
{
  "success": true,
  "events": [
    {
      "id": "evt-001",
      "eventName": "Wedding Ceremony",
      "eventType": "ceremony",
      "eventDateTime": "2026-02-15T10:00:00Z",
      "venue": "Grand Hall, Mumbai",
      "dressCode": "Traditional attire",
      "description": "Sacred ceremony with family",
      "imageUrl": "https://...",
      "dietaryOptionsAvailable": ["vegetarian", "vegan", "non-vegetarian"]
    }
  ]
}
```

**POST /rsvp** - Submit RSVP
```json
{
  "invitationId": "inv-001",
  "guestCode": "K9M2L7",
  "guestName": "Priya Sharma",
  "attendance": "yes",
  "additionalGuestCount": 1,
  "dietaryPreference": "vegetarian",
  "additionalGuestDetails": [{"name": "...", "dietaryPreference": "..."}]
}
```

**GET /rsvp** - Retrieve RSVP by code+name
**GET /config** - Return invitation config

See `/specs/001-multi-event-invitation/contracts/` for full API specs.

### 3. Environment Variables

```bash
# .env
VITE_API_BASE_URL=http://localhost:3001/api
VITE_GUEST_CODE_MAX_ATTEMPTS=3
VITE_GUEST_CODE_LOCKOUT_DURATION=60000
```

## Development Commands

```bash
npm run dev          # Start dev server
npm run build        # Build for production
npm run preview      # Preview production build
npm run test         # Run tests
npm run test:watch   # Run tests in watch mode
npm run e2e          # Run Playwright tests
npm run lint         # Check code quality
npm run format       # Format code with Prettier
```

## Project Structure

```
src/
├── components/          # React components
│   ├── ErrorBoundary.jsx
│   ├── Layout.jsx
│   ├── EventCard.jsx    # TODO: Phase 3
│   ├── CountdownTimer.jsx # TODO: Phase 4
│   └── RSVPForm.jsx     # TODO: Phase 5
├── pages/               # Page components
│   ├── InvitationPage.jsx # TODO: Phase 3
│   └── RSVPPage.jsx     # TODO: Phase 5
├── services/            # API & storage services
│   ├── api.js          # ✅ Complete
│   ├── storage.js      # ✅ Complete
│   └── configLoader.js # ✅ Complete
├── hooks/               # Custom React hooks
│   ├── useCountdown.js # TODO: Phase 4
│   └── useRSVP.js      # TODO: Phase 5
├── styles/              # CSS/Tailwind
│   └── theme.css       # ✅ Pastel colors
├── App.jsx             # ✅ Root component
└── index.jsx           # ✅ Entry point

tests/
├── setup.js            # ✅ Test configuration
├── unit/               # Unit tests (TODO)
├── component/          # Component tests (TODO)
├── integration/        # Integration tests (TODO)
└── e2e/                # E2E tests (TODO)
```

## Implementation Roadmap

### Phase 1-2: ✅ DONE
- Project setup (Vite, React, Tailwind)
- Foundational services (API, storage, config)
- Shared components (ErrorBoundary, Layout)

### Phase 3: View Events (US1)
- [ ] EventCard component
- [ ] EventList component
- [ ] InvitationHeader component
- [ ] InvitationPage integration
- [ ] Responsive mobile styles
- [ ] Image fallback handling
- [ ] E2E tests

**Timeline**: 3-4 days | **MVP Critical**

### Phase 4: Countdown Timers (US2)
- [ ] useCountdown hook
- [ ] CountdownTimer component
- [ ] Real-time updates
- [ ] Past event handling
- [ ] Focus recalibration
- [ ] Unit & E2E tests

**Timeline**: 2-3 days | **MVP Critical**

### Phase 5: RSVP Submission (US3)
- [ ] useRSVP hook with validation
- [ ] RSVPForm component
- [ ] Dynamic additional guests UI
- [ ] Error display
- [ ] Success confirmation
- [ ] API integration
- [ ] Integration tests

**Timeline**: 3-4 days | **MVP Critical**

### Phase 6: Custom Event Details (US4)
- [ ] Enhanced EventCard with event-specific messaging
- [ ] EventDetailsModal component
- [ ] Venue/coordinates display
- [ ] Dress code badge
- [ ] Special instructions section

**Timeline**: 1-2 weeks (after Phase 5)

### Phase 7: Data Persistence (US5)
- [ ] RSVP retrieval by code+name
- [ ] Offline sync with exponential backoff
- [ ] localStorage draft management
- [ ] Sync status indicator

**Timeline**: 1-2 weeks (needs backend ready)

### Phase 8: Polish
- [ ] WCAG accessibility audit
- [ ] Performance optimization
- [ ] Code cleanup
- [ ] Documentation

---

## See Also

- **Specification**: `/specs/001-multi-event-invitation/spec.md`
- **Implementation Plan**: `/specs/001-multi-event-invitation/plan.md`
- **Task List**: `/specs/001-multi-event-invitation/tasks.md`
- **Data Model**: `/specs/001-multi-event-invitation/data-model.md`
- **API Contracts**: `/specs/001-multi-event-invitation/contracts/`

---

Generated by Claude Code | Spec-Driven Development
