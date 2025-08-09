"use client";
import React, { useEffect, useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { ClipboardList, LoaderCircle, Plus } from "lucide-react";
import { toast } from "sonner";
import { GetTrueDate } from "@/lib/utils";

interface SidebarProps {
  open: boolean;
  setopen: (open: boolean) => void;
}

const CalenderSidebar = ({ open, setopen }: SidebarProps) => {
  const [Isloading, setIsloading] = useState(false);
  const [IsTaskloading, setIsTaskloading] = useState(false);
  const [taskname, setTaskname] = useState("");
  const [Tasks, SetTasks] = useState([]);
  const { data: session, status } = useSession();
  const router = useRouter();

  const GetTasks = async () => {
    try {
      if (status === "unauthenticated") {
        router.replace("/sign-in");
      } else {
        setIsTaskloading(true);
        const response = await fetch("/api/tasks/get-tasks", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: session?.user?.email }),
        });

        const data = await response.json();

        if (data?.success) {
          SetTasks(data?.tasks);
        } else {
          toast(data?.message);
        }

        setIsTaskloading(false);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (status === "authenticated") {
      GetTasks();
    }
  }, [status, router]);

  return (
    <Sheet open={open} onOpenChange={setopen}>
      <SheetContent side="left" className="overflow-y-auto">
        <SheetHeader>
          <SheetTitle className="flex items-start flex-col gap-2 p-2">
            <h2 className="flex items-center gap-2 font-bold text-3xl leading-relaxed">
            <ClipboardList size={23} /> My Tasks
            </h2>
          <p className="font-normal text-sm text-zinc-500">This is your tasks you added </p>
          </SheetTitle>
        </SheetHeader>

        <div className="px-3">
          {IsTaskloading ? (
            <div className="mt-3 flex flex-col items-center gap-2">
              <LoaderCircle className="animate-spin text-gray-500" size={28} />
              <p className="text-lg font-medium">Loading tasks...</p>
              <span className="text-sm text-muted-foreground">
                Please wait a moment
              </span>
            </div>
          ) : (
            <div className="mt-3">
              {Tasks?.map((item: any, index: number) => (
                <div key={index} className="space-y-3">
                  <h2 className="text-2xl font-bold text-black dark:text-white">
                    {item?.name}
                  </h2>

                  <div className="space-y-4">
                    {item?.tasks.map((cta: any, index: number) => (
                      <div
                        key={index}
                        className="border-b mt-5"
                      >
                        <p className="font-semibold text-lg text-gray-800 dark:text-white">
                          {cta?.title}
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                          {GetTrueDate(cta?.expireDate)}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default CalenderSidebar;
