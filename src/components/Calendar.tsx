'use client';

import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, RotateCcw, Download, Moon, Sun, Calendar as CalendarIcon } from 'lucide-react';
import CalendarGrid from './CalendarGrid';
import CalendarHeader from './CalendarHeader';
import HeroImage from './HeroImage';
import NotesSection from './NotesSection';
import {
    getMonthName,
    getDaysInMonth,
    getFirstDayOfMonth,
    formatDateISO,
    parseISO,
    getUSHolidays,
} from '@/utils/dateHelpers';
import { getCalendarData, saveCalendarData, exportCalendarAsCSV } from '@/utils/storage';

export interface DateRange {
    start: Date | null;
    end: Date | null;
}

export default function Calendar() {
    const [currentDate, setCurrentDate] = useState(new Date());
    const [dateRange, setDateRange] = useState<DateRange>({ start: null, end: null });
    const [notes, setNotes] = useState('');
    const [theme, setTheme] = useState<'light' | 'dark'>('light');
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
        const savedData = getCalendarData();

        if (savedData.startDate) {
            setDateRange({
                start: parseISO(savedData.startDate),
                end: savedData.endDate ? parseISO(savedData.endDate) : null,
            });
        }

        setNotes(savedData.notes);
    }, []);

    useEffect(() => {
        if (!isClient) return;

        const data = {
            startDate: dateRange.start ? formatDateISO(dateRange.start) : null,
            endDate: dateRange.end ? formatDateISO(dateRange.end) : null,
            notes,
            selectedDates: [],
        };

        saveCalendarData(data);
    }, [dateRange, notes, isClient]);

    const handleDateSelect = (day: number) => {
        const selectedDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);

        if (!dateRange.start) {
            setDateRange({ start: selectedDate, end: null });
        } else if (!dateRange.end) {
            if (selectedDate < dateRange.start) {
                setDateRange({ start: selectedDate, end: dateRange.start });
            } else if (selectedDate.getTime() === dateRange.start.getTime()) {
                setDateRange({ start: null, end: null });
            } else {
                setDateRange({ start: dateRange.start, end: selectedDate });
            }
        } else {
            if (selectedDate.getTime() === dateRange.start.getTime() ||
                selectedDate.getTime() === dateRange.end.getTime()) {
                setDateRange({ start: null, end: null });
            } else {
                setDateRange({ start: selectedDate, end: null });
            }
        }
    };

    const handlePreviousMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
    };

    const handleNextMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
    };

    const handleToday = () => {
        setCurrentDate(new Date());
    };

    const handleReset = () => {
        setDateRange({ start: null, end: null });
        setNotes('');
    };

    const handleExport = () => {
        const csv = exportCalendarAsCSV();
        const element = document.createElement('a');
        element.setAttribute('href', 'data:text/csv;charset=utf-8,' + encodeURIComponent(csv));
        element.setAttribute('download', `calendar-${currentDate.getFullYear()}-${currentDate.getMonth() + 1}.csv`);
        element.style.display = 'none';
        document.body.appendChild(element);
        element.click();
        document.body.removeChild(element);
    };

    const toggleTheme = () => {
        setTheme(theme === 'light' ? 'dark' : 'light');
    };

    if (!isClient) {
        return <div className="animate-pulse h-screen bg-gradient-to-br from-purple-900 to-indigo-900" />;
    }

    const daysInMonth = getDaysInMonth(currentDate);
    const firstDay = getFirstDayOfMonth(currentDate);
    const holidays = getUSHolidays(currentDate.getFullYear());

    return (
        <div className={`min-h-screen transition-colors duration-500 ${theme === 'dark'
            ? 'bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900'
            : 'bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50'
            }`}>
            {/* Animated Background Elements */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className={`absolute top-20 right-10 w-72 h-72 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse-soft ${theme === 'dark' ? 'bg-purple-500' : 'bg-purple-400'
                    }`} />
                <div className={`absolute bottom-20 left-10 w-96 h-96 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse-soft ${theme === 'dark' ? 'bg-indigo-500' : 'bg-indigo-400'
                    }`} style={{ animationDelay: '2s' }} />
            </div>

            {/* Header */}
            <header className={`relative z-40 backdrop-blur-xl ${theme === 'dark'
                ? 'bg-slate-900/40 border-purple-500/10'
                : 'bg-white/40 border-purple-200/20'
                } border-b sticky top-0 transition-all duration-300`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className={`p-2.5 rounded-xl backdrop-blur-sm ${theme === 'dark'
                                ? 'bg-gradient-to-br from-purple-600 to-indigo-600'
                                : 'bg-gradient-to-br from-purple-500 to-indigo-500'
                                }`}>
                                <CalendarIcon size={24} className="text-white" />
                            </div>
                            <div>
                                <h1 className={`text-2xl sm:text-3xl font-bold bg-gradient-to-r ${theme === 'dark'
                                    ? 'from-purple-300 to-indigo-300'
                                    : 'from-purple-600 to-indigo-600'
                                    } bg-clip-text text-transparent`}>
                                    CalendarPro
                                </h1>
                                <p className={`text-xs ${theme === 'dark' ? 'text-purple-300/60' : 'text-purple-600/60'
                                    }`}>Organize your time beautifully</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-2">
                            <button
                                onClick={toggleTheme}
                                className={`p-2 rounded-xl backdrop-blur-sm transition-all hover:scale-110 ${theme === 'dark'
                                    ? 'bg-yellow-500/20 hover:bg-yellow-500/30 text-yellow-300'
                                    : 'bg-purple-600/10 hover:bg-purple-600/20 text-purple-600'
                                    }`}
                                title="Toggle theme"
                            >
                                {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
                            </button>

                            <button
                                onClick={handleExport}
                                className={`p-2 rounded-xl backdrop-blur-sm transition-all hover:scale-110 hidden sm:block ${theme === 'dark'
                                    ? 'bg-indigo-500/20 hover:bg-indigo-500/30 text-indigo-300'
                                    : 'bg-indigo-600/10 hover:bg-indigo-600/20 text-indigo-600'
                                    }`}
                                title="Export calendar"
                            >
                                <Download size={20} />
                            </button>

                            <button
                                onClick={handleReset}
                                className={`p-2 rounded-xl backdrop-blur-sm transition-all hover:scale-110 hidden sm:block ${theme === 'dark'
                                    ? 'bg-red-500/20 hover:bg-red-500/30 text-red-300'
                                    : 'bg-red-600/10 hover:bg-red-600/20 text-red-600'
                                    }`}
                                title="Reset calendar"
                            >
                                <RotateCcw size={20} />
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* Hero Image - Full Width at Top */}
                <div className="mb-8 slide-up-animation">
                    <div className={`rounded-3xl overflow-hidden shadow-2xl backdrop-blur-xl border ${theme === 'dark'
                        ? 'border-purple-500/20 bg-slate-800/50'
                        : 'border-purple-200/30 bg-white/50'
                        }`}>
                        <HeroImage currentDate={currentDate} theme={theme} />
                    </div>
                </div>

                {/* Two Column Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Left Sidebar - Controls & Info */}
                    <div className="lg:col-span-1 space-y-4">
                        {/* Month Navigator */}
                        <div className={`rounded-2xl backdrop-blur-xl border p-4 slide-up-animation animation-delay-100 ${theme === 'dark'
                            ? 'border-purple-500/20 bg-slate-800/50'
                            : 'border-purple-200/30 bg-white/50'
                            }`}>
                            <div className="space-y-3">
                                <div className={`text-center py-3 px-4 rounded-xl ${theme === 'dark'
                                    ? 'bg-gradient-to-r from-purple-900/60 to-indigo-900/60'
                                    : 'bg-gradient-to-r from-purple-100/60 to-indigo-100/60'
                                    }`}>
                                    <h2 className={`text-2xl font-bold ${theme === 'dark' ? 'text-purple-200' : 'text-purple-900'
                                        }`}>
                                        {getMonthName(currentDate)}
                                    </h2>
                                    <p className={`text-sm font-semibold ${theme === 'dark' ? 'text-indigo-300' : 'text-indigo-600'
                                        }`}>
                                        {currentDate.getFullYear()}
                                    </p>
                                </div>

                                <div className="flex justify-between items-center px-2">
                                    <button
                                        onClick={handlePreviousMonth}
                                        title="Previous month"
                                        className={`p-2 rounded-lg transition-all hover:scale-110 ${theme === 'dark'
                                            ? 'bg-purple-600/30 hover:bg-purple-600/50 text-purple-300'
                                            : 'bg-purple-600/10 hover:bg-purple-600/20 text-purple-600'
                                            }`}
                                    >
                                        <ChevronLeft size={20} />
                                    </button>
                                    <span className={`text-xs font-medium ${theme === 'dark' ? 'text-purple-300/50' : 'text-purple-600/50'
                                        }`}>Navigate Months</span>
                                    <button
                                        onClick={handleNextMonth}
                                        title="Next month"
                                        className={`p-2 rounded-lg transition-all hover:scale-110 ${theme === 'dark'
                                            ? 'bg-purple-600/30 hover:bg-purple-600/50 text-purple-300'
                                            : 'bg-purple-600/10 hover:bg-purple-600/20 text-purple-600'
                                            }`}
                                    >
                                        <ChevronRight size={20} />
                                    </button>
                                </div>

                                <div className="grid grid-cols-2 gap-2">
                                    <button
                                        onClick={handleToday}
                                        className={`py-2 px-3 rounded-lg font-medium text-sm transition-all hover:scale-105 ${theme === 'dark'
                                            ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white hover:from-blue-700 hover:to-cyan-700'
                                            : 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white hover:from-blue-600 hover:to-cyan-600'
                                            }`}
                                    >
                                        Today
                                    </button>
                                    <button
                                        onClick={handleReset}
                                        className={`py-2 px-3 rounded-lg font-medium text-sm transition-all hover:scale-105 sm:hidden ${theme === 'dark'
                                            ? 'bg-red-600/30 hover:bg-red-600/50 text-red-300'
                                            : 'bg-red-600/10 hover:bg-red-600/20 text-red-600'
                                            }`}
                                    >
                                        Reset
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Date Range Display */}
                        {(dateRange.start || dateRange.end) && (
                            <div className={`rounded-2xl backdrop-blur-xl border p-4 ${theme === 'dark'
                                ? 'border-blue-500/20 bg-blue-900/30'
                                : 'border-blue-200/50 bg-blue-50/50'
                                } fade-in-animation`}>
                                <p className={`text-xs font-semibold mb-2 ${theme === 'dark' ? 'text-blue-300' : 'text-blue-600'
                                    }`}>📅 Selected Period</p>
                                <p className={`text-sm font-bold ${theme === 'dark' ? 'text-blue-100' : 'text-blue-900'
                                    }`}>
                                    {dateRange.start && dateRange.start.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                    {dateRange.end && (
                                        <span className={`block text-xs ${theme === 'dark' ? 'text-blue-300' : 'text-blue-600'
                                            }`}>
                                            → {dateRange.end.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                        </span>
                                    )}
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Right Content - Calendar & Notes */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Calendar Grid Card */}
                        <div className={`rounded-2xl backdrop-blur-xl border overflow-hidden slide-up-animation animation-delay-200 ${theme === 'dark'
                            ? 'border-purple-500/20 bg-slate-800/50'
                            : 'border-purple-200/30 bg-white/50'
                            }`}>
                            <div className="p-6">
                                <CalendarHeader theme={theme} />
                                <CalendarGrid
                                    currentDate={currentDate}
                                    dateRange={dateRange}
                                    onDateSelect={handleDateSelect}
                                    daysInMonth={daysInMonth}
                                    firstDay={firstDay}
                                    holidays={holidays}
                                    theme={theme}
                                />
                            </div>
                        </div>

                        {/* Notes Section */}
                        <div className="slide-up-animation animation-delay-300">
                            <NotesSection
                                notes={notes}
                                onNotesChange={setNotes}
                                theme={theme}
                            />
                        </div>
                    </div>
                </div>
            </main>

            {/* Footer */}
            <footer className={`relative z-10 border-t mt-16 ${theme === 'dark'
                ? 'border-purple-500/20 bg-gradient-to-r from-slate-900 via-purple-900/20 to-slate-900'
                : 'border-purple-300/30 bg-gradient-to-r from-white via-purple-50/50 to-white'
                }`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                        <div className={`p-4 rounded-lg transition-all hover:hover-lift ${theme === 'dark'
                            ? 'bg-purple-900/20 hover:bg-purple-900/40'
                            : 'bg-purple-100/30 hover:bg-purple-100/50'
                            }`}>
                            <h3 className={`font-bold mb-3 text-sm flex items-center gap-2 ${theme === 'dark' ? 'text-purple-200' : 'text-purple-800'
                                }`}>
                                ✨ Smart Features
                            </h3>
                            <ul className={`text-xs space-y-1.5 ${theme === 'dark' ? 'text-purple-200/80' : 'text-purple-700/80'
                                }`}>
                                <li className="flex items-center gap-2">🎨 <span>Dynamic themes</span></li>
                                <li className="flex items-center gap-2">📅 <span>Date range selection</span></li>
                                <li className="flex items-center gap-2">🏖️ <span>Holiday markers</span></li>
                            </ul>
                        </div>

                        <div className={`p-4 rounded-lg transition-all hover:hover-lift ${theme === 'dark'
                            ? 'bg-indigo-900/20 hover:bg-indigo-900/40'
                            : 'bg-indigo-100/30 hover:bg-indigo-100/50'
                            }`}>
                            <h3 className={`font-bold mb-3 text-sm flex items-center gap-2 ${theme === 'dark' ? 'text-indigo-200' : 'text-indigo-800'
                                }`}>
                                💾 Data Storage
                            </h3>
                            <p className={`text-xs leading-relaxed ${theme === 'dark' ? 'text-indigo-200/80' : 'text-indigo-700/80'
                                }`}>
                                All your data is saved securely in your browser&apos;s local storage. No servers, no cookies!
                            </p>
                        </div>

                        <div className={`p-4 rounded-lg transition-all hover:hover-lift ${theme === 'dark'
                            ? 'bg-cyan-900/20 hover:bg-cyan-900/40'
                            : 'bg-cyan-100/30 hover:bg-cyan-100/50'
                            }`}>
                            <h3 className={`font-bold mb-3 text-sm flex items-center gap-2 ${theme === 'dark' ? 'text-cyan-200' : 'text-cyan-800'
                                }`}>
                                📱 Responsive Design
                            </h3>
                            <p className={`text-xs leading-relaxed ${theme === 'dark' ? 'text-cyan-200/80' : 'text-cyan-700/80'
                                }`}>
                                Works perfectly on mobile, tablet, and desktop devices with full touch support.
                            </p>
                        </div>
                    </div>

                    <div className={`pt-6 border-t text-center ${theme === 'dark' ? 'border-purple-500/10' : 'border-purple-200/30'
                        }`}>
                        <p className={`text-xs font-medium ${theme === 'dark' ? 'text-purple-300/70' : 'text-purple-700/70'
                            }`}>
                            Built with modern React, TypeScript & Tailwind CSS
                        </p>
                        <p className={`text-xs mt-2 ${theme === 'dark' ? 'text-purple-400/50' : 'text-purple-600/50'
                            }`}>
                            © 2026 CalendarPro &bull; Your data is always under your control
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
