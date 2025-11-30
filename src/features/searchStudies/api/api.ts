import { axiosInstance } from "@/shared/api";
import { type SearchStudiesResponse, type SearchStudiesRequest } from "./types";

export const fetchSearchStudies = async (params: SearchStudiesRequest) => {
  const response = await axiosInstance.get<SearchStudiesResponse>('/studies', {
    params: { ...params  },
  });
  return response.data;
}