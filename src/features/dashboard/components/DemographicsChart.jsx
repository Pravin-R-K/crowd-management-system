import React from "react";

import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    ResponsiveContainer,
    Legend,
} from "recharts";

const DemographicsChart = ({ demographicsData, loading, error }) => {
    const COLORS = ["#2563EB", "#F472B6"];

    // Calculate average male and female values
    const maleTotal = demographicsData.reduce(
        (total, item) => total + item.male,
        0,
    );

    const femaleTotal = demographicsData.reduce(
        (total, item) => total + item.female,
        0,
    );

    const totalVisitors = maleTotal + femaleTotal;

    // Convert values into percentages
    const chartData =
        totalVisitors > 0
            ? [
                  {
                      name: "Male",
                      value: Number(
                          ((maleTotal / totalVisitors) * 100).toFixed(1),
                      ),
                  },
                  {
                      name: "Female",
                      value: Number(
                          ((femaleTotal / totalVisitors) * 100).toFixed(1),
                      ),
                  },
              ]
            : [];

    return (
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-6">
                <h3 className="text-lg font-semibold text-slate-900">
                    Visitor Demographics
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                    Average hourly gender distribution
                </p>
            </div>

            <div className="h-72 w-full">
                {loading ? (
                    <div className="flex h-full items-center justify-center text-sm text-slate-500">
                        Loading demographics data...
                    </div>
                ) : error ? (
                    <div className="flex h-full items-center justify-center text-sm text-red-500">
                        {error}
                    </div>
                ) : chartData.length === 0 ? (
                    <div className="flex h-full items-center justify-center text-sm text-slate-500">
                        No demographics data available.
                    </div>
                ) : (
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={chartData}
                                cx="50%"
                                cy="45%"
                                innerRadius={65}
                                outerRadius={100}
                                paddingAngle={4}
                                dataKey="value"
                                nameKey="name"
                            >
                                {chartData.map((entry, index) => (
                                    <Cell
                                        key={entry.name}
                                        fill={COLORS[index]}
                                    />
                                ))}
                            </Pie>

                            <Tooltip formatter={(value) => `${value}%`} />

                            <Legend verticalAlign="bottom" height={30} />
                        </PieChart>
                    </ResponsiveContainer>
                )}
            </div>
        </div>
    );
};

export default DemographicsChart;
