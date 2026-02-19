"use client";

import React, { createContext, useContext, useReducer } from "react";
// import { Booking } from "@/types";

import { Booking } from "../types";

interface BookingState {
  currentBooking: Partial<Booking> | null;
  bookings: Booking[];
  isLoading: boolean;
  error: string | null;
}

type BookingAction =
  | { type: "SET_CURRENT_BOOKING"; payload: Partial<Booking> }
  | { type: "ADD_BOOKING"; payload: Booking }
  | { type: "SET_LOADING"; payload: boolean }
  | { type: "SET_ERROR"; payload: string }
  | { type: "CLEAR_CURRENT_BOOKING" };

const initialState: BookingState = {
  currentBooking: null,
  bookings: [],
  isLoading: false,
  error: null,
};

function bookingReducer(
  state: BookingState,
  action: BookingAction,
): BookingState {
  switch (action.type) {
    case "SET_CURRENT_BOOKING":
      return {
        ...state,
        currentBooking: { ...state.currentBooking, ...action.payload },
      };
    case "ADD_BOOKING":
      return {
        ...state,
        bookings: [...state.bookings, action.payload],
        currentBooking: null,
      };
    case "SET_LOADING":
      return { ...state, isLoading: action.payload };
    case "SET_ERROR":
      return { ...state, error: action.payload };
    case "CLEAR_CURRENT_BOOKING":
      return { ...state, currentBooking: null };
    default:
      return state;
  }
}

interface BookingContextType extends BookingState {
  setCurrentBooking: (booking: Partial<Booking>) => void;
  addBooking: (booking: Booking) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string) => void;
  clearCurrentBooking: () => void;
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(bookingReducer, initialState);

  const setCurrentBooking = (booking: Partial<Booking>) => {
    dispatch({ type: "SET_CURRENT_BOOKING", payload: booking });
  };

  const addBooking = (booking: Booking) => {
    dispatch({ type: "ADD_BOOKING", payload: booking });
  };

  const setLoading = (loading: boolean) => {
    dispatch({ type: "SET_LOADING", payload: loading });
  };

  const setError = (error: string) => {
    dispatch({ type: "SET_ERROR", payload: error });
  };

  const clearCurrentBooking = () => {
    dispatch({ type: "CLEAR_CURRENT_BOOKING" });
  };

  return (
    <BookingContext.Provider
      value={{
        ...state,
        setCurrentBooking,
        addBooking,
        setLoading,
        setError,
        clearCurrentBooking,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const context = useContext(BookingContext);
  if (context === undefined) {
    throw new Error("useBooking must be used within a BookingProvider");
  }
  return context;
}
