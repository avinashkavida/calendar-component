import React from 'react';
import { Meta, StoryObj } from '@storybook/react';
import CalendarView from './CalendarView';
import { CalendarEvent } from './CalendarView.types';

// Sample events
const sampleEvents: CalendarEvent[] = [
  {
    id: 'evt-1',
    title: 'Team Standup',
    startDate: new Date(2024, 0, 15, 9, 0),
    endDate: new Date(2024, 0, 15, 9, 30),
    color: '#3b82f6',
  },
  {
    id: 'evt-2',
    title: 'Design Review',
    startDate: new Date(2024, 0, 15, 14, 0),
    endDate: new Date(2024, 0, 15, 15, 30),
    color: '#10b981',
  },
];

export default {
  title: 'Components/Calendar/CalendarView',
  component: CalendarView,
  parameters: {
    layout: 'fullscreen',
  },
} as Meta<typeof CalendarView>;

// Template for reusing stories
type Story = StoryObj<typeof CalendarView>;

// Default month view
export const Default: Story = {
  args: {
    events: sampleEvents,
    initialView: 'month',
    onEventAdd: (e: CalendarEvent) => console.log('add', e),
    onEventUpdate: (id: string, updates: Partial<CalendarEvent>) =>
      console.log('update', id, updates),
    onEventDelete: (id: string) => console.log('delete', id),
  },
};

// Empty state
export const Empty: Story = {
  args: {
    ...Default.args,
    events: [],
  },
};

// Week view
export const WeekView: Story = {
  args: {
    ...Default.args,
    initialView: 'week',
  },
};

// Many events
export const WithManyEvents: Story = {
  args: {
    ...Default.args,
    events: Array.from({ length: 25 }, (_, i) => ({
      id: `evt-${i}`,
      title: `Event ${i + 1}`,
      startDate: new Date(2024, 0, (i % 28) + 1, 9, 0),
      endDate: new Date(2024, 0, (i % 28) + 1, 10, 0),
      color: ['#3b82f6', '#10b981', '#f59e0b'][i % 3],
    })),
  },
};

// Interactive playground
export const InteractivePlayground: Story = {
  args: {
    ...Default.args,
  },
};
