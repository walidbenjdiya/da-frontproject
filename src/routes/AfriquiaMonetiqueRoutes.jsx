import { Route } from "react-router-dom";
import MonetiqueRootLayout from "../layouts/MonetiqueRootLayout";

import MainDashboard from "../pages/monetique/MainDashboard";
import Vue360 from "../pages/monetique/Vue360";
import Feed from "../pages/monetique/Feed";
import Prevision from "../pages/monetique/Prevision";
import Anomalie from "../pages/monetique/Anomalie";
import Recommandation from "../pages/monetique/Recommandation";






export default function AfriquiaMonetiqueRoutes() {
  return (
    <Route path="monetique" element={<MonetiqueRootLayout />}>
      <Route index element={<MainDashboard />} />
      <Route path="OverView" element={<Vue360 />} />
      <Route path="feed" element={<Feed />} />
      <Route path="prevision" element={<Prevision />} />
      <Route path="anomalie" element={<Anomalie />} />
      <Route path="recommandation" element={<Recommandation />} />




      {/* <Route path="cartes" element={<CartesMonetique />} /> */}
    </Route>
  );
}
