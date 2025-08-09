"use client";
import Navbar from '@/components/Navbar'
import React, { ReactNode } from 'react'
import { Toaster } from "@/components/ui/sonner";
import { SessionProvider } from "next-auth/react";

const Layout = ({ children }: { children: ReactNode }) => {
  return (
    <div>
        <SessionProvider>
        <Navbar />
        {children}
       <Toaster />
        </SessionProvider>
    </div>
  )
}

export default Layout