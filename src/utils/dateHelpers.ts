/**
 * Date helper utilities for calendar calculations
 */

export interface DateRange {
    start: Date | null;
    end: Date | null;
}

export interface Holiday {
    date: Date;
    name: string;
}

/**
 * Get all days in a month
 */
export function getDaysInMonth(date: Date): number {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
}

/**
 * Get first day of month (0-6, 0=Sunday)
 */
export function getFirstDayOfMonth(date: Date): number {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
}

/**
 * Format date to YYYY-MM-DD
 */
export function formatDateISO(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

/**
 * Parse ISO date string
 */
export function parseISO(dateString: string): Date {
    return new Date(dateString + 'T00:00:00');
}

/**
 * Check if two dates are the same day
 */
export function isSameDay(date1: Date, date2: Date): boolean {
    return (
        date1.getFullYear() === date2.getFullYear() &&
        date1.getMonth() === date2.getMonth() &&
        date1.getDate() === date2.getDate()
    );
}

/**
 * Check if date is between two dates (inclusive)
 */
export function isBetweenDates(date: Date, start: Date, end: Date): boolean {
    const d = new Date(date);
    d.setHours(0, 0, 0, 0);

    const s = new Date(start);
    s.setHours(0, 0, 0, 0);

    const e = new Date(end);
    e.setHours(0, 0, 0, 0);

    return d >= s && d <= e;
}

/**
 * Get all dates in range
 */
export function getDatesInRange(start: Date, end: Date): Date[] {
    const dates: Date[] = [];
    const current = new Date(start);

    while (current <= end) {
        dates.push(new Date(current));
        current.setDate(current.getDate() + 1);
    }

    return dates;
}

/**
 * Format date to readable string
 */
export function formatDateReadable(date: Date): string {
    return date.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });
}

/**
 * Get month name
 */
export function getMonthName(date: Date): string {
    return date.toLocaleDateString('en-US', { month: 'long' });
}

/**
 * Get day name
 */
export function getDayName(date: Date): string {
    return date.toLocaleDateString('en-US', { weekday: 'short' });
}

/**
 * Get US holidays for a given year
 */
export function getUSHolidays(year: number): Holiday[] {
    return [
        { date: new Date(year, 0, 1), name: "New Year's Day" },
        { date: new Date(year, 1, 14), name: 'Valentine\'s Day' },
        { date: new Date(year, 2, 17), name: "St. Patrick's Day" },
        { date: new Date(year, 3, 22), name: 'Earth Day' },
        { date: new Date(year, 4, 5), name: 'Cinco de Mayo' },
        { date: new Date(year, 6, 4), name: 'Independence Day' },
        { date: new Date(year, 9, 31), name: 'Halloween' },
        { date: new Date(year, 10, 11), name: 'Veterans Day' },
        { date: new Date(year, 10, 23), name: 'Thanksgiving' },
        { date: new Date(year, 11, 25), name: 'Christmas' },
    ];
}

/**
 * Check if date is a holiday
 */
export function isHoliday(date: Date, holidays: Holiday[]): Holiday | undefined {
    return holidays.find(h => isSameDay(date, h.date));
}

/**
 * Check if date is today
 */
export function isToday(date: Date): boolean {
    return isSameDay(date, new Date());
}

/**
 * Check if date is in the past
 */
export function isPastDate(date: Date): boolean {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const d = new Date(date);
    d.setHours(0, 0, 0, 0);
    return d < today;
}
