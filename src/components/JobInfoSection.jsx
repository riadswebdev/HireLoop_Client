import React from "react";
import { Card, Input, Select, Switch } from "@heroui/react";

const categories = [
  "Frontend Development",
  "Backend Development",
  "Full Stack Development",
  "Mobile Development",
  "UI/UX Design",
  "DevOps",
  "QA Engineering",
  "AI / Machine Learning",
  "Data Science",
  "Cyber Security",
  "Marketing",
  "Sales",
];

const jobTypes = ["Full-time", "Part-time", "Remote", "Contract", "Internship"];
const currencies = ["USD", "BDT", "EUR", "GBP"];

export default function JobInfoSection({ formData, onChange, errors }) {
  return (
    <Card className="border border-white/10 bg-[#161616] p-8">
      <h2 className="mb-6 text-2xl font-semibold text-white">
        Job Information
      </h2>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <Input
          label="Job Title"
          name="title"
          placeholder="e.g. Senior React Developer"
          labelPlacement="outside"
          isRequired
          variant="bordered"
          value={formData.title}
          onChange={onChange}
          isInvalid={!!errors.title}
          errorMessage={errors.title}
          classNames={{ inputWrapper: "border-white/10 bg-[#1e1e1e]" }}
        />

        <Select
          label="Job Category"
          name="category"
          placeholder="Select a category"
          labelPlacement="outside"
          isRequired
          variant="bordered"
          selectedKeys={formData.category ? [formData.category] : []}
          onChange={onChange}
          isInvalid={!!errors.category}
          errorMessage={errors.category}
          classNames={{ trigger: "border-white/10 bg-[#1e1e1e]" }}
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </Select>

        <Select
          label="Job Type"
          name="type"
          placeholder="Select job framework"
          labelPlacement="outside"
          isRequired
          variant="bordered"
          selectedKeys={formData.type ? [formData.type] : []}
          onChange={onChange}
          isInvalid={!!errors.type}
          errorMessage={errors.type}
          classNames={{ trigger: "border-white/10 bg-[#1e1e1e]" }}
        >
          {jobTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </Select>

        <div className="grid grid-cols-3 gap-2">
          <Input
            label="Min Salary"
            name="salaryMin"
            type="number"
            placeholder="0"
            labelPlacement="outside"
            isRequired
            variant="bordered"
            value={formData.salaryMin}
            onChange={onChange}
            isInvalid={!!errors.salaryMin}
            errorMessage={errors.salaryMin}
            classNames={{ inputWrapper: "border-white/10 bg-[#1e1e1e]" }}
          />
          <Input
            label="Max Salary"
            name="salaryMax"
            type="number"
            placeholder="0"
            labelPlacement="outside"
            isRequired
            variant="bordered"
            value={formData.salaryMax}
            onChange={onChange}
            isInvalid={!!errors.salaryMax}
            errorMessage={errors.salaryMax}
            classNames={{ inputWrapper: "border-white/10 bg-[#1e1e1e]" }}
          />
          <Select
            label="Currency"
            name="currency"
            labelPlacement="outside"
            isRequired
            variant="bordered"
            selectedKeys={formData.currency ? [formData.currency] : []}
            onChange={onChange}
            classNames={{ trigger: "border-white/10 bg-[#1e1e1e]" }}
          >
            {currencies.map((cur) => (
              <option key={cur} value={cur}>
                {cur}
              </option>
            ))}
          </Select>
        </div>

        <Input
          label="City"
          name="city"
          placeholder="e.g. San Francisco"
          labelPlacement="outside"
          isRequired={!formData.remote}
          isDisabled={formData.remote}
          variant="bordered"
          value={formData.city}
          onChange={onChange}
          isInvalid={!!errors.city}
          errorMessage={errors.city}
          classNames={{ inputWrapper: "border-white/10 bg-[#1e1e1e]" }}
        />

        <Input
          label="Country"
          name="country"
          placeholder="e.g. United States"
          labelPlacement="outside"
          isRequired={!formData.remote}
          isDisabled={formData.remote}
          variant="bordered"
          value={formData.country}
          onChange={onChange}
          isInvalid={!!errors.country}
          errorMessage={errors.country}
          classNames={{ inputWrapper: "border-white/10 bg-[#1e1e1e]" }}
        />

        <Input
          label="Application Deadline"
          name="applicationDeadline"
          type="date"
          labelPlacement="outside"
          isRequired
          variant="bordered"
          value={formData.applicationDeadline}
          onChange={onChange}
          isInvalid={!!errors.applicationDeadline}
          errorMessage={errors.applicationDeadline}
          classNames={{ inputWrapper: "border-white/10 bg-[#1e1e1e]" }}
        />
      </div>

      <div className="mt-6">
        <Switch
          isSelected={formData.remote}
          onValueChange={(checked) =>
            onChange({ target: { name: "remote", value: checked } })
          }
          classNames={{ label: "text-sm text-gray-400" }}
        >
          Remote Job (Disables mandatory city/country fields)
        </Switch>
      </div>
    </Card>
  );
}
