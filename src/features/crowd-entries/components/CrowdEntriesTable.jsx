import React from "react";

const CrowdEntriesTable = ({ entries = [] }) => {
    // Get severity badge styles
    const getSeverityStyle = (severity) => {
        switch (severity?.toLowerCase()) {
            case "high":
                return "bg-red-50 text-red-700";

            case "medium":
                return "bg-yellow-50 text-yellow-700";

            case "low":
                return "bg-green-50 text-green-700";

            default:
                return "bg-slate-100 text-slate-600";
        }
    };

    return (
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="overflow-x-auto">
                <table className="w-full min-w-[950px] text-left">
                    {/* Table Header */}
                    <thead className="bg-slate-50">
                        <tr>
                            <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                                Visitor Name
                            </th>

                            <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                                Zone
                            </th>

                            <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                                Severity
                            </th>

                            <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                                Entry Time
                            </th>

                            <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                                Exit Time
                            </th>

                            <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                                Dwell Time
                            </th>
                        </tr>
                    </thead>

                    {/* Table Body */}
                    <tbody className="divide-y divide-slate-100">
                        {entries.length > 0 ? (
                            entries.map((entry) => (
                                <tr
                                    key={`${entry.id}-${entry.entryTime}`}
                                    className="transition hover:bg-slate-50"
                                >
                                    {/* Visitor Name */}
                                    <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-slate-800">
                                        {entry.name}
                                    </td>

                                    {/* Zone */}
                                    <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-600">
                                        {entry.zoneName || "—"}
                                    </td>

                                    {/* Severity */}
                                    <td className="px-6 py-4">
                                        <span
                                            className={`rounded-full px-3 py-1 text-xs font-medium ${getSeverityStyle(entry.severity)}`}
                                        >
                                            {entry.severity || "Unknown"}
                                        </span>
                                    </td>

                                    {/* Entry Time */}
                                    <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-600">
                                        {entry.entryTime || "—"}
                                    </td>

                                    {/* Exit Time */}
                                    <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-600">
                                        {entry.exitTime || "Currently inside"}
                                    </td>

                                    {/* Dwell Time */}
                                    <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-slate-700">
                                        {entry.dwellTime || "In progress"}
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td
                                    colSpan="6"
                                    className="px-6 py-12 text-center text-sm text-slate-500"
                                >
                                    No visitor records found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default CrowdEntriesTable;
