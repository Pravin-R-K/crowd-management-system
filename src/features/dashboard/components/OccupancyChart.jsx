import React from "react";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const OccupancyChart = () => {
  const occupancyData = [
    { time: "09 AM", visitors: 45 },
    { time: "10 AM", visitors: 80 },
    { time: "11 AM", visitors: 120 },
    { time: "12 PM", visitors: 95 },
    { time: "01 PM", visitors: 160 },
    { time: "02 PM", visitors: 190 },
    { time: "03 PM", visitors: 145 },
    { time: "04 PM", visitors: 220 },
    { time: "05 PM", visitors: 245 },
  ];

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-slate-900">
          Occupancy Trends
        </h3>

        <p className="mt-1 text-sm text-slate-500">
          Visitor occupancy throughout the day
        </p>
      </div>

      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={occupancyData}
            margin={{ top: 10, right: 10, left: -15, bottom: 0 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#E2E8F0"
            />

            <XAxis
              dataKey="time"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#64748B", fontSize: 12 }}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#64748B", fontSize: 12 }}
            />

            <Tooltip
              contentStyle={{
                borderRadius: "10px",
                border: "1px solid #E2E8F0",
              }}
            />

            <Line
              type="monotone"
              dataKey="visitors"
              stroke="#2563EB"
              strokeWidth={3}
              dot={{ r: 4, fill: "#2563EB" }}
              activeDot={{ r: 7 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default OccupancyChart;
