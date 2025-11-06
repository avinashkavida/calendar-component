import React, { useEffect, useState } from 'react';
import { CalendarEvent } from './CalendarView.types';

// Generate IDs without an external dependency; prefer crypto.randomUUID when available
const generateId = (): string => {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    // @ts-ignore - some TS lib targets may not include randomUUID in types
    return (crypto as any).randomUUID();
  }
  // fallback simple id
  return 'id-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
};

interface Props {
  event?: CalendarEvent;
  initialDate?: Date;
  onSave: (event: CalendarEvent) => void;
  onDelete?: (id: string) => void;
  onClose: () => void;
}

const presetColors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];

const EventModal: React.FC<Props> = ({ event, initialDate, onSave, onDelete, onClose }: Props) => {
  const [title, setTitle] = useState(event?.title ?? '');
  const [description, setDescription] = useState(event?.description ?? '');
  const [startDate, setStartDate] = useState<string>(
    event ? event.startDate.toISOString().slice(0, 16) : (initialDate ?? new Date()).toISOString().slice(0, 16)
  );
  const [endDate, setEndDate] = useState<string>(
    event ? event.endDate.toISOString().slice(0, 16) : new Date(Date.now() + 60 * 60 * 1000).toISOString().slice(0, 16)
  );
  const [color, setColor] = useState(event?.color ?? presetColors[0]);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!title.trim()) {
      newErrors.title = 'Title is required';
    }

    const s = new Date(startDate);
    const e = new Date(endDate);
    if (isNaN(s.getTime()) || isNaN(e.getTime())) {
      newErrors.endDate = 'Invalid date';
    } else if (s > e) {
      newErrors.endDate = 'End date must be after start date';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;
    const ev: CalendarEvent = {
      id: event?.id ?? generateId(),
      title: title.trim(),
      description: description.trim() || undefined,
      startDate: new Date(startDate),
      endDate: new Date(endDate),
      color,
    };
    onSave(ev);
  };

  return (
    <div role="dialog" aria-modal="true" aria-labelledby="modal-title" className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-modal max-w-lg w-full p-6">
        <h2 id="modal-title" className="text-xl font-semibold mb-2">{event ? 'Edit Event' : 'Create Event'}</h2>
        <div className="space-y-3">
          <label className="block">
            <div className="text-sm font-medium">Title *</div>
            <input value={title} onChange={(e) => setTitle(e.target.value)} maxLength={100} className="mt-1 w-full px-3 py-2 border rounded" />
            {errors.title && <div className="text-sm text-red-600">{errors.title}</div>}
          </label>

          <label className="block">
            <div className="text-sm font-medium">Description</div>
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} maxLength={500} className="mt-1 w-full px-3 py-2 border rounded" />
            {errors.description && <div className="text-sm text-red-600">{errors.description}</div>}
          </label>

          <div className="grid grid-cols-2 gap-2">
            <label>
              <div className="text-sm font-medium">Start</div>
              <input type="datetime-local" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="mt-1 w-full px-3 py-2 border rounded" />
            </label>
            <label>
              <div className="text-sm font-medium">End</div>
              <input type="datetime-local" value={endDate} onChange={(e) => setEndDate(e.target.value)} className="mt-1 w-full px-3 py-2 border rounded" />
              {errors.endDate && <div className="text-sm text-red-600">{errors.endDate}</div>}
            </label>
          </div>

          <div>
            <div className="text-sm font-medium mb-1">Color</div>
            <div className="flex gap-2">
              {presetColors.map((c) => (
                <button key={c} onClick={() => setColor(c)} style={{ backgroundColor: c }} aria-pressed={color === c} className="w-8 h-8 rounded border"></button>
              ))}
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-3">
            {event && <button className="px-3 py-1 text-red-600" onClick={() => event.id && onDelete && onDelete(event.id)}>Delete</button>}
            <button className="px-3 py-1 border rounded" onClick={onClose}>Cancel</button>
            <button className="px-3 py-1 bg-primary-500 text-white rounded" onClick={handleSave}>Save</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventModal;
