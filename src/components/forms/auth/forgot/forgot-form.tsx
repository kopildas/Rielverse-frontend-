"use client";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Icons } from "@/components/ui/custom/icons";
import { useRouter } from "next/navigation";
import { ROUTES } from "@/config/routes";
import Link from "next/link";
import { ToastError, ToastSuccess } from "@/components/ui/custom/toast";
import { Input } from "@/components/ui/input";
import { useAuthStore } from "@/store/authStore";

const formSchema = z.object({
  email: z.string().email({
    message: "Invalid email address",
  }),
});

export default function ForgotForm() {
  const router = useRouter();
  const setToken = useAuthStore((state: { setToken: any; }) => state.setToken);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_TEST_SERVER}/api/auth/forget-password`,
        {
          method: "POST",
          headers: {
            "content-type": "application/json",
          },
          body: JSON.stringify(values),
        }
      );

      const result = await response.json();

      

      if (!response.ok) {
        throw new Error(result.message);
      } else {
        // Store the token in the auth store
       
        setToken(result.token);
        ToastSuccess(result.message);
        router.push("/forgot-verify");
      }
    } catch (error: any) {
      ToastError(error.message || "An error occurred");
      if (error.message === "User not found!") {
        router.push(ROUTES.AUTH.SIGNUP);
      }
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input placeholder="Acme@gmail.com" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button
          type="submit"
          disabled={form.formState.isSubmitting}
          className="w-full bg-[#003780]"
        >
          {form.formState.isSubmitting && (
            <Icons.spinner className="mr-2 h-4 w-4 animate-spin group-hover:text-gray-500" />
          )}
          Submit
        </Button>
      </form>
      <div className="text-center text-sm">
        Remember password of your account?{" "}
        <Link
          href={ROUTES.AUTH.LOGIN}
          className="underline underline-offset-4 text-[#003780] font-semibold cursor-pointer"
        >
          Log In
        </Link>
      </div>
    </Form>
  );
}
