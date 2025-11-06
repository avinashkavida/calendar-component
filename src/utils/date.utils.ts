export const msPerDay = 1000 * 60 * 60 * 24;

export const isSameDay = (a: Date, b: Date): boolean =>
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate();

export const daysBetween = (start: Date, end: Date): number =>
  Math.floor((end.getTime() - start.getTime()) / msPerDay);

export const getCalendarGrid = (date: Date, weekStartsOn: 0 | 1 = 0): Date[] => {
  const year = date.getFullYear();
  const month = date.getMonth();
  const firstOfMonth = new Date(year, month, 1);
  let startDayIdx = firstOfMonth.getDay() - weekStartsOn;
  if (startDayIdx < 0) startDayIdx += 7;
  const startDate = new Date(firstOfMonth);
  startDate.setDate(firstOfMonth.getDate() - startDayIdx);
  const grid: Date[] = [];
  for (let i = 0; i < 42; i++) {
    grid.push(new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate() + i));
  }
  return grid;
};

export const startOfWeek = (d: Date, weekStartsOn: 0 | 1 = 0) => {
  const copy = new Date(d);
  const day = copy.getDay();
  const diff = (day < weekStartsOn ? 7 : 0) + day - weekStartsOn;
  copy.setDate(copy.getDate() - diff);
  copy.setHours(0,0,0,0);
  return copy;
};
