"use client";
import React, { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import Image from "next/image";
import Link from "next/link";
import { LoaderCircle } from "lucide-react";
import { useRouter } from "next/navigation";

import { toast } from "sonner";
import { signIn, useSession } from "next-auth/react";

const formSchema = z.object({
  name: z.string().min(3).max(50),
  email: z.string().email(),
  password: z.string().min(8).max(50),
});

const Page = () => {
  const { status } = useSession()
  const router = useRouter();

  useEffect(()=>{
    if (status === "authenticated") {
      router.replace("/")
    }
  },[status, router])

  const [CreIsLoading, setCreIsLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  });


  // 2. Define a submit handler.
  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    const { email, password, name } = values;

    try {
      setCreIsLoading(true);

      const response = await fetch("/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, password, email }),
      });

      const data = await response.json();

      if (data?.success) {
        setCreIsLoading(false);
        toast("Please Go To Sign In.");
        router.replace("/sign-in");
      } else {
        setCreIsLoading(false);
        toast(data?.message);
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <section>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="bg-white mt-52 w-[325px] md:w-[445px] rounded-xl p-4 mx-auto flex flex-col gap-y-4 "
        >
          <h2 className="text-2xl font-semibold ">Sign Up</h2>
          <div className="flex flex-col gap-3 items-start"></div>
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm font-medium leading-[24px] !text-black">
                  Username
                </FormLabel>
                <FormControl>
                  <input
                    placeholder="Username"
                    className="border border-solid border-[#E0E0E0] placeholder:text-[#757575] text-black p-3 w-full rounded-md focus:transition-all focus:ease-in-out focus:duration-200 focus:!border-[#cdc9c9]"
                    type="text"
                    {...field}
                  />
                </FormControl>
                <FormMessage className="text-sm text-red-500 m-0 p-0" />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm font-medium leading-[24px] !text-black">
                  Email
                </FormLabel>
                <FormControl>
                  <input
                    placeholder="Email"
                    className="border border-solid border-[#E0E0E0] placeholder:text-[#757575] text-black p-3 w-full rounded-md focus:transition-all focus:ease-in-out focus:duration-200 focus:!border-[#cdc9c9]"
                    type="email"
                    {...field}
                  />
                </FormControl>
                <FormMessage className="text-sm text-red-500 m-0 p-0" />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm font-medium leading-[24px] !text-black">
                  Password
                </FormLabel>
                <FormControl>
                  <input
                    placeholder="Password"
                    className="border border-solid border-[#E0E0E0] placeholder:text-[#757575] text-black p-3 w-full rounded-md focus:transition-all focus:ease-in-out focus:duration-200 focus:!border-[#cdc9c9]"
                    type="password"
                    {...field}
                  />
                </FormControl>
                <FormMessage className="text-sm text-red-500 m-0 p-0" />
              </FormItem>
            )}
          />
          <Button
            disabled={CreIsLoading}
            className="!bg-[#141414] text-white p-3 rounded-md w-full flex items-center gap-2 text-center justify-center cursor-pointer hover:transition-all hover:duration-200 hover:ease-in-out hover:bg-[#000000]"
            type="submit"
          >
            {CreIsLoading ? (
              <LoaderCircle size={22} className="text-white animate-spin" />
            ) : null}
            Sign Up
          </Button>

          <p className="flex items-center gap-2 text-sm text-zinc-700">
            Already Have an Account?{" "}
            <Link
              className="text-black font-medium cursor-pointer underline"
              href="/sign-in"
            >
              Sign In
            </Link>
          </p>
        </form>
      </Form>
    </section>
  );
};

export default Page;
