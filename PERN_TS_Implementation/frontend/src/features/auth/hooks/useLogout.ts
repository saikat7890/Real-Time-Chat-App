import { useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { tokenStorage } from "@/lib/token-storage";

export function useLogout() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return () => {
    tokenStorage.clear();
    queryClient.clear(); // drop ALL cached data: chats, messages, the user
    navigate("/auth", { replace: true });
  };
}