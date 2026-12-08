// Dates without a time are calendar dates, not instants in the user's time zone.
export const formatDate = (date, symbol) => {
    if (!date) return "";
    const value = String(date);
    const match = /^(\d{4})-(\d{2})-(\d{2})(?:T.*)?$/.exec(value);
    if (!match) return "";
    const [, year, month, day] = match;
    const parsed = new Date(Date.UTC(Number(year), Number(month) - 1, Number(day)));
    if (parsed.getUTCFullYear() !== Number(year) || parsed.getUTCMonth() !== Number(month) - 1 || parsed.getUTCDate() !== Number(day)) return "";
    return symbol === "/" ? `${day}/${month}/${year}` : `${year}-${month}-${day}`;
};
