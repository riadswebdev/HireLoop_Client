'use client';
import RecruiterStats from "@/components/dashboard/RecruiterStats";
import { useSession } from "@/lib/auth-client";
import {
  FileText,
  Users,
  BriefcaseBusiness,
  CircleCheckBig,
} from "lucide-react";

const RecruiterDashboard = () => {
    const { data: session } = useSession();

    const recruiterStats = [
      {
        title: "Total Job Posts",
        value: "48",
        icon: FileText,
      },
      {
        title: "Total Applicants",
        value: "1,284",
        icon: Users,
      },
      {
        title: "Active Jobs",
        value: "18",
        icon: BriefcaseBusiness,
      },
      {
        title: "Jobs Closed",
        value: "32",
        icon: CircleCheckBig,
      },
    ];
    return (
      <div>
        <h1 className="text-2xl font-bold m-3">
          Welcome, {session?.user?.name}!
        </h1>
        <RecruiterStats recruiterStats={recruiterStats} />
      </div>
    );
};

export default RecruiterDashboard;