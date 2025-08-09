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
import { Flashlight, LoaderCircle } from "lucide-react";
import { signIn, useSession } from "next-auth/react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

const formSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8).max(50),
});

const Page = () => {
  const router = useRouter();
  const [CreIsLoading, setCreIsLoading] = useState(false);
  const [GoogleIsLoading, setGoogleLoading] = useState(false);
  const { status } = useSession()

    useEffect(()=>{
      if (status === "authenticated") {
        router.replace("/")
      }
    },[status, router])

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  // 2. Define a submit handler.
  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    const { email, password } = values;

    try {
      setCreIsLoading(true);

      const results = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (results?.ok) {
        setCreIsLoading(false);
        toast("Welcome To Coursevo");
        setTimeout(() => {
          router.replace("/");
        }, 1500);
      } else {
        setCreIsLoading(false);
        toast(results?.error);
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
          <h2 className="text-2xl font-semibold ">Sign In</h2>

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
            className="!bg-[#141414] text-white p-3 rounded-md w-full flex items-center gap-2 text-center justify-center cursor-pointer hover:transition-all hover:duration-200 hover:ease-in-out hover:bg-[#000000]"
            type="submit"
          >
            {CreIsLoading ? (
              <LoaderCircle size={22} className="text-white animate-spin" />
            ) : null}
            Sign In
          </Button>

          <div className="flex items-center ml-auto mr-auto gap-2 w-[325px] md:w-[445px] ">
            <hr className="w-[162.5px] md:w-[222.5px] h-[0.8px]" />
            <p>Or</p>
            <hr className="w-[162.5px] md:w-[222.5px] h-[0.8px]" />
          </div>

          <p className="flex items-center gap-2 text-sm text-zinc-700">
            Don&lsquo;t Have an Account?{" "}
            <Link
              className="text-black font-medium cursor-pointer underline"
              href="/sign-up"
            >
              Sign Up
            </Link>
          </p>
        </form>
      </Form>
    </section>
  );
};

export default Page;
