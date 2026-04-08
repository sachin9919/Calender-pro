'use client';

import React from 'react';

interface CalendarHeaderProps {
    theme: 'light' | 'dark';
}

export default function CalendarHeader({ theme }: CalendarHeaderProps) {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    return (
        <div className="grid grid-cols-7 gap-2 mb-4">
            {days.map((day) => (
                <div
                    key={day}
                    className={`p-2 text-center font-bold text-sm rounded-lg ${theme === 'dark'
                            ? 'bg-gray-700 text-gray-200'
                            : 'bg-gray-100 text-gray-700'
                        }`}
                >
                    {day}
                </div>
            ))}
        </div>
    );
}
