import React from "react";
import StatsCard from "./StatsCard";

const RecruiterStats = ({ recruiterStats = [] }) => {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4 mx-5 ">
      {recruiterStats.map((item) => (
        <StatsCard
          key={item.title}
          title={item.title}
          value={item.value}
          icon={item.icon}
        />
      ))}
    </div>
  );
};

export default RecruiterStats;
