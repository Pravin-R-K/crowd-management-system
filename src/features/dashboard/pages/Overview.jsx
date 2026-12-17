import React, { useEffect, useState } from "react";
import { Users, Footprints, Clock, MapPin, CalendarDays } from "lucide-react";

import DashboardLayout from "../../../layouts/DashboardLayout";

import StatCard from "../components/StatCard";
import OccupancyChart from "../components/OccupancyChart";
import DemographicsChart from "../components/DemographicsChart";
import DemographicsAnalysisChart from "../components/DemographicsAnalysisChart";
import SiteSelector from "../components/SiteSelector";

import siteService from "../services/siteService";
import analyticsService from "../services/analyticsService";

import getSiteDayRange, { getSiteDate } from "../../../utils/dateUtils";

const Overview = () => {
  // Sites API states
  const [sites, setSites] = useState([]);
  const [selectedSite, setSelectedSite] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Selected date
  const [selectedDate, setSelectedDate] = useState("");

  // Footfall API states
  const [footfall, setFootfall] = useState(null);
  const [analyticsError, setAnalyticsError] = useState("");

  // Dwell time API states
  const [avgDwellMinutes, setAvgDwellMinutes] = useState(null);
  const [dwellError, setDwellError] = useState("");

  // Occupancy API states
  const [occupancyData, setOccupancyData] = useState([]);
  const [occupancyError, setOccupancyError] = useState("");
  const [occupancyLoading, setOccupancyLoading] = useState(false);

  // Demographics API states
  const [demographicsData, setDemographicsData] = useState([]);
  const [demographicsError, setDemographicsError] = useState("");
  const [demographicsLoading, setDemographicsLoading] = useState(false);

  // Find currently selected site
  const activeSite = sites.find((site) => site.siteId === selectedSite);

  // Fetch all sites
  useEffect(() => {
    const fetchSites = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await siteService.getAllSites();

        setSites(response);

        if (response.length > 0) {
          setSelectedSite(response[0].siteId);
          setSelectedDate(getSiteDate(response[0].timezone));
        }
      } catch (error) {
        console.error("Sites API Error:", error);

        setError(error.response?.data?.message || "Unable to load sites.");
      } finally {
        setLoading(false);
      }
    };

    fetchSites();
  }, []);

  // Get selected site's date range
  const getSelectedDateRange = () => {
    if (!activeSite?.timezone || !selectedDate) {
      return null;
    }

    return getSiteDayRange(activeSite.timezone, selectedDate);
  };

  // Fetch footfall
  useEffect(() => {
    if (!selectedSite || !activeSite?.timezone || !selectedDate) return;

    const fetchFootfall = async () => {
      try {
        setAnalyticsError("");
        setFootfall(null);

        const { fromUtc, toUtc } = getSelectedDateRange();

        const response = await analyticsService.getFootfall(
          selectedSite,
          fromUtc,
          toUtc,
        );

        setFootfall(response.footfall);
      } catch (error) {
        console.error("Footfall API Error:", error);

        setAnalyticsError(
          error.response?.data?.message || "Unable to load footfall data.",
        );
      }
    };

    fetchFootfall();
  }, [selectedSite, activeSite?.timezone, selectedDate]);

  // Fetch average dwell time
  useEffect(() => {
    if (!selectedSite || !activeSite?.timezone || !selectedDate) return;

    const fetchDwellTime = async () => {
      try {
        setDwellError("");
        setAvgDwellMinutes(null);

        const { fromUtc, toUtc } = getSelectedDateRange();

        const response = await analyticsService.getDwellTime(
          selectedSite,
          fromUtc,
          toUtc,
        );

        setAvgDwellMinutes(response.avgDwellMinutes);
      } catch (error) {
        console.error("Dwell Time API Error:", error);

        setDwellError(
          error.response?.data?.message || "Unable to load dwell time.",
        );
      }
    };

    fetchDwellTime();
  }, [selectedSite, activeSite?.timezone, selectedDate]);

  // Fetch occupancy chart data
  useEffect(() => {
    if (!selectedSite || !activeSite?.timezone || !selectedDate) return;

    const fetchOccupancy = async () => {
      try {
        setOccupancyLoading(true);
        setOccupancyError("");
        setOccupancyData([]);

        const { fromUtc, toUtc } = getSelectedDateRange();

        const response = await analyticsService.getOccupancy(
          selectedSite,
          fromUtc,
          toUtc,
        );

        const formattedData = (response.buckets || []).map((bucket) => ({
          time: bucket.local,
          occupancy: bucket.avg,
        }));

        setOccupancyData(formattedData);
      } catch (error) {
        console.error("Occupancy API Error:", error);

        setOccupancyError(
          error.response?.data?.message || "Unable to load occupancy data.",
        );
      } finally {
        setOccupancyLoading(false);
      }
    };

    fetchOccupancy();
  }, [selectedSite, activeSite?.timezone, selectedDate]);

  // Fetch demographics chart data
  useEffect(() => {
    if (!selectedSite || !activeSite?.timezone || !selectedDate) return;

    const fetchDemographics = async () => {
      try {
        setDemographicsLoading(true);
        setDemographicsError("");
        setDemographicsData([]);

        const { fromUtc, toUtc } = getSelectedDateRange();

        const response = await analyticsService.getDemographics(
          selectedSite,
          fromUtc,
          toUtc,
        );

        const formattedData = (response.buckets || []).map((bucket) => ({
          time: bucket.local,
          male: bucket.male,
          female: bucket.female,
        }));

        setDemographicsData(formattedData);
      } catch (error) {
        console.error("Demographics API Error:", error);

        setDemographicsError(
          error.response?.data?.message || "Unable to load demographics data.",
        );
      } finally {
        setDemographicsLoading(false);
      }
    };

    fetchDemographics();
  }, [selectedSite, activeSite?.timezone, selectedDate]);

  // Dashboard statistics
  const dashboardStats = [
    {
      title: "Live Occupancy",
      value: "--",
      icon: Users,
      description: "Waiting for live updates",
    },
    {
      title: "Today's Footfall",
      value: footfall !== null ? footfall.toLocaleString() : "--",
      icon: Footprints,
      description: analyticsError || "Visitors recorded today",
    },
    {
      title: "Average Dwell Time",
      value:
        avgDwellMinutes !== null ? `${avgDwellMinutes.toFixed(1)} min` : "--",
      icon: Clock,
      description: dwellError || "Average visitor duration",
    },
  ];

  // Handle site selection
  const handleSiteChange = (siteId) => {
    setSelectedSite(siteId);
  };

  // Handle date selection
  const handleDateChange = (event) => {
    setSelectedDate(event.target.value);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Site selector and datepicker */}
        <div className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center">
          {loading ? (
            <p className="text-gray-500">Loading sites...</p>
          ) : error ? (
            <p className="text-red-500">{error}</p>
          ) : (
            <SiteSelector
              sites={sites}
              selectedSite={selectedSite}
              onSiteChange={handleSiteChange}
            />
          )}

          <div className="flex items-center gap-2">
            <CalendarDays size={19} className="text-slate-500" />

            <input
              type="date"
              value={selectedDate}
              onChange={handleDateChange}
              max={
                activeSite?.timezone
                  ? getSiteDate(activeSite.timezone)
                  : undefined
              }
              className="rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-700 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            />
          </div>
        </div>

        {/* Selected site information */}
        {activeSite && (
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <MapPin size={18} />

            <span>
              {activeSite.name}, {activeSite.city}, {activeSite.country}
            </span>

            <span className="text-gray-400">({activeSite.timezone})</span>
          </div>
        )}

        {/* Dashboard statistics */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {dashboardStats.map((stat, index) => (
            <StatCard
              key={index}
              title={stat.title}
              value={stat.value}
              icon={stat.icon}
              description={stat.description}
            />
          ))}
        </div>

        {/* API errors */}
        {analyticsError && (
          <p className="text-sm text-red-500">Footfall: {analyticsError}</p>
        )}

        {dwellError && (
          <p className="text-sm text-red-500">Dwell time: {dwellError}</p>
        )}

        {/* Overall Occupancy */}
        <OccupancyChart
          occupancyData={occupancyData}
          loading={occupancyLoading}
          error={occupancyError}
        />

        {/* Demographics section */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-slate-900">Demographics</h2>

          <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
            <DemographicsChart
              demographicsData={demographicsData}
              loading={demographicsLoading}
              error={demographicsError}
            />

            <DemographicsAnalysisChart
              demographicsData={demographicsData}
              loading={demographicsLoading}
              error={demographicsError}
            />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Overview;
