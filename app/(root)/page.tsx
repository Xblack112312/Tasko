"use client";
import { useSession } from "next-auth/react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Separator } from "@/components/ui/separator";
import { Edit, Trash, LoaderCircle, Plus, CheckCircle } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Switch } from "@/components/ui/switch";
import { GetTrueDate } from "@/lib/utils";

const Home = () => {
  const { data: session, status } = useSession();

  const [AddTaskModel, setAddTaskModel] = useState(false);
  const [Isloading, setIsloading] = useState(false);
  const [IsTaskloading, setIsTaskloading] = useState(false);
  const [IsListloading, setIsListloading] = useState(false);
  const [taskname, setTaskname] = useState("");
  const [tasktitle, setTaskTitle] = useState("");
  const [ExpiryDate, setExpiryDate] = useState("");

  const [_id, set_id] = useState("");
  const [cta_id, setcta_id] = useState("");

  const [complete, setComplete] = useState(false);
  const [OpenTaskList, setOpenTaskList] = useState(false);

  const [OpenUpdate, setOpenUpdate] = useState(false);

  const [Tasks, SetTasks] = useState([]);
  const [IsUpdateloading, setIsUpdateloading] = useState(false);

  const router = useRouter();

  const handleAddTask = async () => {
    try {
      setIsListloading(true);

      if (!tasktitle || !setExpiryDate) {
        setIsListloading(false);
        toast.error("Please fill all required fields");
        return;
      }

      const res = await fetch("/api/tasks/pushdata", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: _id,
          task: {
            title: tasktitle,
            completed: complete,
            expireDate: new Date(ExpiryDate), // ✅ convert to Date
          },
        }),
      });

      const data = await res.json();

      if (data.success) {
        toast.success("Task added!");
        setOpenTaskList(false);
        setIsListloading(false);
        setTaskTitle("");
        setComplete(false);
        setExpiryDate("");
        set_id("");
        GetTasks();
      } else {
        setIsListloading(false);
        toast.error(data.message || "Failed to add task");
      }
    } catch (error) {
      console.log(error);
    }
  };

  const GetTasks = async () => {
    try {
      if (status === "unauthenticated") {
        router.replace("/sign-in");
      } else {
        //Loading
        setIsTaskloading(true);

        //fetch or get all tasks from api
        const response = await fetch("/api/tasks/get-tasks", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: session?.user?.email }),
        });

        //get response
        const data = await response.json();

        //check if the process get success or no
        if (data?.success) {
          setIsTaskloading(false);
          SetTasks(data?.tasks);
        } else {
          setIsTaskloading(false);
          toast(data?.message);
        }
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (status === "authenticated") {
      GetTasks();
    } else if (status === "unauthenticated") {
      router.replace("/sign-in");
    }
  }, [status, router]);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/sign-in");
    }
  }, [status, router]);

    useEffect(() => {
      console.log(session);
  }, [session]);

  const AddTaskName = async () => {
    try {
      if (status === "unauthenticated") {
        router.replace("/sign-in");
      } else {
        // start Loading
        setIsloading(true);

        // send data to api
        const response = await fetch("/api/tasks/addtask", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name: taskname, email: session?.user?.email }),
        });

        //get response
        const data = await response.json();

        if (data?.success) {
          // if process get success will?
          toast.success("Task Added Successfully.");
          setAddTaskModel(false);
          setIsloading(false);
          GetTasks();
        } else {
          toast.error(data?.message);
          setAddTaskModel(false);
          setIsloading(false);
        }
      }
    } catch (error) {
      console.log(error);
    }
  };

  const HandleDeleteCategory = async (_id: string) => {
    try {
      setIsListloading(true);

      if (status === "unauthenticated") {
        setIsListloading(false);
        router.replace("/sign-in");
      } else {
        // send category id to api to delete category
        const response = await fetch("/api/tasks/deletecategory", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ TaskId: _id }),
        });

        //get response from api
        const data = await response.json();

        //check if process get success or no
        if (data?.success) {
          setIsListloading(false);
          toast.success(data?.message);
          GetTasks();
        } else {
          setIsListloading(false);
          toast.error(data?.message);
          GetTasks();
        }
      }
    } catch (error) {
      console.log(error);
      toast(error as string);
    }
  };

  const updateTask = async () => {
    try {
      setIsUpdateloading(true);

      if (!tasktitle || !ExpiryDate) {
        setIsUpdateloading(false);
        toast.error("Title and Expiry Date is Required.");
        return;
      } else {
        if (status === "authenticated") {
          const response = await fetch("/api/tasks/updatetask", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              listId: cta_id,
              taskId: _id,
              title: tasktitle,
              expireDate: ExpiryDate,
            }),
          });

          const data = await response.json();

          if (data?.success) {
            toast.success("Task Updated Successfully");
            setTaskTitle("");
            setExpiryDate("");
            set_id("");
            setcta_id("");
            setIsUpdateloading(false);
            setOpenUpdate(false);
            GetTasks();
          } else {
            toast.error(data?.message);
            setTaskTitle("");
            setExpiryDate("");
            set_id("");
            setcta_id("");
            setIsUpdateloading(false);
            setOpenUpdate(true);

            GetTasks();
          }
        } else {
          router.replace("/sign-in");
          setIsUpdateloading(false);
        }
      }
    } catch (error) {
      console.log(error);
      toast(error as string);
    }
  };

  const handleDelete = async (id: string, taskTitle: string) => {
    try {
      if (status === "unauthenticated") {
        router.replace("/sign-in");
      } else {
        // delete the task from tasklist
        const response = await fetch("/api/tasks/delete", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id, taskTitle }),
        });

        //get response
        const data = await response.json();

        //check if deleting proccess has been success or no
        if (data?.success) {
          toast.success("Task has been Deleted from Task List");
          set_id("");
          GetTasks();
        } else {
          toast.error(data?.message);
        }
      }
    } catch (error) {
      console.log(error);
      toast(error as string);
    }
  };

  const DoneTask = async (
    taskId: string,
    listId: string,
    currentValue: boolean
  ) => {
    try {
      if (status !== "authenticated") {
        router.replace("/sign-in");
        return;
      }

      const response = await fetch("/api/tasks/mark", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          taskId,
          listId,
          value: !currentValue,
          email: session?.user?.email,
          username: session?.user?.name, // ✅ required
        }),
      });

      const data = await response.json();

      if (data?.success) {
        toast.success(data?.message);
        GetTasks(); // refresh UI
      } else {
        toast.error(data?.message);
      }
    } catch (error) {
      console.log(error);
      toast("Error updating task");
    }
  };

  return (
    <section className="ml-10 md:ml-16 mt-20 flex flex-col items-start">
      <Dialog open={OpenTaskList} onOpenChange={setOpenTaskList}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-xl font-semibold text-center">
              Add Task Into?
            </DialogTitle>
            <div className="flex items-start flex-col gap-y-1">
              <label className="text-lg font-medium">Task Name</label>
              <input
                required
                value={tasktitle}
                onChange={(e) => setTaskTitle(e.target.value)}
                type="text"
                placeholder="Task Name"
                className="p-3 rounded-md text-black border border-solid border-[#E0E0E0] placeholder:text-[#757575] focus:!border-[#cdc9c9] font-medium w-[280px] md:w-[300px] lg:w-[400px]"
              />
            </div>

            <div className="flex items-start flex-col gap-y-1">
              <label className="text-lg font-medium">Finish Date</label>
              <input
                required
                value={ExpiryDate}
                onChange={(e) => setExpiryDate(e.target.value)}
                type="date"
                className="p-3 rounded-md text-black border border-solid border-[#E0E0E0] placeholder:text-[#757575] focus:!border-[#cdc9c9] font-medium  w-[280px] md:w-[300px] lg:w-[400px]"
              />
            </div>

            <div className="flex w-[280px] md:w-[300px] lg:w-[400px] justify-between items-center flex-row gap-y-1">
              <label className="text-lg font-medium">Complete:</label>
              <Switch
                checked={complete}
                onCheckedChange={setComplete}
                className="!cursor-pointer h-6
                     data-[state=checked]:bg-green-500
    relative
    before:content-['']
    before:absolute
    before:top-[2px]
    before:left-[2px]
    before:h-5
    before:w-5
    before:transition-transform
    data-[state=checked]:before:translate-x-6"
              />
            </div>

            <div className="flex flex-col items-center gap-y-2">
              <button
                onClick={handleAddTask}
                className="p-3 cursor-pointer hover:bg-zinc-900 rounded-lg bg-black text-white  w-[280px] md:w-[300px] lg:w-[400px] flex items-center gap-2 text-center justify-center font-medium mt-3 transition-all ease-in-out duration-200"
              >
                {IsListloading ? (
                  <LoaderCircle size={22} className="animate-spin" />
                ) : null}{" "}
                Yes, Add
              </button>
              <button
                onClick={() => setOpenTaskList(false)}
                className="text-black bg-gray-400/25 p-3 w-[280px] md:w-[300px] lg:w-[400px] flex items-center gap-2 text-center justify-center rounded-lg cursor-pointer font-medium transition-all ease-in-out duration-200 hover:bg-gray-400/40"
              >
                Cancel
              </button>
            </div>
          </DialogHeader>
        </DialogContent>
      </Dialog>

      <Dialog open={OpenUpdate} onOpenChange={setOpenUpdate}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-xl font-semibold text-center">
              Update Task?
            </DialogTitle>
            <div className="flex items-start flex-col gap-y-1">
              <label className="text-lg font-medium">Task Title</label>
              <input
                required
                value={tasktitle}
                onChange={(e) => setTaskTitle(e.target.value)}
                type="text"
                placeholder="Task Title"
                className="p-3 rounded-md text-black border border-solid border-[#E0E0E0] placeholder:text-[#757575] focus:!border-[#cdc9c9] font-medium w-[280px] md:w-[300px] lg:w-[400px]"
              />
            </div>

            <div className="flex items-start flex-col gap-y-1">
              <label className="text-lg font-medium">Finish Date</label>
              <input
                required
                value={ExpiryDate}
                onChange={(e) => setExpiryDate(e.target.value)}
                type="date"
                className="p-3 rounded-md text-black border border-solid border-[#E0E0E0] placeholder:text-[#757575] focus:!border-[#cdc9c9] font-medium  w-[280px] md:w-[300px] lg:w-[400px]"
              />
            </div>

            <div className="flex flex-col items-center gap-y-2">
              <button
                onClick={updateTask}
                className="p-3 cursor-pointer hover:bg-zinc-900 rounded-lg bg-black text-white  w-[280px] md:w-[300px] lg:w-[400px] flex items-center gap-2 text-center justify-center font-medium mt-3 transition-all ease-in-out duration-200"
              >
                {IsUpdateloading ? (
                  <LoaderCircle size={22} className="animate-spin" />
                ) : null}{" "}
                Yes, Update
              </button>
              <button
                onClick={() => setOpenUpdate(false)}
                className="text-black bg-gray-400/25 p-3 w-[280px] md:w-[300px] lg:w-[400px] flex items-center gap-2 text-center justify-center rounded-lg cursor-pointer font-medium transition-all ease-in-out duration-200 hover:bg-gray-400/40"
              >
                Cancel
              </button>
            </div>
          </DialogHeader>
        </DialogContent>
      </Dialog>

      <Dialog open={AddTaskModel} onOpenChange={setAddTaskModel}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-xl font-medium text-center">
              Add Categpry
            </DialogTitle>
            <div className="flex items-start flex-col">
              <div className="flex items-start flex-col">
                <label className="text-lg font-medium">Category Name</label>
                <input
                  required
                  value={taskname}
                  onChange={(e) => setTaskname(e.target.value)}
                  type="text"
                  placeholder="Category Name"
                  className="p-3 rounded-md text-black border border-solid border-[#E0E0E0] placeholder:text-[#757575] focus:!border-[#cdc9c9] font-medium w-[280px] md:w-[300px] lg:w-[450px]"
                />
              </div>
            </div>
            <div className="flex items-center flex-col md:flex-row ml-auto mr-auto gap-5 justify-center">
              <button
                onClick={() => setAddTaskModel(false)}
                className="!cursor-pointer bg-gray-500/10 hover:transition-all hover:duration-150 hover:ease-in-out hover:bg-gray-500/20 p-3 font-medium rounded-lg w-[280px] md:w-[210px] text-black"
              >
                Cancel
              </button>
              <button
                onClick={AddTaskName}
                className="bg-black text-center flex gap-2 items-center justify-center text-white font-medium p-3 rounded-xl w-[280px] md:w-[210px] cursor-pointer transition-all ease-in-out duration-150 hover:bg-zinc-900 "
              >
                {Isloading ? (
                  <LoaderCircle size={22} className="animate-spin" />
                ) : null}{" "}
                Yes, Add Category
              </button>
            </div>
          </DialogHeader>
        </DialogContent>
      </Dialog>
      <h1 className="text-2xl font-medium leading-[26px] text-black mt-8">
        Home
      </h1>
      <article className="bg-neutral-100 relative rounded-xl w-[300px] flex items-center gap-3 md:w-[500px] lg:w-[999px] mt-5">
        <Image
          src="/images/ills.png"
          className="w-auto h-auto animate-bounce"
          width={100}
          height={500}
          alt="ill"
          loading="lazy"
        />
        <div className="flex flex-col md:flex-row gap-5 items-center justify-between w-[900px] p-3">
          <div className="flex flex-col items-start">
            <h2 className="text-2xl font-semibold ">
              👏 What is Tasko.
            </h2>
            <p className="text-sm text-zinc-700 ">
             tasko is task management platform but it's not like any task manager app you can manage your tasks with professional way you will say which professional way like when you complete task you'll get email when you complete at least 1 tasks
            </p>
          </div>
        </div>
      </article>
      <h1 className="text-2xl font-medium leading-[26px] text-black mt-8">
        My Categories
      </h1>
      <button
        onClick={() => setAddTaskModel(true)}
        className="p-3 rounded-lg font-medium bg-black text-white mt-5 w-[250px] transition-all duration-200 ease-in-out hover:bg-black/70 cursor-pointer"
      >
        Add Category
      </button>
      <Separator className="mt-4 h-1 !w-[300px] md:!w-[500px] lg:!w-[1000px]" />
      {IsTaskloading ? (
        <div className="mt-3 flex flex-col items-center gap-2">
          <div className="flex items-center gap-2 ">
            <LoaderCircle size={22} className="animate-spin" />
            <p className="text-lg font-semibold">Loading...</p>
          </div>
          <span className="text-sm text-gray-500 leading-[24px]">
            Waiting for Tasks Load
          </span>
        </div>
      ) : (
        <div className="flex flex-col items-start gap-y-4">
          {Tasks?.length === 0 ? 
            <div className="flex flex-col items-center ml-auto mr-auto gap-y-2 mt-3">
                <h2 className="text-lg font-medium">Categories Not Found</h2>
                <span className="text-sm text-zinc-500">Categories not found, please Create new Category</span>
            </div>
           :            
          Tasks?.map((cta: any, index: number) => (
            <article key={index} className="flex flex-col gap-y-4">
              <div className="flex items-center gap-2 mt-4">
                <h3 className="text-2xl font-medium">{cta?.name}</h3>
                <Trash
                  onClick={() => HandleDeleteCategory(cta?._id)}
                  size={22}
                  className="text-black transition-all ease-in-out duration-150 hover:text-black/70 cursor-pointer"
                />
              </div>
              {cta?.tasks?.length === 0 ? 
                <div className="flex flex-col items-center gap-y-2 mt-3">
                <h2 className="text-lg font-medium">Tasks Not Found</h2>
                <span className="text-sm text-zinc-500">Tasks not found, please Create new Task</span>
            </div>
               : 
               cta?.tasks.map((item: any, index: number) => (
                 <div
                   key={index}
                   className="flex flex-row items-center w-[300px] md:w-[500px] lg:w-[1000px] bg-neutral-50 rounded-2xl p-2 justify-between"
                 >
                   <div className="flex items-center gap-2">
                     <Trash
                       onClick={() => handleDelete(cta?._id, item?.title)}
                       size={22}
                       className="cursor-pointer"
                     />
                     <CheckCircle
                       onClick={() =>
                         DoneTask(item?._id, cta?._id, item?.completed)
                       }
                       size={22}
                       fill={item?.completed ? "#22c55e" : "#fff"} // Tailwind green-500
                       stroke={item?.completed ? "#fff" : "#000"}
                       className={`cursor-pointer rounded-full p-1 transition-all duration-300 ${
                         item?.completed ? "bg-green-500" : "bg-gray-300"
                       } hover:scale-105`}
                     />
                   </div>
 
                   <div className="flex items-center gap-5">
                     <p className="font-medium text-lg">{item?.title}</p>
                     <span className="text-sm">
                       {GetTrueDate(item?.expireDate)}
                     </span>
                   </div>
 
                   <Edit
                     onClick={() => {
                       setOpenUpdate(true);
                       set_id(item?._id); // task id
                       setcta_id(cta?._id); // list id
                       setTaskTitle(item?.title);
                       setExpiryDate(item?.expireDate?.slice(0, 10));
                     }}
                     className="cursor-pointer"
                   />
                 </div>
               ))
               }
              <button
                onClick={() => {
                  setOpenTaskList(true);
                  set_id(cta?._id);
                }}
                className="w-[300px] md:w-[500px] lg:w-[1000px] bg-gray-400/15 flex items-center justify-center text-center font-medium cursor-pointer gap-2 p-3 rounded-lg mt-3 transition-all ease-in-out duration-150 hover:bg-gray-400/20 text-black"
              >
                <Plus size={22} />
                Add Something Into Task List
              </button>
            </article>
           ))
          }
        </div>
      )}
    </section>
  );
}

export default Home