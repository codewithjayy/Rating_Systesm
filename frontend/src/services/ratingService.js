import axiosInstance
from "../utils/axiosInstance";

export const submitRating =
async (data) => {

  const response =
    await axiosInstance.post(
      "/ratings",
      data
    );

  return response.data;
};