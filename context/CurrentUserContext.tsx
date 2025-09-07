import { getCurrentUser } from "@/lib/appwrite";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { createContext } from "react";

interface CurrentUserContextType {
  isLoggedIn: boolean;
  user: User | null;
  loading: boolean;
  invalidateCurrentUser: () => void;
}

interface User {
  $id: string;
  name: string;
  email: string;
  avatar: string;
}

export const CurrentUserContext = createContext<CurrentUserContextType>({
  isLoggedIn: false,
  user: null,
  loading: false,
  invalidateCurrentUser: () => {},
});

export default function CurrentUserContextProvider({ children }: any) {
  const queryClient = useQueryClient();

  const { data: user = null, isLoading: loading } = useQuery({
    queryKey: ["CurrentUser"],
    queryFn: getCurrentUser,
  });

  const isLoggedIn = !!user;

  function invalidateCurrentUser() {
    queryClient.invalidateQueries({ queryKey: ["CurrentUser"] });
  }

  const value: CurrentUserContextType = {
    isLoggedIn,
    user,
    loading,
    invalidateCurrentUser,
  };

  return (
    <CurrentUserContext.Provider value={value}>
      {children}
    </CurrentUserContext.Provider>
  );
}
