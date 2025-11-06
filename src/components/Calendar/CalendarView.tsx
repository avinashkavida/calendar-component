import React, { useMemo, useState, useCallback, Suspense } from 'react';
import { CalendarViewProps, CalendarEvent } from './CalendarView.types';
import { useCalendar } from '../../hooks/useCalendar';
import { getCalendarGrid, isSameDay } from '../../utils/date.utils';
import { CalendarCell } from './CalendarCell';

// Lazy load EventModal for performance
const EventModal = React.lazy(() => import('./EventModal'));

const CalendarView: React.FC<CalendarViewProps> = ({
  events,
  onEventAdd,
  onEventUpdate,
  onEventDelete,
  initialView = 'month',
  initialDate = new Date(),
}) => {
  const {
    currentDate,
    view,
    goToNext,
    goToPrevious,
    goToToday,
    setMonthView,
    setWeekView,
    selectedDate,
    setSelectedDate,
  } = useCalendar(initialDate, initialView);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<CalendarEvent | null>(null);
  const [modalDate, setModalDate] = useState<Date | null>(null);

  // Generate 42-day month grid
  const grid = useMemo(() => getCalendarGrid(currentDate), [currentDate]);

  // Group events by date
  const eventsByDate = useMemo(() => {
    const map = new Map<string, CalendarEvent[]>();
    events.forEach((ev) => {
      const key = ev.startDate.toDateString();
      const list = map.get(key) ?? [];
      list.push(ev);
      map.set(key, list);
    });
    return map;
  }, [events]);

  // Handle day cell click → open modal for new event
  const handleCellClick = useCallback(
    (date: Date) => {
      setModalDate(date);
      setEditingEvent(null);
      setModalOpen(true);
      setSelectedDate(date);
    },
    [setSelectedDate]
  );

  // Handle event click → open modal to edit event
  const handleEventClick = useCallback((ev: CalendarEvent) => {
    setEditingEvent(ev);
    setModalOpen(true);
  }, []);

  // Save event handler (new or update)
  const handleSave = useCallback(
    (formData: CalendarEvent) => {
      if (editingEvent) onEventUpdate(editingEvent.id, formData);
      else onEventAdd(formData);
      setModalOpen(false);
    },
    [editingEvent, onEventAdd, onEventUpdate]
  );

  // Reusable button style
  const btnClass =
    'px-3 py-1 text-sm rounded border border-neutral-300 hover:bg-neutral-100 active:bg-neutral-200 transition';

  return (
    <div className="max-w-7xl mx-auto p-4">
      {/* Navigation bar */}
      <div className="flex items-center justify-between mb-4">
        {/* Navigation controls */}
        <div className="flex items-center gap-2">
          <button onClick={goToPrevious} className={btnClass} aria-label="Previous month">
            Prev
          </button>
          <button onClick={goToToday} className={btnClass} aria-label="Go to today">
            Today
          </button>
          <button onClick={goToNext} className={btnClass} aria-label="Next month">
            Next
          </button>
        </div>

        {/* Current month and view toggle */}
        <div className="flex items-center gap-2">
          <div
            className="text-lg font-semibold"
            aria-live="polite"
          >
            {currentDate.toLocaleString('default', {
              month: 'long',
              year: 'numeric',
            })}
          </div>
          <button onClick={setMonthView} className={btnClass} aria-pressed={view === 'month'}>
            Month
          </button>
          <button onClick={setWeekView} className={btnClass} aria-pressed={view === 'week'}>
            Week
          </button>
        </div>
      </div>

      {/* Month View */}
      {view === 'month' && (
        <div>
          {/* Weekday headers */}
          <div className="grid grid-cols-7 text-center text-sm font-medium text-neutral-600 mb-1">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
              <div key={d}>{d}</div>
            ))}
          </div>

          {/* Calendar grid */}
          <div
            className="grid grid-cols-7 gap-1"
            role="grid"
            aria-label="Month view calendar"
          >
            {grid.map((date) => {
              const key = date.toDateString();
              const dayEvents = eventsByDate.get(key) ?? [];
              const isToday = isSameDay(date, new Date());
              const inCurrentMonth = date.getMonth() === currentDate.getMonth();

              return (
                <CalendarCell
                  key={key}
                  date={date}
                  events={dayEvents}
                  isToday={isToday}
                  isInCurrentMonth={inCurrentMonth}
                  isSelected={selectedDate ? isSameDay(selectedDate, date) : false}
                  onClick={handleCellClick}
                  onEventClick={handleEventClick}
                />
              );
            })}
          </div>
        </div>
      )}

      {/* Week View placeholder */}
      {view === 'week' && (
        <div className="p-8 bg-white rounded text-center text-neutral-600">
          Week view coming soon...
        </div>
      )}

      {/* Lazy-loaded modal */}
      <Suspense fallback={<div>Loading...</div>}>
        {modalOpen && (
          <EventModal
            initialDate={modalDate ?? undefined}
            event={editingEvent ?? undefined}
            onClose={() => setModalOpen(false)}
            onSave={handleSave}
            onDelete={(id) => {
              onEventDelete(id);
              setModalOpen(false);
            }}
          />
        )}
      </Suspense>
    </div>
  );
};

export default CalendarView;
