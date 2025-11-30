import { axiosInstance } from "@/shared/api";
import { type DetailedStudy } from "@/shared/types/detailedStudy";

export const fetchStudy = async (nctId: string) => {
  const response = await axiosInstance.get<DetailedStudy>(`studies/${nctId}`);
  return response.data;
};
