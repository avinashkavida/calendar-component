import { useCallback, useState } from 'react';

export type CalendarViewType = 'month' | 'week';

export const useCalendar = (initialDate = new Date(), initialView: CalendarViewType = 'month') => {
  const [currentDate, setCurrentDate] = useState<Date>(initialDate);
  const [view, setView] = useState<CalendarViewType>(initialView);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  const goToNext = useCallback(() => {
    setCurrentDate(prev => {
      const next = new Date(prev);
      if (view === 'month') next.setMonth(prev.getMonth() + 1, 1);
      else next.setDate(prev.getDate() + 7);
      return next;
    });
  }, [view]);

  const goToPrevious = useCallback(() => {
    setCurrentDate(prev => {
      const prevDate = new Date(prev);
      if (view === 'month') prevDate.setMonth(prev.getMonth() - 1, 1);
      else prevDate.setDate(prev.getDate() - 7);
      return prevDate;
    });
  }, [view]);

  const goToToday = useCallback(() => setCurrentDate(new Date()), []);

  const setMonthView = useCallback(() => setView('month'), []);
  const setWeekView = useCallback(() => setView('week'), []);

  return {
    currentDate,
    view,
    selectedDate,
    setSelectedDate,
    goToNext,
    goToPrevious,
    goToToday,
    setMonthView,
    setWeekView,
    setCurrentDate,
  };
};
