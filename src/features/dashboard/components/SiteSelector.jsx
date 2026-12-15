import React from "react";
import { MapPin } from "lucide-react";

const SiteSelector = ({ sites, selectedSite, onSiteChange }) => {
    return (
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <label
                htmlFor="siteSelector"
                className="flex items-center gap-2 text-sm font-medium text-slate-600"
            >
                <MapPin size={18} />
                Select Site
            </label>

            <select
                id="siteSelector"
                value={selectedSite}
                onChange={(event) => onSiteChange(event.target.value)}
                className="min-w-64 rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-700 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            >
                {sites.map((site) => (
                    <option key={site.siteId} value={site.siteId}>
                        {site.name}
                    </option>
                ))}
            </select>
        </div>
    );
};

export default SiteSelector;
