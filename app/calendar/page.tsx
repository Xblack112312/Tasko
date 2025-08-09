"use client";
import Calendar from '@/components/Calendar'
import { SessionProvider } from 'next-auth/react'
import React from 'react'

const page = () => {
  return (
    <main className="w-screen h-screen overflow-hidden flex flex-col">
        <SessionProvider>
        <Calendar />
        </SessionProvider>
    </main>
  )
}

export default page