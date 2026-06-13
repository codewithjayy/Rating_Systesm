import axiosInstance
from "../utils/axiosInstance";

export const getStores =
async (search = "") => {

  const response =
    await axiosInstance.get(
      `/stores?search=${search}`
    );

  return response.data;
};