"use client";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Menu, Calendar, User } from "lucide-react";
import Navbar from "./Navbar";
import { useState } from "react";
import CalenderSidebar from "./CalenderSidebar";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

export default function CalendarHeader({
  date,
  onPrev,
  onNext,
  onToday,
}: {
  date: any;
  onPrev: () => void;
  onNext: () => void;
  onToday: () => void;
}) {
  const [OpenMenu, setOpenMenu] = useState(false);

  return (
    <div>
      <Navbar />
      <CalenderSidebar open={OpenMenu} setopen={setOpenMenu} />

      <div className="flex items-center flex-col md:flex-row justify-between flex-wrap gap-4 mt-6 px-2 sm:px-0">
        {/* Left section */}
        <div className="flex items-center gap-4">
          <Menu onClick={() => setOpenMenu(true)} className="cursor-pointer w-6 h-6 hover:scale-105 transition" />

          <div className="flex flex-col">
            <h2 className="text-2xl font-bold tracking-tight">
              {date.format("MMMM")}
            </h2>
            <p className="text-sm text-muted-foreground">{date.format("YYYY")}</p>
          </div>
        </div>

        {/* Right section */}
        <div className="flex items-center gap-2">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" className="!cursor-pointer" size="icon" onClick={onPrev}>
                  <ChevronLeft className="w-4 h-4 !cursor-pointer" />
                </Button>
              </TooltipTrigger>
              <TooltipContent className="!bg-black !text-white font-medium">Previous Month</TooltipContent>
            </Tooltip>
          </TooltipProvider>

          <Button
            onClick={onToday}
            className="bg-gradient-to-r !cursor-pointer from-blue-500 to-indigo-500 text-white hover:from-blue-600 hover:to-indigo-600 transition"
          >
            Today
          </Button>

          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" className="!cursor-pointer" size="icon" onClick={onNext}>
                  <ChevronRight className="w-4 h-4 !cursor-pointer" />
                </Button>
              </TooltipTrigger>
              <TooltipContent className="text-white !bg-black font-medium">Next Month</TooltipContent>
            </Tooltip>
          </TooltipProvider>

          {/* Optional: Profile icon or date icon */}
        </div>
      </div>
    </div>
  );
}
