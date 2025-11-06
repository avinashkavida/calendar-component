import React, { useCallback, useMemo } from 'react';
import { CalendarEvent } from './CalendarView.types';
import clsx from 'clsx';
import { isSameDay } from '../../utils/date.utils';

interface Props {
  date: Date;
  events: CalendarEvent[];
  isToday: boolean;
  isInCurrentMonth: boolean;
  isSelected: boolean;
  onClick: (date: Date) => void;
  onEventClick: (ev: CalendarEvent) => void;
}

/**
 * CalendarCell Component
 * -----------------------
 * This component represents a single day cell inside the calendar grid.
 * It shows the date number and any events scheduled for that day.
 
 */
export const CalendarCell: React.FC<Props> = React.memo(function CalendarCell({
  date,
  events,
  isToday,
  isInCurrentMonth,
  isSelected,
  onClick,
  onEventClick,
}) {
  // When a cell is clicked, it triggers the parent handler with the selected date
  const handleClick = useCallback(() => onClick(date), [date, onClick]);

  // Calculate the number of events in this cell
  const eventCount = useMemo(() => events.length, [events]);

  const dayNumber = date.getDate();

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={`${date.toLocaleDateString()}. ${eventCount} events.`}
      aria-pressed={isSelected}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') handleClick();
      }}
      onClick={handleClick}
      className={clsx(
        'border border-neutral-200 h-32 p-2 hover:bg-neutral-50 transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-500',
        !isInCurrentMonth && 'text-neutral-400 bg-neutral-50'
      )}
    >
      {/* Header part: shows day number and highlights today's date */}
      <div className="flex justify-between items-start mb-1">
        <span className="text-sm font-medium">{!isToday ? dayNumber : ''}</span>
        {isToday && (
          <span className="w-6 h-6 bg-primary-500 rounded-full text-white text-xs flex items-center justify-center">
            {dayNumber}
          </span>
        )}
      </div>

      {/* Events list for the day */}
      <div className="space-y-1 overflow-hidden">
        {events.slice(0, 3).map((evt) => (
          <div
            key={evt.id}
            className="text-xs px-2 py-1 rounded truncate"
            onClick={(e) => {
              e.stopPropagation(); // prevent opening "Add Event" modal
              onEventClick(evt);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.stopPropagation();
                onEventClick(evt);
              }
            }}
            role="button"
            tabIndex={0}
            aria-label={`${evt.title} ${evt.startDate.toLocaleTimeString()} - ${evt.endDate.toLocaleTimeString()}`}
            style={{ backgroundColor: evt.color ?? '#d1fae5' }}
          >
            {evt.title}
          </div>
        ))}

        {/* If more than 3 events exist, show the count */}
        {events.length > 3 && (
          <button
            className="text-xs text-primary-600 hover:underline"
            onClick={(e) => e.stopPropagation()}
          >
            +{events.length - 3} more
          </button>
        )}
      </div>
    </div>
  );
});
