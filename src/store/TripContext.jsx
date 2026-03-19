import { createContext, useContext, useState, useEffect } from 'react';
import { eachDayOfInterval, format } from 'date-fns';

const TripContext = createContext(null);

export function TripProvider({ children }) {
  const [trips, setTrips] = useState(() => {
    try {
      const saved = localStorage.getItem('muvmuv_trips');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('muvmuv_trips', JSON.stringify(trips));
  }, [trips]);

  const addTrip = ({ title, startDate, endDate }) => {
    const datesList = eachDayOfInterval({ start: new Date(startDate), end: new Date(endDate) });
    const days = datesList.map(date => ({
      date: format(date, 'yyyy-MM-dd'),
      events: []
    }));

    const newTrip = {
      id: crypto.randomUUID(),
      title,
      startDate,
      endDate,
      days
    };
    
    setTrips(prev => [newTrip, ...prev]);
    return newTrip;
  };

  const getTrip = (id) => trips.find(t => t.id === id);

  const updateTrip = (id, payload) => {
    setTrips(prev => prev.map(t => t.id === id ? { ...t, ...payload } : t));
  };

  const addEventToDay = (tripId, dayDate, eventData) => {
    setTrips(prev => prev.map(t => {
      if (t.id !== tripId) return t;
      const newDays = t.days.map(d => {
        if (d.date !== dayDate) return d;
        return {
          ...d,
          events: [...d.events, { id: crypto.randomUUID(), ...eventData }].sort((a, b) => a.time.localeCompare(b.time))
        };
      });
      return { ...t, days: newDays };
    }));
  };

  const deleteEventFromDay = (tripId, dayDate, eventId) => {
    setTrips(prev => prev.map(t => {
      if (t.id !== tripId) return t;
      const newDays = t.days.map(d => {
        if (d.date !== dayDate) return d;
        return { ...d, events: d.events.filter(e => e.id !== eventId) };
      });
      return { ...t, days: newDays };
    }));
  };

  return (
    <TripContext.Provider value={{ trips, addTrip, getTrip, updateTrip, addEventToDay, deleteEventFromDay }}>
      {children}
    </TripContext.Provider>
  );
}

export const useTrips = () => useContext(TripContext);
