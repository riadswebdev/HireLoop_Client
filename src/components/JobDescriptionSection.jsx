import React from "react";
import { Card } from "@heroui/react";

export default function JobDescriptionSection({ formData, onChange, errors }) {
  return (
    <Card className="border border-white/10 bg-[#161616] p-8">
      <h2 className="mb-6 text-2xl font-semibold text-white">
        Job Description
      </h2>

      <div className="space-y-6">
        <textarea
          label="Responsibilities"
          name="responsibilities"
          placeholder="Detail core operational objectives and daily responsibilities..."
          labelPlacement="outside"
          isRequired
          variant="bordered"
          minRows={4}
          value={formData.responsibilities}
          onChange={onChange}
          isInvalid={!!errors.responsibilities}
          errorMessage={errors.responsibilities}
          classNames={{ inputWrapper: "border-white/10 bg-[#1e1e1e]" }}
        />

        <textarea
          label="Requirements"
          name="requirements"
          placeholder="Detail technical proficiencies, qualifications, and system backgrounds required..."
          labelPlacement="outside"
          isRequired
          variant="bordered"
          minRows={4}
          value={formData.requirements}
          onChange={onChange}
          isInvalid={!!errors.requirements}
          errorMessage={errors.requirements}
          classNames={{ inputWrapper: "border-white/10 bg-[#1e1e1e]" }}
        />

        <textarea
          label="Benefits (Optional)"
          name="benefits"
          placeholder="List competitive programmatic perks, health allocations, and equipment compensation setups..."
          labelPlacement="outside"
          variant="bordered"
          minRows={3}
          value={formData.benefits}
          onChange={onChange}
          classNames={{ inputWrapper: "border-white/10 bg-[#1e1e1e]" }}
        />
      </div>
    </Card>
  );
}
