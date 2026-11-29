const getInitialState = () => {
  try {
    const savedToken = localStorage.getItem("shopverse_token");
    const savedUser = localStorage.getItem("shopverse_user");
    if (savedToken) {
      return {
        token: savedToken,
        user: savedUser ? JSON.parse(savedUser) : null,
        isAuthenticated: true,
      };
    }
  } catch (error) {
    console.error("Failed to load auth from localStorage:", error);
  }
  return {
    token: null,
    user: null,
    isAuthenticated: false,
  };
};

export const initialState = getInitialState();

export const authReducer = (state, action) => {
  switch (action.type) {
    case "LOGIN": {
      const data = action.payload?.data || action.payload || {};
      const token = data.token || (typeof data === "string" ? data : null);
      const user = {
        id: data.userId || data.id || data.user?.id || "",
        name: data.name || data.user?.name || data.userName || "User",
        email: data.email || data.user?.email || "",
        role: data.role || data.user?.role || "CUSTOMER",
      };

      try {
        if (token) localStorage.setItem("shopverse_token", token);
        localStorage.setItem("shopverse_user", JSON.stringify(user));
      } catch (err) {
        console.error("Failed to save auth to localStorage:", err);
      }

      return {
        ...state,
        token,
        user,
        isAuthenticated: !!token,
      };
    }

    case "LOGOUT": {
      try {
        localStorage.removeItem("shopverse_token");
        localStorage.removeItem("shopverse_user");
      } catch (err) {
        console.error("Failed to remove auth from localStorage:", err);
      }
      return {
        token: null,
        user: null,
        isAuthenticated: false,
      };
    }

    default:
      return state;
  }
};
