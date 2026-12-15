import React, { useEffect, useMemo, useState } from "react";

import { Search, Users, AlertCircle } from "lucide-react";

import DashboardLayout from "../../../layouts/DashboardLayout";

import CrowdEntriesTable from "../components/CrowdEntriesTable";
import SiteSelector from "../../dashboard/components/SiteSelector";

import siteService from "../../dashboard/services/siteService";
import entryService from "../services/entryService";

import getSiteDayRange from "../../../utils/dateUtils";

const CrowdEntries = () => {
    // Site states
    const [sites, setSites] = useState([]);
    const [selectedSite, setSelectedSite] = useState("");
    const [sitesLoading, setSitesLoading] = useState(true);
    const [sitesError, setSitesError] = useState("");

    // Entry records states
    const [visitorEntries, setVisitorEntries] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // Pagination states
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(0);
    const [totalRecords, setTotalRecords] = useState(0);

    // Search state
    const [searchTerm, setSearchTerm] = useState("");

    // Records per page
    const entriesPerPage = 5;

    // Find selected site details
    const activeSite = sites.find((site) => site.siteId === selectedSite);

    // 1. Fetch all available sites
    useEffect(() => {
        const fetchSites = async () => {
            try {
                setSitesLoading(true);
                setSitesError("");

                const response = await siteService.getAllSites();

                setSites(response);

                if (response.length > 0) {
                    setSelectedSite(response[0].siteId);
                }
            } catch (error) {
                console.error("Sites API Error:", error);

                setSitesError(
                    error.response?.data?.message || "Unable to load sites.",
                );
            } finally {
                setSitesLoading(false);
            }
        };

        fetchSites();
    }, []);

    // 2. Fetch crowd entry and exit records
    useEffect(() => {
        if (!selectedSite || !activeSite?.timezone) {
            return;
        }

        const fetchEntries = async () => {
            try {
                setLoading(true);
                setError("");
                setVisitorEntries([]);

                const { fromUtc, toUtc } = getSiteDayRange(activeSite.timezone);

                const response = await entryService.getEntryExitRecords(
                    selectedSite,
                    fromUtc,
                    toUtc,
                    entriesPerPage,
                    currentPage,
                );

                const formattedEntries = (response.records || []).map(
                    (record) => ({
                        id: record.personId,
                        name: record.personName || "Unknown visitor",
                        zoneName: record.zoneName || "—",
                        severity: record.severity || "—",
                        entryTime: record.entryLocal || "—",
                        exitTime: record.exitLocal || "—",
                        dwellTime:
                            typeof record.dwellMinutes === "number"
                                ? `${Math.floor(record.dwellMinutes / 60)} hr ${
                                      record.dwellMinutes % 60
                                  } min`
                                : "—",
                    }),
                );

                setVisitorEntries(formattedEntries);
                setTotalRecords(response.totalRecords || 0);
                setTotalPages(response.totalPages || 0);
            } catch (error) {
                console.error("Crowd Entries API Error:", error);

                setError(
                    error.response?.data?.message ||
                        "Unable to load crowd entry records.",
                );

                setVisitorEntries([]);
                setTotalRecords(0);
                setTotalPages(0);
            } finally {
                setLoading(false);
            }
        };

        fetchEntries();
    }, [selectedSite, activeSite?.timezone, currentPage]);

    // 3. Search records returned for the current page
    const filteredEntries = useMemo(() => {
        return visitorEntries.filter((entry) =>
            entry.name.toLowerCase().includes(searchTerm.toLowerCase()),
        );
    }, [visitorEntries, searchTerm]);

    // 4. Handle search
    const handleSearch = (event) => {
        setSearchTerm(event.target.value);
    };

    // 5. Handle site selection
    const handleSiteChange = (siteId) => {
        setSelectedSite(siteId);
        setCurrentPage(1);
        setSearchTerm("");
    };

    // 6. Handle previous page
    const handlePreviousPage = () => {
        setCurrentPage((previousPage) => Math.max(previousPage - 1, 1));
    };

    // 7. Handle next page
    const handleNextPage = () => {
        setCurrentPage((previousPage) =>
            Math.min(previousPage + 1, totalPages),
        );
    };

    return (
        <DashboardLayout>
            <div className="space-y-6">
                {/* Page Heading */}
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-900">
                            Crowd Entries
                        </h2>

                        <p className="mt-2 text-sm text-slate-500">
                            View and monitor visitor entry and exit records.
                        </p>
                    </div>

                    <div className="flex items-center gap-2 rounded-lg bg-blue-50 px-4 py-3">
                        <Users size={20} className="text-blue-600" />

                        <span className="text-sm font-semibold text-blue-700">
                            {totalRecords.toLocaleString()} Visitors
                        </span>
                    </div>
                </div>

                {/* Site Selector */}
                <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                    {sitesLoading ? (
                        <p className="text-sm text-slate-500">
                            Loading sites...
                        </p>
                    ) : sitesError ? (
                        <p className="text-sm text-red-500">{sitesError}</p>
                    ) : (
                        <>
                            <SiteSelector
                                sites={sites}
                                selectedSite={selectedSite}
                                onSiteChange={handleSiteChange}
                            />

                            {activeSite && (
                                <p className="mt-3 text-sm text-slate-500">
                                    {activeSite.name}, {activeSite.city},{" "}
                                    {activeSite.country} ({activeSite.timezone})
                                </p>
                            )}
                        </>
                    )}
                </div>

                {/* Search Section */}
                <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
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

                    <p className="mt-2 text-xs text-slate-400">
                        Search filters the records on the currently loaded page.
                    </p>
                </div>

                {/* Loading State */}
                {loading && (
                    <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
                        <p className="text-sm text-slate-500">
                            Loading crowd entry records...
                        </p>
                    </div>
                )}

                {/* Error State */}
                {!loading && error && (
                    <div className="flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
                        <AlertCircle size={20} />
                        {error}
                    </div>
                )}

                {/* Visitor Table */}
                {!loading && !error && (
                    <>
                        {filteredEntries.length > 0 ? (
                            <CrowdEntriesTable entries={filteredEntries} />
                        ) : (
                            <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
                                <Users
                                    size={32}
                                    className="mx-auto mb-3 text-slate-300"
                                />

                                <h3 className="font-semibold text-slate-700">
                                    No Records Found
                                </h3>

                                <p className="mt-1 text-sm text-slate-500">
                                    {searchTerm
                                        ? "No visitors match your search on this page."
                                        : "There are no crowd entry records for this date and site."}
                                </p>
                            </div>
                        )}

                        {/* Pagination */}
                        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
                            <p className="text-sm text-slate-500">
                                Page {totalPages === 0 ? 0 : currentPage} of{" "}
                                {totalPages} · {totalRecords.toLocaleString()}{" "}
                                total visitors
                            </p>

                            <div className="flex items-center gap-2">
                                <button
                                    onClick={handlePreviousPage}
                                    disabled={currentPage <= 1 || loading}
                                    className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                    Previous
                                </button>

                                <span className="px-3 text-sm font-medium text-slate-700">
                                    {totalPages === 0
                                        ? "0 / 0"
                                        : `${currentPage} / ${totalPages}`}
                                </span>

                                <button
                                    onClick={handleNextPage}
                                    disabled={
                                        currentPage >= totalPages ||
                                        totalPages === 0 ||
                                        loading
                                    }
                                    className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                    Next
                                </button>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </DashboardLayout>
    );
};

export default CrowdEntries;
