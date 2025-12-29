import Keycloak from "keycloak-js";

const keycloak = new Keycloak({
  url: "http://localhost:8080", // URL Keycloak
  realm: "afriquia-realm",              // ton realm
  clientId: "frontend-Afriquia",  // client FRONT
});

export default keycloak;
