import React from "react";
import { Card, Chip } from "@heroui/react";

export default function CompanyInfoCard({ company }) {
  if (!company) return null;

  const { name, approved, plan, usedSlots, maxSlots } = company;
  const isLimitExceeded = usedSlots >= maxSlots;

  return (
    <Card className="border border-white/10 bg-[#161616] p-8">
      <h2 className="mb-6 text-2xl font-semibold text-white">
        Company Profile
      </h2>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-4">
        <div>
          <p className="text-sm text-gray-400">Company</p>
          <p className="text-lg font-medium text-white mt-1">{name}</p>
        </div>

        <div>
          <p className="text-sm text-gray-400">Status</p>
          <div className="mt-1">
            <Chip
              color={approved ? "success" : "danger"}
              variant="flat"
              className="capitalize"
            >
              {approved ? "✅ Approved" : "❌ Pending Approval"}
            </Chip>
          </div>
        </div>

        <div>
          <p className="text-sm text-gray-400">Current Plan</p>
          <p className="text-lg font-medium text-blue-400 mt-1 capitalize">
            {plan}
          </p>
        </div>

        <div>
          <p className="text-sm text-gray-400">Job Slots</p>
          <p
            className={`text-lg font-medium mt-1 ${isLimitExceeded ? "text-danger" : "text-white"}`}
          >
            {usedSlots} / {maxSlots} used
          </p>
        </div>
      </div>

      {/* Warning Banners */}
      {!approved && (
        <div className="mt-6 flex items-center gap-3 rounded-xl border border-warning/20 bg-warning/10 p-4 text-warning">
          <span className="text-xl">⚠️</span>
          <div>
            <p className="font-semibold">
              Your company is waiting for approval.
            </p>
            <p className="text-sm opacity-90">
              You cannot publish job listings until your organization has been
              verified.
            </p>
          </div>
        </div>
      )}

      {approved && isLimitExceeded && (
        <div className="mt-6 flex items-center gap-3 rounded-xl border border-danger/20 bg-danger/10 p-4 text-danger">
          <span className="text-xl">⚠️</span>
          <div>
            <p className="font-semibold">Job slot limit reached.</p>
            <p className="text-sm opacity-90">
              Your current plan ({plan}) allows up to {maxSlots} jobs. Please
              upgrade your tier to post more roles.
            </p>
          </div>
        </div>
      )}
    </Card>
  );
}
