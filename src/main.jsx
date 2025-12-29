
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { ThemeProviderWrapper } from "./context/ThemeContext.jsx";


import { BrowserRouter } from "react-router-dom";
import KeycloakProvider from './keycloak/KeycloakProvider.jsx';
//import theme from "./theme";
//import  GlobalStyles  from "./theme/globalStyles.jsx";


createRoot(document.getElementById('root')).render(
    <StrictMode>
      <BrowserRouter>
        <KeycloakProvider>
          <ThemeProviderWrapper>
            <App />
          </ThemeProviderWrapper>
        </KeycloakProvider>
      </BrowserRouter>
    </StrictMode>
)
