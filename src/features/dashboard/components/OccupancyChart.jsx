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

const OccupancyChart = ({ occupancyData, loading, error }) => {
    return (
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-6">
                <h3 className="text-lg font-semibold text-slate-900">
                    Occupancy Trends
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                    Average visitor occupancy throughout the day
                </p>
            </div>

            <div className="h-72 w-full">
                {loading ? (
                    <div className="flex h-full items-center justify-center text-sm text-slate-500">
                        Loading occupancy data...
                    </div>
                ) : error ? (
                    <div className="flex h-full items-center justify-center text-sm text-red-500">
                        {error}
                    </div>
                ) : occupancyData.length === 0 ? (
                    <div className="flex h-full items-center justify-center text-sm text-slate-500">
                        No occupancy data available.
                    </div>
                ) : (
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart
                            data={occupancyData}
                            margin={{
                                top: 10,
                                right: 10,
                                left: -15,
                                bottom: 0,
                            }}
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
                                tick={{ fill: "#64748B", fontSize: 11 }}
                                tickFormatter={(value) =>
                                    value.split(" ")[1] || value
                                }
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
                                formatter={(value) => [
                                    `${value} visitors`,
                                    "Average Occupancy",
                                ]}
                                labelFormatter={(label) => `Time: ${label}`}
                            />

                            <Line
                                type="monotone"
                                dataKey="occupancy"
                                stroke="#2563EB"
                                strokeWidth={3}
                                dot={{ r: 4, fill: "#2563EB" }}
                                activeDot={{ r: 7 }}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                )}
            </div>
        </div>
    );
};

export default OccupancyChart;
