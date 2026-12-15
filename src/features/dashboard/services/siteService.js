import api from "../../../services/api";

const getAllSites = async () => {
    const response = await api.get("/api/sites");

    return response.data;
};

const getSiteById = async (siteId) => {
    const response = await api.get(`/api/sites/${siteId}`);

    return response.data;
};

const siteService = {
    getAllSites,
    getSiteById,
};

export default siteService;
