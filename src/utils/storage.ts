/**
 * Client-side storage utilities using localStorage
 */

export interface CalendarData {
    startDate: string | null;
    endDate: string | null;
    notes: string;
    selectedDates: string[];
}

const STORAGE_KEY = 'calendar-data';

/**
 * Get calendar data from localStorage
 */
export function getCalendarData(): CalendarData {
    if (typeof window === 'undefined') {
        return {
            startDate: null,
            endDate: null,
            notes: '',
            selectedDates: [],
        };
    }

    try {
        const data = localStorage.getItem(STORAGE_KEY);
        if (data) {
            return JSON.parse(data);
        }
    } catch (error) {
        console.error('Failed to parse calendar data:', error);
    }

    return {
        startDate: null,
        endDate: null,
        notes: '',
        selectedDates: [],
    };
}

/**
 * Save calendar data to localStorage
 */
export function saveCalendarData(data: CalendarData): void {
    if (typeof window === 'undefined') {
        return;
    }

    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (error) {
        console.error('Failed to save calendar data:', error);
    }
}

/**
 * Clear calendar data
 */
export function clearCalendarData(): void {
    if (typeof window === 'undefined') {
        return;
    }

    try {
        localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
        console.error('Failed to clear calendar data:', error);
    }
}

/**
 * Get dates from a specific date key (for daily notes)
 */
export function getDailyNotes(dateKey: string): string {
    if (typeof window === 'undefined') {
        return '';
    }

    try {
        const data = localStorage.getItem(`daily-notes-${dateKey}`);
        return data || '';
    } catch (error) {
        console.error('Failed to get daily notes:', error);
        return '';
    }
}

/**
 * Save daily notes for a specific date
 */
export function saveDailyNotes(dateKey: string, notes: string): void {
    if (typeof window === 'undefined') {
        return;
    }

    try {
        localStorage.setItem(`daily-notes-${dateKey}`, notes);
    } catch (error) {
        console.error('Failed to save daily notes:', error);
    }
}

/**
 * Export calendar data as JSON
 */
export function exportCalendarData(): string {
    const data = getCalendarData();
    return JSON.stringify(data, null, 2);
}

/**
 * Export calendar data as CSV
 */
export function exportCalendarAsCSV(): string {
    const data = getCalendarData();
    let csv = 'Date,Notes\n';

    if (data.notes) {
        csv += `"General Notes","${data.notes.replace(/"/g, '""')}"\n`;
    }

    return csv;
}
