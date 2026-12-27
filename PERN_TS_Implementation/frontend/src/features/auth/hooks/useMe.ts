import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import {tokenStorage} from "@/lib/token-storage";
import { authApi } from "../api/authApi";
import { authKeys } from "../keys";
import type { User } from "../types";

export function useMe() {
    return useQuery({
        queryKey: authKeys.me,
        queryFn: async (): Promise<User | null> => {
            if(!tokenStorage.get()) return null;

            try {
                return await authApi.verify();
            } catch (error) {
                // Token expired or invalid: we are logged out, not "broken"
                if(axios.isAxiosError(error) && error.response?.status === 401) {
                    tokenStorage.clear();
                    return null;
                }
                throw error;  // network or server errors are real errors
            }
        },
        staleTime: 5 * 60 * 1000,  // 5 minutes
        retry: false,  // don't retry on error, we handle it above
    })
}