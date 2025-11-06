import React from 'react'
import { createRoot } from 'react-dom/client'
import CalendarView from './components/Calendar/CalendarView'
import './styles/globals.css'

const sampleEvents = [
  { id: 'evt-1', title: 'Team Standup', startDate: new Date(2024,0,15,9,0), endDate: new Date(2024,0,15,9,30), color: '#3b82f6' },
  { id: 'evt-2', title: 'Design Review', startDate: new Date(2024,0,15,14,0), endDate: new Date(2024,0,15,15,30), color: '#10b981' },
  { id: 'evt-3', title: 'Client Presentation', startDate: new Date(2024,0,16,10,0), endDate: new Date(2024,0,16,11,30), color: '#f59e0b' },
];

function App(){
  const handleAdd = (e) => console.log('add', e)
  const handleUpdate = (id, u) => console.log('update', id, u)
  const handleDelete = (id) => console.log('delete', id)
  return (
    <div className="min-h-screen bg-neutral-50 p-6">
      <CalendarView events={sampleEvents} onEventAdd={handleAdd} onEventUpdate={handleUpdate} onEventDelete={handleDelete} />
    </div>
  )
}

createRoot(document.getElementById('root')!).render(<App />)
