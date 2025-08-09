"use client";
import { useSession, signOut } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import React, { useState } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils"; // ShadCN utility for class merging

const Navbar = () => {
  const path = usePathname();
  const { data: session, status } = useSession();
  const [OpenDialog, setOpenDialog] = useState(false);
  const router = useRouter();

  const isLoading = status === "loading";

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 border-b right-0 p-2 z-50 bg-white h-[76px] flex items-center justify-between pr-[35px] pl-[35] md:plk-[55px] md:pr-[35px]",
        isLoading && "animate-pulse opacity-70 pointer-events-none"
      )}
    >
      {isLoading ? 
        <div className="w-[100px] h-9 rounded bg-gray-200 animate-pulse"></div>
       :       
      <h1 className="text-xl font-bold cursor-pointer" onClick={() => router.replace("/")}>
        Tasko
      </h1>
       }

      <div className="flex items-center gap-4">
        {isLoading ?         
        <div className="w-[100px] h-5 rounded bg-gray-200 animate-pulse"></div>
        :         
        <Link href="/">
          <p className={cn(
            "text-gray-600 transition-all duration-200 ease-in-out",
            path === "/" && "font-medium !text-black"
          )}>
            Home
          </p>
        </Link>
        }
           {isLoading ?         
        <div className="w-[100px] h-5 rounded bg-gray-200 animate-pulse"></div>
        :         
        <Link href="/calendar">
          <p className={cn(
            "text-gray-600 transition-all duration-200 ease-in-out",
            path === "/calendar" && "font-medium !text-black"
          )}>
            Calendar
          </p>
        </Link>
        }

        {status === "unauthenticated" ? (
          isLoading ? 
          <div className="w-[100px] h-7 rounded bg-gray-200 animate-pulse"></div>
          :
          <button
            onClick={() => router.replace("/sign-in")}
            className="p-2 bg-black w-[170px] text-white text-sm font-medium rounded-md cursor-pointer"
          >
            Sign In
          </button>
        ) : (
          isLoading ?
          <div className="w-8 h-8 rounded-full bg-gray-200 animate-pulse"></div>
          :
          <div>
            <DropdownMenu>
              <DropdownMenuTrigger className="focus:border-none focus:outline-none border-none outline-none">
                <Image
                  src={session?.user?.image || "/icons/user.jpg"}
                  alt="image"
                  className="rounded-full cursor-pointer border-2 border-solid border-neutral-100"
                  width={40}
                  height={40}
                  loading="lazy"
                />
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuLabel className="font-semibold text-[17px]">
                  My Account
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="hover:!bg-sky-300/30 font-medium">
                  <p className="!cursor-pointer">Billing</p>
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => setOpenDialog(true)}
                  className="hover:!bg-red-400/30 font-medium"
                >
                  <p className="!cursor-pointer">Sign Out</p>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Dialog open={OpenDialog} onOpenChange={setOpenDialog}>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle className="text-center text-2xl font-medium">
                    Are you absolutely sure?
                  </DialogTitle>
                  <DialogDescription className="flex items-center flex-col gap-3">
                    Are you sure? You will lose access to your account.
                  </DialogDescription>
                  <div className="flex items-center flex-col md:flex-row  gap-3">
                    <button
                      onClick={() => setOpenDialog(false)}
                      className="bg-gray-500/10 cursor-pointer hover:bg-gray-500/20 p-3 font-medium rounded-lg w-[280px] md:w-[230px] text-black"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={() => signOut()}
                      className="bg-red-500 cursor-pointer hover:bg-red-500/80 p-3 font-medium rounded-lg w-[280px] md:w-[230px] text-white"
                    >
                      Yes, Sign Out
                    </button>
                  </div>
                </DialogHeader>
              </DialogContent>
            </Dialog>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
