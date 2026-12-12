import { QueryClient } from "@tanstack/react-query";
import axios from "axios";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000, // data counts as fresh for 30s, so no refetch on every mount
      refetchOnWindowFocus: false,
      retry: (failureCount, error) => {
        // 4xx errors (bad input, unauthorized, not found) won't succeed on retry
        if (axios.isAxiosError(error)) {
          const status = error.response?.status;
          if (status && status >= 400 && status < 500) return false;
        }
        return failureCount < 2;
      },
    },
    mutations: {
      retry: false, // never auto-retry writes (a retried "send message" would duplicate it)
    },
  },
});