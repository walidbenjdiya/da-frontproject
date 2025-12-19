import { Route } from "react-router-dom";
import Login from "../pages/auth/Login";
import Home from "../pages/Home";

// import PersonaSelectionMonetique from "../pages/persona/PersonaSelectionMonetique";
// import PersonaSelectionGaz from "../pages/persona/PersonaSelectionGaz";
// import BlankPersona from "../pages/common/BlankPersona";

const CommonRoutes = (
  <>
    <Route path="/" element={<Login />} />
    <Route path="/home" element={<Home />} />
    {/* <Route path="/persona-gaz" element={<PersonaSelectionGaz />} /> */}

    {/* <Route
      path="/blank-direction"
      element={
        <BlankPersona
          title="Personna Direction Monétique Afriquia"
          subtitle="Interface de gestion dédiée à la direction Afriquia"
        />
      }
    />
    <Route
      path="/blank-station"
      element={
        <BlankPersona
          title="Personna Station"
          subtitle="Interface de gestion dédiée aux stations Afriquia"
        />
      }
    />
    <Route
      path="/blank-onsite"
      element={
        <BlankPersona
          title="Personna Client OnSite"
          subtitle="Interface dédiée aux clients sur site"
        />
      }
    /> */}
  </>
);

export default CommonRoutes;
