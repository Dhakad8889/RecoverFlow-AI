import { createContext, useContext, useState } from "react";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [notice, setNotice] = useState(null); // e.g. { type: "success", message: "..." }
  return (
    <AppContext.Provider value={{ notice, setNotice }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  return useContext(AppContext);
}
