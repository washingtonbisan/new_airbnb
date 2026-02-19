"use client";

import React, { useState } from "react";
import {
  format,
  addMonths,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  isSameMonth,
  isSameDay,
  isBefore,
  startOfDay,
} from "date-fns";
import { IoChevronBack, IoChevronForward } from "react-icons/io5";

interface DatePickerProps {
  selectedStartDate: Date | null;
  selectedEndDate: Date | null;
  onSelectStartDate: (date: Date) => void;
  onSelectEndDate: (date: Date | null) => void;
  minDate?: Date;
}

const DatePicker: React.FC<DatePickerProps> = ({
  selectedStartDate,
  selectedEndDate,
  onSelectStartDate,
  onSelectEndDate,
  minDate = startOfDay(new Date()),
}) => {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
  const prevMonth = () => setCurrentMonth(addMonths(currentMonth, -1));

  const getDaysInMonth = (date: Date) => {
    const start = startOfMonth(date);
    const end = endOfMonth(date);
    return eachDayOfInterval({ start, end });
  };

  const handleDateClick = (date: Date) => {
    if (!selectedStartDate || (selectedStartDate && selectedEndDate)) {
      onSelectStartDate(date);
      onSelectEndDate(null);
    } else if (selectedStartDate && !selectedEndDate) {
      if (isBefore(date, selectedStartDate)) {
        onSelectStartDate(date);
      } else {
        onSelectEndDate(date);
      }
    }
  };

  const isDateInRange = (date: Date) => {
    if (!selectedStartDate || !selectedEndDate) return false;
    return date > selectedStartDate && date < selectedEndDate;
  };

  const isDateSelected = (date: Date) => {
    return (
      (selectedStartDate && isSameDay(date, selectedStartDate)) ||
      (selectedEndDate && isSameDay(date, selectedEndDate))
    );
  };

  const renderMonth = (monthDate: Date) => {
    const days = getDaysInMonth(monthDate);
    const monthStart = startOfMonth(monthDate);
    const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

    return (
      <div className="w-full">
        <div className="text-center font-semibold mb-4">
          {format(monthDate, "MMMM yyyy")}
        </div>

        <div className="grid grid-cols-7 gap-1 mb-2">
          {weekDays.map((day) => (
            <div key={day} className="text-center text-xs text-gray-500">
              {day}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1">
          {/* Empty cells for days before month starts */}
          {[...Array(monthStart.getDay())].map((_, i) => (
            <div key={`empty-${i}`} className="p-2" />
          ))}

          {days.map((day) => {
            const isDisabled = isBefore(day, minDate);
            const isSelected = isDateSelected(day);
            const isInRange = isDateInRange(day);
            const isStart =
              selectedStartDate && isSameDay(day, selectedStartDate);
            const isEnd = selectedEndDate && isSameDay(day, selectedEndDate);

            return (
              <button
                key={day.toString()}
                onClick={() => !isDisabled && handleDateClick(day)}
                disabled={isDisabled}
                className={`
                  p-2 text-sm rounded-lg transition-colors
                  ${isDisabled ? "text-gray-300 cursor-not-allowed" : "hover:bg-gray-100"}
                  ${isSelected ? "bg-airbnb text-white hover:bg-airbnb-dark" : ""}
                  ${isInRange && !isSelected ? "bg-airbnb-light" : ""}
                  ${isStart ? "rounded-r-none" : ""}
                  ${isEnd ? "rounded-l-none" : ""}
                `}
              >
                {format(day, "d")}
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={prevMonth}
          className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"
        >
          <IoChevronBack size={20} />
        </button>
        <button
          onClick={nextMonth}
          className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"
        >
          <IoChevronForward size={20} />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {renderMonth(currentMonth)}
        {renderMonth(addMonths(currentMonth, 1))}
      </div>

      {/* Selected dates display */}
      {(selectedStartDate || selectedEndDate) && (
        <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {selectedStartDate && (
              <>Check-in: {format(selectedStartDate, "MMM dd, yyyy")}</>
            )}
            {selectedEndDate && (
              <> · Check-out: {format(selectedEndDate, "MMM dd, yyyy")}</>
            )}
          </p>
        </div>
      )}
    </div>
  );
};

export default DatePicker;
