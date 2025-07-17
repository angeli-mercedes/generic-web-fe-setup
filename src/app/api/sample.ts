import { API_ENDPOINT, API_QUERY_KEY, API_VERSION } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export const useGetSample = () => {
  return useQuery({
    queryKey: [API_QUERY_KEY.SAMPLE],
    queryFn: async () => {
      const response = await axios.get(API_ENDPOINT.SAMPLE(API_VERSION.V1), {});

      return response.data.data;
    },
    retry: 0,
  });
};
