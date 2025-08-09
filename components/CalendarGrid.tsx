"use client";
import dayjs from "dayjs";
import { cn, getTextColor } from "@/lib/utils";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { CheckCircle } from "lucide-react";
import { toast } from "sonner";

export default function CalendarGrid({
  date,
  selectedDate,
  onDateClick,
}: {
  date: any;
  selectedDate: any;
  onDateClick: (day: any) => void;
}) {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [Tasks, setTasks] = useState<any[]>([]);

  const today = dayjs();
  const startOfMonth = date.startOf("month");
  const endOfMonth = date.endOf("month");
  const startDate = startOfMonth.startOf("week");
  const endDate = endOfMonth.endOf("week");

  const days = [];
  let day = startDate;

  while (day.isBefore(endDate)) {
    days.push(day);
    day = day.add(1, "day");
  }

  const HandleMarkasCompleted = async (
    listId: string,
    taskId: string,
    matchingTask: any
  ) => {
    try {
      if (status === "unauthenticated") {
        router.replace("/sign-in");
        return;
      }

      const response = await fetch("/api/tasks/mark", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          listId,
          taskId,
          value: !matchingTask.completed,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setTasks((prevTasks) =>
          prevTasks.map((task) =>
            task._id === taskId
              ? { ...task, completed: !matchingTask.completed }
              : task
          )
        );
        toast("Marked as Completed Successfully");
      } else {
        toast(data.message);
      }
    } catch (error) {
      console.error("Error marking task as completed:", error);
    }
  };

  const GetDates = async () => {
    try {
      if (status === "unauthenticated") {
        router.replace("/sign-in");
      } else if (status === "authenticated") {
        const response = await fetch("/api/tasks/getitledata", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: session?.user?.email }),
        });

        const results = await response.json();
        if (results?.success) {
          setTasks(results.data);
        }
      }
    } catch (error) {
      console.log("Fetch error:", error);
    }
  };

  const UpdateTaskStyle = async ({
    listId,
    taskId,
    color,
    textcolor,
    fontWeight,
    bgt,
  }: {
    listId: string;
    taskId: string;
    color?: string;
    textcolor?: string;
    fontWeight?: string;
    bgt?: string;
  }) => {
    try {
      const response = await fetch("/api/tasks/changecolor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          listId,
          taskId,
          color,
          textcolor,
          fontWeight,
          bgt,
        }),
      });

      const data = await response.json();

      if (data.success) {
        toast("Style updated");
        GetDates(); // ✅ Refresh UI
      } else {
        toast(data.message);
      }
    } catch (err) {
      toast("Failed to update style");
      console.error(err);
    }
  };

  useEffect(() => {
    GetDates();
  }, [status, session, router]);

  return (
    <div className="grid grid-cols-2 sm:grid-cols-7 gap-[4px] h-full text-sm">
      {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((dayName) => (
        <div
          key={dayName}
          className="text-center font-semibold py-2 text-muted-foreground hidden sm:block"
        >
          {dayName}
        </div>
      ))}

      {days.map((d, index) => {
        const isToday = d.isSame(today, "day");
        const isInactive = d.month() !== date.month();
        const isSelected = d.isSame(selectedDate, "day");

        const matchingTask = Tasks.find((task) =>
          dayjs(task.expireDate).isSame(d, "day")
        );

        const completed = matchingTask?.completed ?? false;

        return (
          <DropdownMenu key={index}>
            <DropdownMenuTrigger
              onClick={() => onDateClick(d)}
              className={cn(
                "rounded-xl border cursor-pointer p-3 w-full min-h-[80px] flex flex-col items-start justify-start transition-all sm:min-h-[100px]",
                isToday && "bg-blue-100 font-bold",
                isInactive && "text-gray-400",
                isSelected && "border-blue-500 ring-2 ring-blue-400"
              )}
              style={{
                backgroundColor: matchingTask?.color || undefined,
                fontWeight: matchingTask?.fontWeight || "normal",
                color: matchingTask?.textColor || "#000",
              }}
            >
              <div
                className="text-xl font-semibold text-center ml-auto mr-auto"
              >
                {d.date()}
              </div>

              {matchingTask && (
                <div className="flex flex-col gap-y-1 items-center ml-auto mr-auto text-center ">
                  <p
                    className={cn(
                      "text-sm font-medium mt-1 transition-all ease-in-out duration-300 ml-auto mr-auto text-center dark:text-green-300",
                      completed && "line-through "
                    )}
                    style={{
                      color: matchingTask?.textcolor || "#000000",
                      backgroundColor: matchingTask?.bgt || "",
                    }}
                  >
                    {matchingTask.title}
                  </p>
                </div>
              )}
            </DropdownMenuTrigger>

            {matchingTask ? 
            
            <DropdownMenuContent>
              {/* Task Background */}
              <DropdownMenuLabel>Background Color</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {[
                { color: "#2b7fff", name: "Light Blue", bg: "bg-blue-500" },
                { color: "#193cb8", name: "Dark Blue", bg: "bg-blue-800" },
                { color: "#efb100", name: "Light Yellow", bg: "bg-yellow-500" },
                { color: "#894b00", name: "Dark Yellow", bg: "bg-yellow-800" },
                { color: "#ff6900", name: "Light Orange", bg: "bg-orange-500" },
                { color: "#9f2d00", name: "Dark Orange", bg: "bg-orange-800" },
                { color: "#00a63e", name: "Light Green", bg: "bg-green-600" },
                { color: "#0d542b", name: "Dark Green", bg: "bg-green-900" },
              ].map(({ color, name, bg }) => (
                <DropdownMenuItem
                  key={color}
                  onClick={() =>
                    UpdateTaskStyle({
                      listId: matchingTask?.listId,
                      taskId: matchingTask?._id,
                      color,
                    })
                  }
                  className="flex items-center gap-2 cursor-pointer font-medium"
                >
                  <span className={`${bg} w-3.5 h-3.5 rounded-full`} />
                  {name}
                </DropdownMenuItem>
              ))}

              {/* Text Color */}
              <DropdownMenuLabel className="mt-2">Text Color</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {[
                { name: "Black", color: "#000000", bg: "bg-black" },
                { name: "White", color: "#ffffff", bg: "bg-white border" },
                { name: "Green", color: "#00a63e", bg: "bg-green-600" },
                { name: "Orange", color: "#ff6900", bg: "bg-orange-500" },
              ].map(({ name, color, bg }) => (
                <DropdownMenuItem
                  key={color}
                  onClick={() =>
                    UpdateTaskStyle({
                      listId: matchingTask?.listId,
                      taskId: matchingTask?._id,
                      textcolor: color,
                    })
                  }
                  className="flex items-center gap-2 cursor-pointer font-medium"
                >
                  <span className={`${bg} w-3.5 h-3.5 rounded-full`} />
                  {name}
                </DropdownMenuItem>
              ))}

              <DropdownMenuLabel className="mt-2">Height Task</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {[
                { name: "Black", color: "#000000", bg: "bg-black" },
                { name: "White", color: "#ffffff", bg: "bg-white border" },
                { name: "Green", color: "#00a63e", bg: "bg-green-600" },
                { name: "Orange", color: "#ff6900", bg: "bg-orange-500" },
              ].map(({ name, color, bg }) => (
                <DropdownMenuItem
                  key={color}
                  onClick={() =>
                    UpdateTaskStyle({
                      listId: matchingTask?.listId,
                      taskId: matchingTask?._id,
                      bgt: color,
                    })
                  }
                  className="flex items-center gap-2 cursor-pointer font-medium"
                >
                  <span className={`${bg} w-3.5 h-3.5 rounded-full`} />
                  {name}
                </DropdownMenuItem>
              ))}

              {/* Font Weight */}
              <DropdownMenuLabel className="mt-2">
                Font Weight
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              {["normal", "500", "bold"].map((weight) => (
                <DropdownMenuItem
                  key={weight}
                  onClick={() =>
                    UpdateTaskStyle({
                      listId: matchingTask?.listId,
                      taskId: matchingTask?._id,
                      fontWeight: weight,
                    })
                  }
                  className="cursor-pointer capitalize"
                >
                  {weight === "500" ? "Medium" : weight}
                </DropdownMenuItem>
              ))}

              {/* Mark Complete */}
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={() =>
                  HandleMarkasCompleted(
                    matchingTask?.listId,
                    matchingTask?._id,
                    matchingTask
                  )
                }
                className="flex items-center gap-2 cursor-pointer font-medium"
              >
                <CheckCircle
                  size={20}
                  className={completed ? "text-green-500" : "text-gray-400"}
                />
                {completed ? "Completed" : "Mark as complete"}
              </DropdownMenuItem>
            </DropdownMenuContent>
            : null}  
          </DropdownMenu>
        );
      })}
    </div>
  );
}
