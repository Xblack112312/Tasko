"use client";
import Navbar from '@/components/Navbar';
import React from 'react';
import { SessionProvider } from "next-auth/react";
import { Toaster } from '@/components/ui/sonner';
import Message from '@/components/Message';

const Layout = ({ children } : { children: React.ReactNode }) => {
  return (
    <section>
      <SessionProvider>
        <Toaster />
        <Navbar />
        <Message />
        {children}
      </SessionProvider>
    </section>
  )
}

export default Layout