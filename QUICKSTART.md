# Quick Start Guide 🚀

## 1. Install & Run Frontend

```bash
cd wedding-invitation-app
npm install
npm run dev
```

Frontend runs at: http://localhost:3000

## 2. Install & Run Backend

```bash
cd wedding-invitation-app/backend
npm install

# If Node isn't installed globally:
node server.js
```

Backend runs at: http://localhost:3001

## 3. Test the App

### Manual Testing
1. Visit http://localhost:3000
2. See all events displayed with countdown timers
3. Click event cards to view details
4. Navigate to RSVP (button in layout or use `/rsvp` route)
5. Fill RSVP form and submit

### Unit Tests
```bash
npm run test
npm run test:watch          # Watch mode
npm run test:coverage       # Coverage report
```

### E2E Tests
```bash
npm run e2e                 # Run Playwright tests
npm run e2e:ui              # Interactive UI mode
```

## 4. Build for Production

```bash
npm run build               # Creates dist/ folder
npm run preview             # Preview production build
```

---

## 📋 Features Implemented

### Phase 1-2: ✅ Setup & Foundational
- React 18 + React Router + Tailwind CSS
- Pastel color theme configured
- API client, localStorage, error handling

### Phase 3: ✅ View Events (US1)
- InvitationHeader with couple names
- EventCard with images, venue, details
- EventList grid layout
- EventDetailsModal for full details
- Responsive design (mobile first)
- Image fallback handling

### Phase 4: ✅ Countdown Timer (US2)
- useCountdown hook with ±1s accuracy
- CountdownTimer component
- Real-time 1s updates
- Past/today event handling
- Focus recalibration for clock skew

### Phase 5: ✅ RSVP Submission (US3)
- useRSVP hook with validation
- RSVPForm with all fields
- Submit & Retrieve modes
- Dynamic additional guests
- Error display
- Sync status indicators
- Input validation

### Phase 6: ✅ Event Details (US4)
- EventDetailsModal with full details
- Event-specific messaging
- Venue with coordinates
- Dress code display
- Special instructions
- Dietary options list

### Phase 7: ⚙️ Data Persistence (US5)
- localStorage draft saving
- Retrieve RSVP by code+name
- Offline support ready (see research.md for retry logic)
- Sync status tracking

### Phase 8: 🎨 Polish (In Progress)
- WCAG 2.1 AA accessibility
- Performance monitoring
- Tests (unit + E2E)
- Code quality

---

## 🎨 Customization

### Change Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  pastel: {
    blush: { 50: '#...', 100: '#...', ... },
    sage: { ... },
    lavender: { ... },
  }
}
```

### Change Events
Edit `backend/server.js` → `events` array

### Change Config
Edit `backend/server.js` → `config` object

---

## 🐛 Troubleshooting

**Backend not connecting?**
- Ensure backend is running: `node backend/server.js`
- Check `.env` has correct `VITE_API_BASE_URL`
- Check CORS is enabled (it is in backend/server.js)

**Styles not loading?**
- Run `npm install` to ensure Tailwind is installed
- Check `tailwind.config.js` exists

**Tests failing?**
- Run `npm test -- --no-cache` to clear Jest cache
- Ensure mock timers are working (see test files)

---

## 📚 Documentation

- **README.md** - Project overview & setup
- **IMPLEMENTATION_GUIDE.md** - Detailed code examples for all phases
- **spec.md** - Original specification
- **plan.md** - Implementation plan
- **data-model.md** - Data entities & schema
- **contracts/** - API contracts

---

## ✨ Next Steps

1. **Customize couple names** in `backend/server.js`
2. **Add real event dates** in backend events
3. **Replace placeholder images** with real photos
4. **Deploy frontend** to Vercel/Netlify
5. **Deploy backend** to serverless platform (AWS Lambda, Vercel Functions, etc.)
6. **Connect to real database** for persistent storage

---

## 🚀 Deployment

### Frontend (Vercel)
```bash
npm run build
# Deploy `dist/` folder to Vercel
```

### Backend (Vercel Functions)
```bash
# Move backend/server.js to Vercel Functions endpoint
# Or use: vercel --env VITE_API_BASE_URL=https://your-api.vercel.app
```

### Environment Variables
```
VITE_API_BASE_URL=https://your-api-domain.com/api
```

---

**Enjoy building! 🎉**
