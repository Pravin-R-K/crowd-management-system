import api from "../../../services/api";

const getEntryExitRecords = async (
    siteId,
    fromUtc,
    toUtc,
    pageSize = 5,
    pageNumber = 1,
) => {
    const response = await api.post("/api/analytics/entry-exit", {
        siteId,
        fromUtc,
        toUtc,
        pageSize,
        pageNumber,
    });

    return response.data;
};

const entryService = {
    getEntryExitRecords,
};

export default entryService;
