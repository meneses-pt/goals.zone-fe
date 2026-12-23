// Dates in the visitor's time zone, in the same English formats moment used to give us.

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October",
    "November", "December"];

const pad = (n: number) => String(n).padStart(2, "0");

// The API sends null for a match without a date; show nothing rather than 1 January 1970.
const parse = (dateStr: string | null): Date | null => {
    if (!dateStr) return null;
    const date = new Date(dateStr);
    return isNaN(date.getTime()) ? null : date;
};

const hourMinute = (d: Date) => `${pad(d.getHours())}:${pad(d.getMinutes())}`;

// "21:05"
const convertToLocalHourStr = (dateStr: string | null) => {
    const d = parse(dateStr);
    return d ? hourMinute(d) : "";
};

// "Sat, 12 December"
const convertToLocalDayShortStr = (dateStr: string | null) => {
    const d = parse(dateStr);
    return d ? `${DAYS[d.getDay()].slice(0, 3)}, ${pad(d.getDate())} ${MONTHS[d.getMonth()]}` : "";
};

// "Saturday, 12 December 2026"
const convertToLocalDayLongStr = (dateStr: string | null) => {
    const d = parse(dateStr);
    return d ? `${DAYS[d.getDay()]}, ${pad(d.getDate())} ${MONTHS[d.getMonth()]} ${d.getFullYear()}` : "";
};

// "12-12", or "12-12-26" with the year
const convertToDateStr = (dateStr: string | null, withYear: boolean = false) => {
    const d = parse(dateStr);
    if (!d) return "";
    const dayMonth = `${pad(d.getDate())}-${pad(d.getMonth() + 1)}`;
    return withYear ? `${dayMonth}-${pad(d.getFullYear() % 100)}` : dayMonth;
};

// "12 Dec" and "2026"
const convertToDayMonthStr = (dateStr: string | null) => {
    const d = parse(dateStr);
    return d ? `${d.getDate()} ${MONTHS[d.getMonth()].slice(0, 3)}` : "";
};

const convertToYearStr = (dateStr: string | null) => {
    const d = parse(dateStr);
    return d ? String(d.getFullYear()) : "";
};

// "12-Dec-2026 21:05"
const convertToDateTimeStr = (dateStr: string | null) => {
    const d = parse(dateStr);
    return d ? `${pad(d.getDate())}-${MONTHS[d.getMonth()].slice(0, 3)}-${d.getFullYear()} ${hourMinute(d)}` : "";
};

// Only web links are opened or linked to; anything else (javascript:, data:) is dropped.
const safeUrl = (url: string | null | undefined): string | null => {
    if (!url) return null;
    try {
        const parsed = new URL(url, window.location.href);
        return parsed.protocol === "http:" || parsed.protocol === "https:" ? parsed.href : null;
    } catch {
        return null;
    }
};

export {
    convertToLocalHourStr,
    convertToLocalDayShortStr,
    convertToLocalDayLongStr,
    convertToDateStr,
    convertToDateTimeStr,
    convertToDayMonthStr,
    convertToYearStr,
    safeUrl,
};
