export function getPageMeta(pathname) {
  const parts = pathname.split("/").filter(Boolean);

  // Default fallback
  let title = "Tableau de Bord";
  let subtitle = "";
  let breadcrumb = parts.map((p) =>
    p.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())
  );

  // Switch-case mapping (you can add more)
  switch (pathname) {
    case "/monetique/OverView":
      title = "Vue 360°";
      subtitle = "Aperçu global du réseau Afriquia Gaz";
      break;

    case "/monetique/feed":
      title = "Fil d’Actualités";
      subtitle = "Alertes et recommandations en temps réel";
      break;

    case "/monetique/anomalie":
      title = "Détection d'Anomalie IA";
      subtitle = "Analyse comportementale et transactions suspectes";
      break;

    case "/monetique/prevision":
      title = "Prévisions";
      subtitle = "Analyse Prédictive & Simulation";
      break;

    case "/monetique/recommandation":
      title = "Recommandations IA";
      subtitle = "Suggestions intelligentes pour optimiser les limites de cartes et réduire les risques";
      break;

    case "/monetique/chatbot":
      title = "Assistant IA";
      subtitle = "Posez vos questions sur les alertes, transactions et analyses";
      break;

    case "/monetique":
      title = "Portefeuille Client";
      subtitle = "Gestion et supervision des clients monétiques";
      break;

    default:
      // Dynamic nested routes support (/monetique/client/123)
      if (parts.length > 1) {
        title = parts[parts.length - 1]
          .replace(/-/g, " ")
          .replace(/\b\w/g, (c) => c.toUpperCase());

        subtitle = parts[parts.length - 2]
          .replace(/-/g, " ")
          .replace(/\b\w/g, (c) => c.toUpperCase());
      }
      break;
  }

  return { title, subtitle, breadcrumb };
}
