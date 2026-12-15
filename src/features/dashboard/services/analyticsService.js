import api from "../../../services/api";

const getFootfall = async (siteId, fromUtc, toUtc) => {
    const response = await api.post("/api/analytics/footfall", {
        siteId,
        fromUtc,
        toUtc,
    });

    return response.data;
};

const getDwellTime = async (siteId, fromUtc, toUtc) => {
    const response = await api.post("/api/analytics/dwell", {
        siteId,
        fromUtc,
        toUtc,
    });

    return response.data;
};

const getOccupancy = async (siteId, fromUtc, toUtc) => {
    const response = await api.post("/api/analytics/occupancy", {
        siteId,
        fromUtc,
        toUtc,
    });

    return response.data;
};

const getDemographics = async (siteId, fromUtc, toUtc) => {
    const response = await api.post("/api/analytics/demographics", {
        siteId,
        fromUtc,
        toUtc,
    });

    return response.data;
};

const analyticsService = {
    getFootfall,
    getDwellTime,
    getOccupancy,
    getDemographics,
};

export default analyticsService;
