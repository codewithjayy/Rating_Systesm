import axiosInstance
from "../utils/axiosInstance";

export const getDashboardData =
async () => {

  const response =
    await axiosInstance.get(
      "/admin/dashboard"
    );

  return response.data;
};

export const getUsers =
async () => {

  const response =
    await axiosInstance.get(
      "/admin/users"
    );

  return response.data;
};

export const getStores = async () => {

  const response =
    await axiosInstance.get(
      "/admin/stores"
    );

  return response.data;
};

export const getRatings =
async () => {

  const response =
    await axiosInstance.get(
      "/admin/ratings"
    );

  return response.data;
};