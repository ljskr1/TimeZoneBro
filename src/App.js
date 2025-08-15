import React, { useState, useEffect } from 'react';
import { Calendar, Clock, MapPin, Send, Users, Plus, Trash2, Moon, Sun } from 'lucide-react';

// Embedded Tailwind-like styles
const globalStyles = `
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }
  
  body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  }
  
  .min-h-screen { min-height: 100vh; }
  .bg-gradient-to-br { background: linear-gradient(to bottom right, var(--tw-gradient-stops)); }
  .from-gray-900 { --tw-gradient-from: #111827; --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to, rgba(17, 24, 39, 0)); }
  .via-gray-800 { --tw-gradient-stops: var(--tw-gradient-from), #1f2937, var(--tw-gradient-to, rgba(31, 41, 55, 0)); }
  .to-black { --tw-gradient-to: #000000; }
  .from-blue-50 { --tw-gradient-from: #eff6ff; --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to, rgba(239, 246, 255, 0)); }
  .via-white { --tw-gradient-stops: var(--tw-gradient-from), #ffffff, var(--tw-gradient-to, rgba(255, 255, 255, 0)); }
  .to-purple-50 { --tw-gradient-to: #faf5ff; }
  
  .max-w-6xl { max-width: 72rem; }
  .mx-auto { margin-left: auto; margin-right: auto; }
  .px-4 { padding-left: 1rem; padding-right: 1rem; }
  .py-4 { padding-top: 1rem; padding-bottom: 1rem; }
  .py-6 { padding-top: 1.5rem; padding-bottom: 1.5rem; }
  .p-6 { padding: 1.5rem; }
  .p-2 { padding: 0.5rem; }
  .p-3 { padding: 0.75rem; }
  .p-1 { padding: 0.25rem; }
  
  .flex { display: flex; }
  .grid { display: grid; }
  .items-center { align-items: center; }
  .justify-between { justify-content: space-between; }
  .justify-center { justify-content: center; }
  .space-x-3 > * + * { margin-left: 0.75rem; }
  .space-x-4 > * + * { margin-left: 1rem; }
  .space-x-2 > * + * { margin-left: 0.5rem; }
  .space-x-1 > * + * { margin-left: 0.25rem; }
  .space-y-2 > * + * { margin-top: 0.5rem; }
  .space-y-1 > * + * { margin-top: 0.25rem; }
  
  .w-10 { width: 2.5rem; }
  .h-10 { height: 2.5rem; }
  .w-6 { width: 1.5rem; }
  .h-6 { height: 1.5rem; }
  .w-5 { width: 1.25rem; }
  .h-5 { height: 1.25rem; }
  .w-4 { width: 1rem; }
  .h-4 { height: 1rem; }
  .w-3 { width: 0.75rem; }
  .h-3 { height: 0.75rem; }
  .w-px { width: 1px; }
  
  .bg-gradient-to-r { background: linear-gradient(to right, var(--tw-gradient-stops)); }
  .from-blue-500 { --tw-gradient-from: #3b82f6; --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to, rgba(59, 130, 246, 0)); }
  .to-purple-600 { --tw-gradient-to: #9333ea; }
  .from-blue-600 { --tw-gradient-from: #2563eb; --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to, rgba(37, 99, 235, 0)); }
  .to-purple-700 { --tw-gradient-to: #7c3aed; }
  
  .rounded-full { border-radius: 9999px; }
  .rounded-3xl { border-radius: 1.5rem; }
  .rounded-2xl { border-radius: 1rem; }
  .rounded-xl { border-radius: 0.75rem; }
  .rounded-md { border-radius: 0.375rem; }
  
  .text-white { color: #ffffff; }
  .text-gray-800 { color: #1f2937; }
  .text-gray-600 { color: #4b5563; }
  .text-gray-300 { color: #d1d5db; }
  .text-gray-500 { color: #6b7280; }
  .text-blue-400 { color: #60a5fa; }
  .text-purple-400 { color: #a78bfa; }
  .text-yellow-400 { color: #fbbf24; }
  .text-green-200 { color: #bbf7d0; }
  .text-green-700 { color: #15803d; }
  .text-red-200 { color: #fecaca; }
  .text-red-700 { color: #b91c1c; }
  
  .bg-white { background-color: #ffffff; }
  .bg-gray-800 { background-color: #1f2937; }
  .bg-gray-700 { background-color: #374151; }
  .bg-gray-900 { background-color: #111827; }
  .bg-gray-600 { background-color: #4b5563; }
  .bg-gray-50 { background-color: #f9fafb; }
  .bg-blue-500 { background-color: #3b82f6; }
  .bg-green-500 { background-color: #10b981; }
  .bg-red-500 { background-color: #ef4444; }
  .bg-green-700 { background-color: #15803d; }
  .bg-red-700 { background-color: #b91c1c; }
  .bg-green-800 { background-color: #166534; }
  .bg-green-100 { background-color: #dcfce7; }
  .bg-red-100 { background-color: #fee2e2; }
  .bg-green-50 { background-color: #f0fdf4; }
  
  .border { border-width: 1px; }
  .border-b { border-bottom-width: 1px; }
  .border-gray-700 { border-color: #374151; }
  .border-gray-200 { border-color: #e5e7eb; }
  .border-gray-600 { border-color: #4b5563; }
  .border-gray-800 { border-color: #1f2937; }
  .border-gray-100 { border-color: #f3f4f6; }
  .border-green-600 { border-color: #16a34a; }
  .border-green-200 { border-color: #bbf7d0; }
  
  .text-2xl { font-size: 1.5rem; line-height: 2rem; }
  .text-lg { font-size: 1.125rem; line-height: 1.75rem; }
  .text-sm { font-size: 0.875rem; line-height: 1.25rem; }
  .text-xs { font-size: 0.75rem; line-height: 1rem; }
  .font-semibold { font-weight: 600; }
  .font-medium { font-weight: 500; }
  .font-mono { font-family: ui-monospace, SFMono-Regular, "SF Mono", monospace; }
  
  .shadow-2xl { box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25); }
  .shadow-xl { box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04); }
  .shadow-lg { box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05); }
  .hover\\:shadow-md:hover { box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06); }
  .hover\\:shadow-xl:hover { box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04); }
  
  .backdrop-blur-sm { backdrop-filter: blur(4px); }
  .sticky { position: sticky; }
  .top-0 { top: 0; }
  .z-10 { z-index: 10; }
  
  .grid-cols-7 { grid-template-columns: repeat(7, minmax(0, 1fr)); }
  .grid-cols-1 { grid-template-columns: repeat(1, minmax(0, 1fr)); }
  .gap-2 { gap: 0.5rem; }
  .gap-4 { gap: 1rem; }
  
  .text-center { text-align: center; }
  .mb-1 { margin-bottom: 0.25rem; }
  .mb-2 { margin-bottom: 0.5rem; }
  .mb-3 { margin-bottom: 0.75rem; }
  .mb-4 { margin-bottom: 1rem; }
  .mb-6 { margin-bottom: 1.5rem; }
  .mr-2 { margin-right: 0.5rem; }
  .mt-1 { margin-top: 0.25rem; }
  .mt-6 { margin-top: 1.5rem; }
  
  .transition-all { transition: all 150ms cubic-bezier(0.4, 0, 0.2, 1); }
  .transition-colors { transition-property: background-color, border-color, color, fill, stroke; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1); transition-duration: 150ms; }
  
  .hover\\:bg-gray-700:hover { background-color: #374151; }
  .hover\\:bg-gray-100:hover { background-color: #f3f4f6; }
  .hover\\:bg-blue-600:hover { background-color: #2563eb; }
  .hover\\:from-blue-600:hover { --tw-gradient-from: #2563eb; --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to, rgba(37, 99, 235, 0)); }
  .hover\\:to-purple-700:hover { --tw-gradient-to: #7c3aed; }
  
  .cursor-pointer { cursor: pointer; }
  .overflow-auto { overflow: auto; }
  .truncate { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  
  .ring-2 { box-shadow: 0 0 0 2px var(--tw-ring-color); }
  .ring-blue-500 { --tw-ring-color: #3b82f6; }
  
  .flex-1 { flex: 1 1 0%; }
  .px-6 { padding-left: 1.5rem; padding-right: 1.5rem; }
  .py-3 { padding-top: 0.75rem; padding-bottom: 0.75rem; }
  .px-4 { padding-left: 1rem; padding-right: 1rem; }
  .px-2 { padding-left: 0.5rem; padding-right: 0.5rem; }
  .py-1 { padding-top: 0.25rem; padding-bottom: 0.25rem; }
  .px-3 { padding-left: 0.75rem; padding-right: 0.75rem; }
  
  .focus\\:outline-none:focus { outline: none; }
  .focus\\:ring-2:focus { box-shadow: 0 0 0 2px var(--tw-ring-color); }
  .focus\\:ring-blue-500:focus { --tw-ring-color: #3b82f6; }
  .focus\\:border-transparent:focus { border-color: transparent; }
  
  .placeholder-gray-400::placeholder { color: #9ca3af; }
  
  .bg-blue-500\\/20 { background-color: rgba(59, 130, 246, 0.2); }
  .bg-green-800\\/30 { background-color: rgba(22, 101, 52, 0.3); }
  .bg-gray-800\\/60 { background-color: rgba(31, 41, 55, 0.6); }
  .bg-white\\/60 { background-color: rgba(255, 255, 255, 0.6); }
  .bg-gray-800\\/80 { background-color: rgba(31, 41, 55, 0.8); }
  .bg-white\\/80 { background-color: rgba(255, 255, 255, 0.8); }
  .border-gray-700\\/50 { border-color: rgba(55, 65, 81, 0.5); }
  .border-white\\/20 { border-color: rgba(255, 255, 255, 0.2); }
  .border-gray-200\\/50 { border-color: rgba(229, 231, 235, 0.5); }
  
  .bg-clip-text { -webkit-background-clip: text; background-clip: text; }
  .text-transparent { color: transparent; }
  
  .from-white { --tw-gradient-from: #ffffff; --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to, rgba(255, 255, 255, 0)); }
  .to-gray-300 { --tw-gradient-to: #d1d5db; }
  .from-gray-800 { --tw-gradient-from: #1f2937; --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to, rgba(31, 41, 55, 0)); }
  .to-gray-600 { --tw-gradient-to: #4b5563; }
  
  @media (min-width: 768px) {
    .md\\:grid-cols-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  }
`;

