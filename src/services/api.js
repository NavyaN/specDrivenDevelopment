import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Error handling middleware
apiClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message = error.response?.data?.error || error.message || 'API request failed';
    console.error('API Error:', message);
    throw new Error(message);
  }
);

// Public Events Endpoint
export const getEvents = async () => {
  try {
    const response = await apiClient.get('/events');
    return response.events || [];
  } catch (error) {
    console.error('Failed to fetch events:', error);
    throw error;
  }
};

// Submit Attendance
export const submitAttendance = async (attendanceData) => {
  try {
    const response = await apiClient.post('/attendance', attendanceData);
    return response;
  } catch (error) {
    console.error('Failed to submit attendance:', error);
    throw error;
  }
};

// Get Attendance Count
export const getAttendanceCount = async () => {
  try {
    const response = await apiClient.get('/attendance/count');
    return response.totalCount || 0;
  } catch (error) {
    console.error('Failed to fetch attendance count:', error);
    throw error;
  }
};

// Get All Attendees (Admin)
export const getAllAttendees = async () => {
  try {
    const response = await apiClient.get('/attendance/list');
    return response.attendees || [];
  } catch (error) {
    console.error('Failed to fetch attendees:', error);
    throw error;
  }
};

// Submit RSVP with per-event attendance
export const submitRSVP = async (rsvpData) => {
  try {
    const response = await apiClient.post('/rsvp', rsvpData);
    return response;
  } catch (error) {
    console.error('Failed to submit RSVP:', error);
    throw error;
  }
};

// Get RSVP by guest code and name
export const getRSVP = async (guestCode, guestName) => {
  try {
    const response = await apiClient.get(`/rsvp/${guestCode}`, {
      params: { name: guestName },
    });
    return response;
  } catch (error) {
    console.error('Failed to fetch RSVP:', error);
    throw error;
  }
};

export default apiClient;
