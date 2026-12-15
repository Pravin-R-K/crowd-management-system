import React from "react";

import { Users, Footprints, Clock } from "lucide-react";

import DashboardLayout from "../../../layouts/DashboardLayout";

import StatCard from "../components/StatCard";
import OccupancyChart from "../components/OccupancyChart";
import DemographicsChart from "../components/DemographicsChart";

const Overview = () => {
  const dashboardStats = [
    {
      title: "Live Occupancy",
      value: "245",
      subtitle: "Currently inside the venue",
      icon: Users,
      iconColor: "text-blue-600",
      iconBg: "bg-blue-50",
    },
    {
      title: "Today's Footfall",
      value: "1,280",
      subtitle: "Total visitors today",
      icon: Footprints,
      iconColor: "text-emerald-600",
      iconBg: "bg-emerald-50",
    },
    {
      title: "Average Dwell Time",
      value: "45 min",
      subtitle: "Average visitor duration",
      icon: Clock,
      iconColor: "text-orange-600",
      iconBg: "bg-orange-50",
    },
  ];

  return (
    <DashboardLayout>
      {/* Page Heading */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900">
          Overview Dashboard
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          Monitor your venue's crowd activity and visitor analytics.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {dashboardStats.map((stat) => (
          <StatCard
            key={stat.title}
            title={stat.title}
            value={stat.value}
            subtitle={stat.subtitle}
            icon={stat.icon}
            iconColor={stat.iconColor}
            iconBg={stat.iconBg}
          />
        ))}
      </div>

      {/* Analytics Charts */}
      <div className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-2">
        <OccupancyChart />

        <DemographicsChart />
      </div>
    </DashboardLayout>
  );
};

export default Overview;
