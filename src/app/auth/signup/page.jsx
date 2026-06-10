"use client";

import Link from "next/link";
import { useState } from "react";

import {
  Card,
  Button,
  Separator,
  FieldError,
  Label,
  Input,
  TextField,
  Description,
  RadioGroup,
  Radio,
} from "@heroui/react";

import { BriefcaseBusiness } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

export default function SignUpPage() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);
    const formData = Object.fromEntries(new FormData(e.currentTarget));

    try {
      const { error } = await authClient.signUp.email({
        ...formData,
       
      });
      if (error) {
        return toast.error(error.message);
      }
      router.push("/auth/signin");
      toast.success("Account created successfully");
    } catch (error) {
      toast.error(error.message);
    }
  };

  const handleGoogleSignIn = async () => {
    // Better Auth Google Login
  };

  return (
    <section className="min-h-screen bg-black">
      <div className="mx-auto grid min-h-screen max-w-7xl lg:grid-cols-2">
        {/* Left Side */}

        <div className="hidden items-center justify-center px-10 lg:flex">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-r from-blue-600 to-violet-600">
                <BriefcaseBusiness size={26} />
              </div>

              <span className="text-3xl font-bold text-white">HireLoop</span>
            </div>

            <h1 className="mt-10 max-w-lg text-6xl font-bold leading-tight text-white">
              Start your
              <br />
              career journey
              <br />
              today.
            </h1>

            <p className="mt-6 max-w-md text-lg leading-8 text-gray-400">
              Join thousands of professionals discovering better opportunities
              through AI-powered job matching.
            </p>
          </div>
        </div>

        {/* Right Side */}

        <div className="flex items-center justify-center px-6 py-12">
          <Card className="w-full max-w-lg border border-white/10 bg-[#0d0d0d]">
            <div className="p-8">
              <div className="mb-3 text-center">
                <h2 className="text-3xl font-bold text-white">
                  Create Account
                </h2>

                <p className="mt-2 text-gray-400">
                  Start applying to your dream jobs.
                </p>
              </div>

              {/* Google */}

              <Button
                variant="bordered"
                className="h-12 w-full border-white/10"
                onPress={handleGoogleSignIn}
              >
                <svg width="18" height="18" viewBox="0 0 48 48">
                  <path
                    fill="#FFC107"
                    d="M43.611 20.083H42V20H24v8h11.303C33.651 32.657 29.197 36 24 36c-6.627 0-12-5.373-12-12S17.373 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"
                  />
                </svg>
                Continue with Google
              </Button>

              <Separator className="mb-5 mt-2" />

              {/* Form */}

              <form onSubmit={handleSignup} className="space-y-2">
                <TextField
                  isRequired
                  name="name"
                  validate={(value) => {
                    if (!value?.trim()) {
                      return "Name is required";
                    }

                    if (value.trim().length < 3) {
                      return "Name must be at least 3 characters";
                    }

                    return null;
                  }}
                >
                  <Label className="mb-1">Full Name</Label>

                  <Input placeholder="John Doe" />

                  <FieldError />
                </TextField>

                <TextField
                  isRequired
                  name="email"
                  type="email"
                  validate={(value) => {
                    if (!value?.trim()) {
                      return "Email is required";
                    }

                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

                    if (!emailRegex.test(value)) {
                      return "Please enter a valid email";
                    }

                    return null;
                  }}
                >
                  <Label className="mb-1">Email Address</Label>

                  <Input placeholder="john@example.com" />

                  <FieldError />
                </TextField>

                {/* Password */}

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

                    if (!/[A-Z]/.test(value)) {
                      return "Must contain an uppercase letter";
                    }

                    if (!/[a-z]/.test(value)) {
                      return "Must contain a lowercase letter";
                    }

                    if (!/[0-9]/.test(value)) {
                      return "Must contain a number";
                    }

                    return null;
                  }}
                >
                  <Label className="mb-1">Password</Label>

                  <Input placeholder="Enter password" />

                  <FieldError />
                </TextField>

                {/* Role */}
                <div className="flex flex-col gap-4">
                  <Label>Role</Label>
                  <RadioGroup
                    type="radio"
                    defaultValue="seeker"
                    name="role"
                    orientation="horizontal"
                  >
                    <Radio value="seeker">
                      <Radio.Control>
                        <Radio.Indicator />
                      </Radio.Control>
                      <Radio.Content>
                        <Label>Seeker</Label>
                      </Radio.Content>
                    </Radio>
                    <Radio value="Recruiter">
                      <Radio.Control>
                        <Radio.Indicator />
                      </Radio.Control>
                      <Radio.Content>
                        <Label>Recruiter</Label>
                      </Radio.Content>
                    </Radio>
                  </RadioGroup>
                </div>

                <Button
                  type="submit"
                  color="primary"
                  isLoading={loading}
                  className="h-12 w-full bg-linear-to-r from-blue-600 to-violet-600 font-semibold"
                >
                  Create Account
                </Button>
              </form>

              {/* Sign In */}

              <p className="mt-6 text-center text-sm text-gray-400">
                Already have an account?
                <Link
                  href="/signin"
                  className="ml-2 font-medium text-violet-400 hover:text-violet-300"
                >
                  Sign In
                </Link>
              </p>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
