import { createContext, useContext, useState } from "react";

type AuthContextType = {
    user: string | null
    login: (name: string) => void
    logout: () => void
    isLoading: boolean
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);