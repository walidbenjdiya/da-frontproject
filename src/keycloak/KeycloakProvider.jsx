import { useEffect, useState } from "react";
import KeycloakContext from "./keycloakContext";
import keycloak from "./keycloak";

export default function KeycloakProvider({ children }) {
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    keycloak
      .init({
        onLoad: "login-required", // 🔥 force login
        checkLoginIframe: false,
      })
      .then((authenticated) => {
        if (!authenticated) {
          keycloak.login();
        }
        setInitialized(true);
      });
  }, []);

  if (!initialized) {
    return <div>Loading authentication...</div>;
  }

  return (
    <KeycloakContext.Provider value={keycloak}>
      {children}
    </KeycloakContext.Provider>
  );
}