const TimezoneScheduler = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [userLocation, setUserLocation] = useState('Toronto, Canada');
  const [friendLocation, setFriendLocation] = useState('Sydney, Australia');
  const [userTimezone, setUserTimezone] = useState('America/Toronto');
  const [friendTimezone, setFriendTimezone] = useState('Australia/Sydney');
  const [events, setEvents] = useState([]);
  const [inputText, setInputText] = useState('');
  const [overlappingTimes, setOverlappingTimes] = useState([]);
  const [isDarkMode, setIsDarkMode] = useState(true);

  // Sample events for demonstration
  useEffect(() => {
    const sampleEvents = [
      {
        id: 1,
        title: 'Work',
        startTime: '09:00',
        endTime: '17:00',
        date: new Date().toISOString().split('T')[0],
        type: 'busy',
        user: 'you'
      },
      {
        id: 2,
        title: 'Free time',
        startTime: '19:00',
        endTime: '23:00',
        date: new Date().toISOString().split('T')[0],
        type: 'free',
        user: 'you'
      }
    ];
    setEvents(sampleEvents);
  }, []);

  // Enhanced natural language processing
  const parseNaturalLanguage = (text) => {
    const lowerText = text.toLowerCase().trim();
    
    // More comprehensive time patterns
    const timePatterns = [
      // 12-hour format: 6pm, 10:30am, 11 pm
      /(\d{1,2})(?::(\d{2}))?\s*(am|pm)/gi,
      // 24-hour format: 18:00, 22:30, 6
      /(\d{1,2})(?::(\d{2}))?(?!\s*(am|pm))/gi
    ];
    
    // Activity/Status keywords
    const busyKeywords = ['work', 'working', 'job', 'office', 'meeting', 'school', 'class', 'study', 'studying', 'exam', 'busy', 'occupied', 'unavailable', 'appointment', 'doctor', 'dentist', 'interview'];
    const freeKeywords = ['free', 'available', 'break', 'lunch', 'dinner', 'evening', 'night', 'weekend', 'holiday', 'vacation', 'off', 'rest'];
    const sleepKeywords = ['sleep', 'sleeping', 'bed', 'bedtime', 'nap', 'napping', 'rest', 'tired'];
    
    // Extract times
    let times = [];
    timePatterns.forEach(pattern => {
      let match;
      const regex = new RegExp(pattern.source, pattern.flags);
      while ((match = regex.exec(text)) !== null) {
        times.push({
          original: match[0],
          hour: parseInt(match[1]),
          minute: parseInt(match[2]) || 0,
          ampm: match[3],
          index: match.index
        });
      }
    });
    
    // Sort times by their position in text
    times.sort((a, b) => a.index - b.index);
    
    // Convert to 24-hour format
    const convertTo24Hour = (timeObj) => {
      let { hour, minute, ampm } = timeObj;
      
      if (ampm) {
        if (ampm.toLowerCase() === 'pm' && hour !== 12) hour += 12;
        if (ampm.toLowerCase() === 'am' && hour === 12) hour = 0;
      } else {
        // Handle 24-hour format or ambiguous cases
        if (hour > 12) {
          // Already in 24-hour format
        } else if (hour < 7) {
          // Assume PM for hours 1-6 unless it's clearly AM context
          if (!lowerText.includes('morning') && !lowerText.includes('am')) {
            hour += 12;
          }
        }
      }
      
      return `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
    };
    
    // Determine event type
    let eventType = 'busy';
    let title = 'Event';
    
    // Check for specific activity types
    if (busyKeywords.some(keyword => lowerText.includes(keyword))) {
      eventType = 'busy';
      if (lowerText.includes('work')) title = 'Work';
      else if (lowerText.includes('school') || lowerText.includes('class')) title = 'School';
      else if (lowerText.includes('meeting')) title = 'Meeting';
      else if (lowerText.includes('appointment')) title = 'Appointment';
      else title = 'Busy';
    } else if (freeKeywords.some(keyword => lowerText.includes(keyword))) {
      eventType = 'free';
      title = 'Free time';
    } else if (sleepKeywords.some(keyword => lowerText.includes(keyword))) {
      eventType = 'busy';
      title = 'Sleep';
    }
    
    // Extract date
    let eventDate = new Date().toISOString().split('T')[0]; // Default to today
    
    // Check for day references
    const tomorrowMatch = lowerText.match(/(tomorrow)/);
    const dayMatch = lowerText.match(/(monday|tuesday|wednesday|thursday|friday|saturday|sunday)/i);
    const dateMatch = lowerText.match(/(\d{1,2})[\/\-](\d{1,2})/);
    
    if (tomorrowMatch) {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      eventDate = tomorrow.toISOString().split('T')[0];
    } else if (dayMatch) {
      const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
      const targetDay = days.indexOf(dayMatch[1].toLowerCase());
      const today = new Date();
      const currentDay = today.getDay();
      const daysUntilTarget = (targetDay + 7 - currentDay) % 7;
      const targetDate = new Date(today);
      targetDate.setDate(today.getDate() + (daysUntilTarget === 0 ? 7 : daysUntilTarget));
      eventDate = targetDate.toISOString().split('T')[0];
    } else if (dateMatch) {
      const month = parseInt(dateMatch[1]) - 1; // JavaScript months are 0-indexed
      const day = parseInt(dateMatch[2]);
      const year = new Date().getFullYear();
      const date = new Date(year, month, day);
      eventDate = date.toISOString().split('T')[0];
    }
    
    // Handle different time scenarios
    if (times.length >= 2) {
      // Two or more times found - assume start and end time
      const startTime = convertTo24Hour(times[0]);
      const endTime = convertTo24Hour(times[1]);
      
      return {
        title,
        startTime,
        endTime,
        date: eventDate,
        type: eventType,
        user: 'you'
      };
    } else if (times.length === 1) {
      // One time found - assume it's start time, add default duration
      const startTime = convertTo24Hour(times[0]);
      const startHour = parseInt(startTime.split(':')[0]);
      const endHour = startHour + (eventType === 'free' ? 2 : 1); // 2 hours for free time, 1 for busy
      const endTime = `${endHour.toString().padStart(2, '0')}:${startTime.split(':')[1]}`;
      
      return {
        title,
        startTime,
        endTime,
        date: eventDate,
        type: eventType,
        user: 'you'
      };
    } else {
      // No specific times found, but we can still create an event with default times
      if (lowerText.includes('morning')) {
        return {
          title,
          startTime: '09:00',
          endTime: '12:00',
          date: eventDate,
          type: eventType,
          user: 'you'
        };
      } else if (lowerText.includes('afternoon')) {
        return {
          title,
          startTime: '13:00',
          endTime: '17:00',
          date: eventDate,
          type: eventType,
          user: 'you'
        };
      } else if (lowerText.includes('evening')) {
        return {
          title,
          startTime: '18:00',
          endTime: '22:00',
          date: eventDate,
          type: eventType,
          user: 'you'
        };
      } else if (lowerText.includes('night')) {
        return {
          title,
          startTime: '20:00',
          endTime: '23:00',
          date: eventDate,
          type: eventType,
          user: 'you'
        };
      }
    }
    
    return null;
  };

  // Generate calendar days
  const generateCalendarDays = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - firstDay.getDay());
    
    const days = [];
    for (let i = 0; i < 42; i++) {
      const day = new Date(startDate);
      day.setDate(startDate.getDate() + i);
      days.push(day);
    }
    return days;
  };

  const handleInputSubmit = () => {
    if (!inputText.trim()) return;
    
    const parsedEvent = parseNaturalLanguage(inputText);
    if (parsedEvent) {
      const newEvent = {
        ...parsedEvent,
        id: Date.now()
      };
      setEvents([...events, newEvent]);
      setInputText('');
    }
  };

  const formatTimeInTimezone = (date, timezone) => {
    return date.toLocaleString('en-US', {
      timeZone: timezone,
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  const getEventsForDate = (date) => {
    const dateStr = date.toISOString().split('T')[0];
    return events.filter(event => event.date === dateStr);
  };

  const calendarDays = generateCalendarDays();
  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'];

  const themeClasses = {
    // Main background
    background: isDarkMode 
      ? 'min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black' 
      : 'min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50',
    
    // Header
    header: isDarkMode 
      ? 'bg-gray-800/80 backdrop-blur-sm border-b border-gray-700 sticky top-0 z-10' 
      : 'bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-10',
    
    // Cards
    card: isDarkMode 
      ? 'bg-gray-800/60 backdrop-blur-sm rounded-3xl shadow-2xl border border-gray-700/50' 
      : 'bg-white/60 backdrop-blur-sm rounded-3xl shadow-xl border border-white/20',
    
    // Text
    primaryText: isDarkMode ? 'text-white' : 'text-gray-800',
    secondaryText: isDarkMode ? 'text-gray-300' : 'text-gray-600',
    
    // Calendar
    calendarDay: isDarkMode 
      ? 'bg-gray-800 border-gray-700 text-white hover:bg-gray-700' 
      : 'bg-white border-gray-200 hover:shadow-md',
    
    calendarDayInactive: isDarkMode 
      ? 'bg-gray-900 border-gray-800 text-gray-500' 
      : 'bg-gray-50 border-gray-100 text-gray-400',
    
    // Input
    input: isDarkMode 
      ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
      : 'bg-gray-50 border-gray-200',
    
    // Buttons
    button: isDarkMode 
      ? 'hover:bg-gray-700' 
      : 'hover:bg-gray-100',
    
    // Event items
    eventContainer: isDarkMode ? 'bg-gray-700' : 'bg-gray-50'
  };

  return (
    <React.Fragment>
      <style>{globalStyles}</style>
      <div className={themeClasses.background}>
        <div className={themeClasses.header}>
          <div className="max-w-6xl mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <h1 className={`text-2xl font-semibold ${isDarkMode ? 'bg-gradient-to-r from-white to-gray-300' : 'bg-gradient-to-r from-gray-800 to-gray-600'} bg-clip-text text-transparent`}>
                  TimeSync
                </h1>
              </div>
              
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setIsDarkMode(!isDarkMode)}
                  className={`p-2 rounded-full transition-colors ${themeClasses.button}`}
                >
                  {isDarkMode ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5 text-gray-600" />}
                </button>
                
                <div className={`flex items-center space-x-4 text-sm ${themeClasses.secondaryText}`}>
                  <div className="flex items-center space-x-1">
                    <MapPin className="w-4 h-4" />
                    <span>{userLocation}</span>
                  </div>
                  <div className={`w-px h-4 ${isDarkMode ? 'bg-gray-600' : 'bg-gray-300'}`}></div>
                  <div className="flex items-center space-x-1">
                    <MapPin className="w-4 h-4" />
                    <span>{friendLocation}</span>
                  </div>
                </div>
              </div>