import { useState, useCallback } from "react";
import { Booking } from "../types";

interface BookingFormState {
  checkIn: Date | null;
  checkOut: Date | null;
  guests: number;
  propertyId: string;
}

interface ValidationErrors {
  checkIn?: string;
  checkOut?: string;
  guests?: string;
}

// Keys that can have errors
type ErrorFields = keyof ValidationErrors;

export function useBookingForm(initialState: Partial<BookingFormState> = {}) {
  const [formState, setFormState] = useState<BookingFormState>({
    checkIn: null,
    checkOut: null,
    guests: 1,
    propertyId: "",
    ...initialState,
  });

  const [errors, setErrors] = useState<ValidationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Validation function
  const validate = useCallback((): boolean => {
    const newErrors: ValidationErrors = {};

    if (!formState.checkIn) newErrors.checkIn = "Check-in date is required";
    if (!formState.checkOut) newErrors.checkOut = "Check-out date is required";

    if (formState.checkIn && formState.checkOut) {
      if (formState.checkOut <= formState.checkIn) {
        newErrors.checkOut = "Check-out must be after check-in";
      }
    }

    if (formState.guests < 1) newErrors.guests = "At least 1 guest is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formState]);

  // Fully type-safe updateField
  const updateField = useCallback(
    <K extends keyof BookingFormState>(
      field: K,
      value: BookingFormState[K],
    ) => {
      // Update form state
      setFormState((prev) => ({ ...prev, [field]: value }));

      // Only clear errors for fields that exist in ValidationErrors
      if (field in errors && errors[field as ErrorFields]) {
        setErrors((prev) => ({ ...prev, [field as ErrorFields]: undefined }));
      }
    },
    [errors],
  );

  // Submit function
  const submit = useCallback(async (): Promise<boolean> => {
    if (!validate()) return false;

    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      console.log("Booking submitted:", formState);
      return true;
    } catch (error) {
      console.error("Booking submission failed:", error);
      return false;
    } finally {
      setIsSubmitting(false);
    }
  }, [formState, validate]);

  // Reset function
  const reset = useCallback(() => {
    setFormState({
      checkIn: null,
      checkOut: null,
      guests: 1,
      propertyId: "",
    });
    setErrors({});
    setIsSubmitting(false);
  }, []);

  return {
    formState,
    errors,
    isSubmitting,
    updateField,
    submit,
    reset,
  };
}
