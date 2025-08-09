'use client';

import { useState } from 'react';
import dayjs from 'dayjs';
import { Card, CardContent } from '@/components/ui/card';
import CalendarHeader from './CalendarHeader';
import CalendarGrid from './CalendarGrid';
import { Toaster } from './ui/sonner';

export default function Calendar() {
  const [currentDate, setCurrentDate] = useState(dayjs());
  const [selectedDate, setSelectedDate] = useState(dayjs());

  const handlePrev = () => setCurrentDate(prev => prev.subtract(1, 'month'));
  const handleNext = () => setCurrentDate(prev => prev.add(1, 'month'));
  const handleToday = () => setCurrentDate(dayjs());

  const handleDateClick = (day: any) => {
    setSelectedDate(day);
  };

  return (
    <Card className="w-full h-full rounded-none border-none shadow-none">
      <Toaster />
      <CardContent className="p-4 sm:p-6 gap-y-6 flex flex-col h-full">
        <CalendarHeader
          date={currentDate}
          onPrev={handlePrev}
          onNext={handleNext}
          onToday={handleToday}
        />
        <div className="flex-1 overflow-auto">
          <CalendarGrid
            date={currentDate}
            selectedDate={selectedDate}
            onDateClick={handleDateClick}
          />
        </div>
      </CardContent>
    </Card>
  );
}
