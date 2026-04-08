'use client';

import React from 'react';
import { isSameDay, isBetweenDates, isToday, isHoliday, Holiday } from '@/utils/dateHelpers';

interface CalendarGridProps {
    currentDate: Date;
    dateRange: {
        start: Date | null;
        end: Date | null;
    };
    onDateSelect: (day: number) => void;
    daysInMonth: number;
    firstDay: number;
    holidays: Holiday[];
    theme: 'light' | 'dark';
}

export default function CalendarGrid({
    currentDate,
    dateRange,
    onDateSelect,
    daysInMonth,
    firstDay,
    holidays,
    theme,
}: CalendarGridProps) {
    const days: (number | null)[] = [];

    // Add empty cells for days before month starts
    for (let i = 0; i < firstDay; i++) {
        days.push(null);
    }

    // Add days of the month
    for (let i = 1; i <= daysInMonth; i++) {
        days.push(i);
    }

    // Add empty cells to complete the grid
    while (days.length % 7 !== 0) {
        days.push(null);
    }

    return (
        <div className="grid grid-cols-7 gap-2">
            {days.map((day, index) => {
                if (day === null) {
                    return (
                        <div
                            key={`empty-${index}`}
                            className={`p-2 text-center rounded-lg ${theme === 'dark' ? 'bg-gray-700/30' : 'bg-gray-50'
                                }`}
                        />
                    );
                }

                const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
                const holiday = isHoliday(date, holidays);
                const isCurrentDay = isToday(date);
                const isStart = dateRange.start && isSameDay(date, dateRange.start);
                const isEnd = dateRange.end && isSameDay(date, dateRange.end);
                const isInRange =
                    dateRange.start &&
                    dateRange.end &&
                    isBetweenDates(date, dateRange.start, dateRange.end);

                return (
                    <button
                        key={day}
                        onClick={() => onDateSelect(day)}
                        className={`
              p-2 text-center rounded-lg font-semibold text-sm transition-all duration-200
              relative overflow-hidden
              ${isStart || isEnd
                                ? 'bg-blue-600 text-white ring-2 ring-blue-400 scale-105'
                                : isInRange
                                    ? `${theme === 'dark' ? 'bg-blue-800/50 text-blue-100' : 'bg-blue-100 text-blue-900'}`
                                    : isCurrentDay
                                        ? `${theme === 'dark' ? 'bg-green-900/50 text-green-300 ring-1 ring-green-700' : 'bg-green-100 text-green-900 ring-1 ring-green-300'}`
                                        : `${theme === 'dark'
                                            ? 'bg-gray-700 text-gray-200 hover:bg-gray-600'
                                            : 'bg-white text-gray-900 hover:bg-gray-50 border border-gray-200'
                                        }`
                            }
              ${!isStart && !isEnd && !isInRange && !isCurrentDay ? 'cursor-pointer hover:scale-105' : ''}
              group
            `}
                        title={holiday ? `Holiday: ${holiday.name}` : ''}
                    >
                        {/* Holiday indicator */}
                        {holiday && (
                            <div className="absolute top-0 right-0 w-1.5 h-1.5 bg-red-500 rounded-full ring-1 ring-red-400" />
                        )}

                        {day}

                        {/* Tooltip for holidays */}
                        {holiday && (
                            <div className={`
                absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 
                px-2 py-1 text-xs rounded whitespace-nowrap opacity-0 group-hover:opacity-100 
                transition-opacity duration-200 pointer-events-none
                ${theme === 'dark'
                                    ? 'bg-red-900 text-red-100'
                                    : 'bg-red-100 text-red-900'
                                }
              `}>
                                {holiday.name}
                            </div>
                        )}
                    </button>
                );
            })}
        </div>
    );
}
