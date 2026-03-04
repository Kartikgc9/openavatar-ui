/**
 * useAuth — authentication state hook.
 */

import { useState, useEffect, useCallback } from "react";
import { auth, UserProfile, APIError } from "@/lib/api";

interface AuthState {
  user: UserProfile | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  error: string | null;
}

export function useAuth() {
  const [state, setState] = useState<AuthState>({
    user: null,
    isLoading: true,
    isAuthenticated: false,
    error: null,
  });

  // Load current user on mount
  useEffect(() => {
    auth
      .me()
      .then((user) => setState({ user, isLoading: false, isAuthenticated: true, error: null }))
      .catch(() => setState({ user: null, isLoading: false, isAuthenticated: false, error: null }));
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    setState((s) => ({ ...s, isLoading: true, error: null }));
    try {
      await auth.login(email, password);
      const user = await auth.me();
      setState({ user, isLoading: false, isAuthenticated: true, error: null });
      return true;
    } catch (err) {
      const msg = err instanceof APIError ? err.message : "Login failed";
      setState((s) => ({ ...s, isLoading: false, error: msg }));
      return false;
    }
  }, []);

  const register = useCallback(async (email: string, password: string, username: string) => {
    setState((s) => ({ ...s, isLoading: true, error: null }));
    try {
      await auth.register(email, password, username);
      await auth.login(email, password);
      const user = await auth.me();
      setState({ user, isLoading: false, isAuthenticated: true, error: null });
      return true;
    } catch (err) {
      const msg = err instanceof APIError ? err.message : "Registration failed";
      setState((s) => ({ ...s, isLoading: false, error: msg }));
      return false;
    }
  }, []);

  const logout = useCallback(() => {
    auth.logout();
    setState({ user: null, isLoading: false, isAuthenticated: false, error: null });
  }, []);

  return { ...state, login, register, logout };
}
