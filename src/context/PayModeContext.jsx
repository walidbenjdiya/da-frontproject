import { createContext, useContext, useState } from "react";

const PayModeContext = createContext();

export function PayModeProvider({ children }) {
  const [payMode, setPayMode] = useState("post");

  return (
    <PayModeContext.Provider value={{ payMode, setPayMode }}>
      {children}
    </PayModeContext.Provider>
  );
}

export function usePayMode() {
  return useContext(PayModeContext);
}
