import { useState } from 'react';
import { submitRSVP, getRSVP } from '../services/api';
import { saveDraft, getDraft, clearDraft, setOfflineSyncStatus } from '../services/storage';

const MAX_ADDITIONAL_GUESTS = 10;

export default function useRSVP() {
  const [formData, setFormData] = useState({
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
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [syncStatus, setSyncStatus] = useState(null);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.guestName.trim()) {
      newErrors.guestName = 'Guest name is required';
    } else if (formData.guestName.trim().length < 2) {
      newErrors.guestName = 'Guest name must be at least 2 characters';
    } else if (formData.guestName.trim().length > 100) {
      newErrors.guestName = 'Guest name must be less than 100 characters';
    }

    if (!formData.guestCode.trim()) {
      newErrors.guestCode = 'Guest code is required';
    } else if (formData.guestCode.trim().length !== 6) {
      newErrors.guestCode = 'Guest code must be 6 characters';
    }

    if (!formData.attendance) {
      newErrors.attendance = 'Please select your attendance';
    }

    if ((formData.attendance === 'yes' || formData.attendance === 'maybe') && !formData.dietaryPreference) {
      newErrors.dietaryPreference = 'Dietary preference is required when attending';
    }

    if (formData.additionalGuestCount < 0 || formData.additionalGuestCount > MAX_ADDITIONAL_GUESTS) {
      newErrors.additionalGuestCount = `Additional guests must be between 0 and ${MAX_ADDITIONAL_GUESTS}`;
    }

    if (formData.additionalGuestCount > 0) {
      if (!formData.additionalGuestDetails || formData.additionalGuestDetails.length !== formData.additionalGuestCount) {
        newErrors.additionalGuestDetails = 'Please provide details for all additional guests';
      } else {
        formData.additionalGuestDetails.forEach((guest, idx) => {
          if (!guest.name || guest.name.trim().length === 0) {
            newErrors[`guestName_${idx}`] = 'Guest name is required';
          }
          if (!guest.dietaryPreference) {
            newErrors[`guestDiet_${idx}`] = 'Dietary preference is required';
          }
        });
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const updateField = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
    if (errors[field]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const updateAdditionalGuests = (count) => {
    const newCount = Math.min(Math.max(0, count), MAX_ADDITIONAL_GUESTS);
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

  const submitForm = async () => {
    if (!validateForm()) {
      return { success: false, error: 'Please fix validation errors' };
    }

    setIsSubmitting(true);
    setSyncStatus('syncing');

    try {
      const response = await submitRSVP(formData);
      setSyncStatus('confirmed');
      clearDraft(formData.guestCode);
      setOfflineSyncStatus(formData.guestCode, 'confirmed');
      return { success: true, rsvpId: response.rsvpId };
    } catch (error) {
      console.error('RSVP submission failed:', error);
      saveDraft(formData.guestCode, formData);
      setSyncStatus('failed');
      setOfflineSyncStatus(formData.guestCode, 'pending');
      return { success: false, error: error.message };
    } finally {
      setIsSubmitting(false);
    }
  };

  const retrieveRSVP = async (guestCode, guestName) => {
    try {
      const rsvp = await getRSVP(guestCode, guestName);
      setFormData((prev) => ({
        ...prev,
        ...rsvp,
        additionalGuestDetails: rsvp.additionalGuestDetails || [],
      }));
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  return {
    formData,
    setFormData,
    errors,
    isSubmitting,
    syncStatus,
    setSyncStatus,
    updateField,
    updateAdditionalGuests,
    updateAdditionalGuestDetail,
    submitForm,
    retrieveRSVP,
    validateForm,
  };
}
