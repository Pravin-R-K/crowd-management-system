import React, { useMemo, useState } from "react";

import { Search, Users } from "lucide-react";

import DashboardLayout from "../../../layouts/DashboardLayout";
import CrowdEntriesTable from "../components/CrowdEntriesTable";

const CrowdEntries = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const entriesPerPage = 5;

  // Sample visitor records
  const visitorEntries = [
    {
      id: 1,
      name: "Arun Kumar",
      gender: "Male",
      entryTime: "09:15 AM",
      exitTime: "10:30 AM",
      dwellTime: "1 hr 15 min",
    },
    {
      id: 2,
      name: "Priya Sharma",
      gender: "Female",
      entryTime: "09:30 AM",
      exitTime: "11:00 AM",
      dwellTime: "1 hr 30 min",
    },
    {
      id: 3,
      name: "Rahul Verma",
      gender: "Male",
      entryTime: "10:00 AM",
      exitTime: "11:45 AM",
      dwellTime: "1 hr 45 min",
    },
    {
      id: 4,
      name: "Divya Raj",
      gender: "Female",
      entryTime: "10:20 AM",
      exitTime: "12:10 PM",
      dwellTime: "1 hr 50 min",
    },
    {
      id: 5,
      name: "Karthik S",
      gender: "Male",
      entryTime: "10:45 AM",
      exitTime: "Currently inside",
      dwellTime: "In progress",
    },
    {
      id: 6,
      name: "Sneha Patel",
      gender: "Female",
      entryTime: "11:00 AM",
      exitTime: "12:30 PM",
      dwellTime: "1 hr 30 min",
    },
    {
      id: 7,
      name: "Vijay Kumar",
      gender: "Male",
      entryTime: "11:15 AM",
      exitTime: "01:00 PM",
      dwellTime: "1 hr 45 min",
    },
    {
      id: 8,
      name: "Meena Devi",
      gender: "Female",
      entryTime: "11:30 AM",
      exitTime: "01:15 PM",
      dwellTime: "1 hr 45 min",
    },
    {
      id: 9,
      name: "Ajay Kumar",
      gender: "Male",
      entryTime: "12:00 PM",
      exitTime: "Currently inside",
      dwellTime: "In progress",
    },
    {
      id: 10,
      name: "Ananya Rao",
      gender: "Female",
      entryTime: "12:15 PM",
      exitTime: "01:45 PM",
      dwellTime: "1 hr 30 min",
    },
  ];

  // Search visitor records
  const filteredEntries = useMemo(() => {
    return visitorEntries.filter((entry) =>
      entry.name.toLowerCase().includes(searchTerm.toLowerCase()),
    );
  }, [searchTerm]);

  // Pagination
  const totalPages = Math.ceil(filteredEntries.length / entriesPerPage);

  const startIndex = (currentPage - 1) * entriesPerPage;

  const currentEntries = filteredEntries.slice(
    startIndex,
    startIndex + entriesPerPage,
  );

  const handleSearch = (event) => {
    setSearchTerm(event.target.value);
    setCurrentPage(1);
  };

  return (
    <DashboardLayout>
      {/* Page Heading */}
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Crowd Entries</h2>

          <p className="mt-2 text-sm text-slate-500">
            View and monitor visitor entry and exit records.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-lg bg-blue-50 px-4 py-3">
          <Users size={20} className="text-blue-600" />

          <span className="text-sm font-semibold text-blue-700">
            {filteredEntries.length} Visitors
          </span>
        </div>
      </div>

      {/* Search Section */}
      <div className="mb-6 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="relative max-w-md">
          <Search
            size={19}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="text"
            value={searchTerm}
            onChange={handleSearch}
            placeholder="Search visitor by name..."
            className="w-full rounded-lg border border-slate-300 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
          />
        </div>
      </div>

      {/* Visitor Table */}
      <CrowdEntriesTable entries={currentEntries} />

      {/* Pagination */}
      <div className="mt-6 flex flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-sm text-slate-500">
          Showing {filteredEntries.length === 0 ? 0 : startIndex + 1} to{" "}
          {Math.min(startIndex + entriesPerPage, filteredEntries.length)} of{" "}
          {filteredEntries.length} visitors
        </p>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setCurrentPage((prev) => prev - 1)}
            disabled={currentPage === 1 || totalPages === 0}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Previous
          </button>

          <span className="px-3 text-sm font-medium text-slate-700">
            {totalPages === 0 ? 0 : currentPage} / {totalPages}
          </span>

          <button
            onClick={() => setCurrentPage((prev) => prev + 1)}
            disabled={currentPage === totalPages || totalPages === 0}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default CrowdEntries;
