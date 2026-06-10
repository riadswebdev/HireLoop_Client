"use client";

import Link from "next/link";
import { useState } from "react";

import {
  Card,
  Button,
  Input,
  Separator,
  TextField,
  Label,
  FieldError,
} from "@heroui/react";

import { BriefcaseBusiness } from "lucide-react";

import { signIn } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function SignInPage() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();

    setLoading(true);

    const formData = Object.fromEntries(new FormData(e.currentTarget));

    try {
      const { error } = await signIn.email({
        email: formData.email,
        password: formData.password,
      });
      if (error) {
        return toast.error(error.message);
      }
      toast.success("Logged in successfully");
      router.replace("/");
    } catch (error) {
      toast.error("Invalid email or password");
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      await signIn.social({
        provider: "google",
      });
      toast.success("Logged in successfully");
      router.replace("/");
    } catch (error) {
      toast.error("Failed to log in with Google");
      console.log(error);
    }
  };

  return (
    <section className="min-h-screen bg-black">
      <div className="grid min-h-screen lg:grid-cols-2">
        {/* LEFT */}

        <div className="hidden items-center justify-center px-10 lg:flex">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-r from-blue-600 to-violet-600">
                <BriefcaseBusiness size={26} />
              </div>

              <span className="text-3xl font-bold text-white">HireLoop</span>
            </div>

            <h1 className="mt-10 max-w-lg text-6xl font-bold leading-tight text-white">
              Welcome
              <br />
              back to your
              <br />
              career.
            </h1>

            <p className="mt-6 max-w-md text-lg leading-8 text-gray-400">
              Sign in to access your applications, saved jobs, recruiter
              messages and personalized recommendations.
            </p>
          </div>
        </div>

        {/* RIGHT */}

        <div className="flex items-center justify-center px-6 py-12">
          <Card className="w-full max-w-md border border-white/10 bg-[#0d0d0d] p-8">
            <div className="mb-4 text-center">
              <h2 className="text-3xl font-bold text-white">Welcome Back</h2>

              <p className="mt-2 text-gray-400">
                Login to continue your journey.
              </p>
            </div>

            {/* GOOGLE */}

            <Button
              variant="bordered"
              className="h-12 w-full border-white/10"
              onPress={handleGoogleLogin}
            >
              <svg width="18" height="18" viewBox="0 0 48 48">
                <path
                  fill="#FFC107"
                  d="M43.611 20.083H42V20H24v8h11.303C33.651 32.657 29.197 36 24 36c-6.627 0-12-5.373-12-12S17.373 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"
                />
              </svg>
              Continue with Google
            </Button>

            <Separator className="my-2" />

            {/* FORM */}

            <form onSubmit={handleLogin} className="space-y-5">
              <TextField
                isRequired
                name="email"
                type="email"
                validate={(value) => {
                  if (!value?.trim()) {
                    return "Email is required";
                  }

                  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

                  if (!regex.test(value)) {
                    return "Invalid email";
                  }

                  return null;
                }}
              >
                <Label className="mb-1">Email Address</Label>

                <Input placeholder="john@example.com" />

                <FieldError />
              </TextField>

              <TextField
                isRequired
                name="password"
                type="password"
                validate={(value) => {
                  if (!value) {
                    return "Password is required";
                  }

                  if (value.length < 8) {
                    return "Password must be at least 8 characters";
                  }

                  return null;
                }}
              >
                <Label className="mb-1">Password</Label>

                <Input placeholder="Enter password" />

                <FieldError />
              </TextField>

              <div className="flex justify-end">
                <Link
                  href="/forgot-password"
                  className="text-sm text-violet-400 hover:text-violet-300"
                >
                  Forgot Password?
                </Link>
              </div>

              <Button
                type="submit"
                isLoading={loading}
                className="h-12 w-full bg-linear-to-r from-blue-600 to-violet-600 font-semibold"
              >
                Sign In
              </Button>
            </form>

            <p className="mt-6 text-center text-sm text-gray-400">
              Don't have an account?
              <Link
                href="/signup"
                className="ml-2 font-medium text-violet-400 hover:text-violet-300"
              >
                Create Account
              </Link>
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
}
