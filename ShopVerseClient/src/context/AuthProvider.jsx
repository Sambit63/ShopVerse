import { useReducer, useEffect, useState } from "react";

import AuthContext from "./AuthContext";
import { authReducer, initialState } from "./AuthReducer";
import { axiosInstance } from "../services/api";
import { setToken, clearToken } from "../services/tokenManager";

const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);
  const [showLogin, setShowLogin] = useState(false);

  useEffect(() => {
    if (state.token) {
      axiosInstance.defaults.headers.common["Authorization"] =
        `Bearer ${state.token}`;
      setToken(state.token);
    } else {
      delete axiosInstance.defaults.headers.common["Authorization"];
      clearToken();
    }
  }, [state.token]);

  // Automatically dismiss login modal if user becomes authenticated
  useEffect(() => {
    if (state.isAuthenticated && showLogin) {
      setShowLogin(false);
    }
  }, [state.isAuthenticated, showLogin]);

  return (
    <AuthContext.Provider
      value={{
        state,
        dispatch,
        showLogin,
        setShowLogin,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
