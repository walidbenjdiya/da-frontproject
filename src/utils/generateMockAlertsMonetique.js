// // src/utils/generateMockAlertsMonetique.js
// export const alertTemplatesMonetique = [
//   {
//     type: 'montant_inhabituel',
//     category: 'Fraude & Sécurité',
//     icon: "AlertTriangle",
//     severity: 'critique',
//     title: 'Montant inhabituel',
//     description: '5 fois supérieur à la moyenne',
//     department: 'Monétique',
//     location: 'Casablanca',
//     baseRisk: 88,
//     baseImpactMAD: 45000,

//   },
//   {
//     type: 'localisation_inhabituelle',
//     category: 'Fraude & Sécurité',
//     icon: "Globe",
//     severity: 'élevée',
//     title: 'Localisation inhabituelle',
//     description: 'Transaction à l’étranger',
//     department: 'Monétique',
//     location: 'Hors Maroc',
//     baseRisk: 82,
//     baseImpactMAD: 6000,

//   },
//   {
//     type: 'frequence_elevee',
//     category: 'Fraude & Sécurité',
//     icon: "TrendingUp",
//     severity: 'élevée',
//     title: 'Fréquence élevée',
//     description: '5 transactions en 10 minutes',
//     department: 'Monétique',
//     location: 'Rabat',
//     baseRisk: 85,
//     baseImpactMAD: 3200,

//   },
//   {
//     type: 'tentative_apres_blocage',
//     category: 'Fraude & Sécurité',
//     icon: "Shield",
//     severity: 'critique',
//     title: 'Tentative de transaction après blocage',
//     description: 'Tentative après blocage de la carte',
//     department: 'Monétique',
//     location: 'Tanger',
//     baseRisk: 96,
//     baseImpactMAD: 89000,

//   },
//   {
//     type: 'heure_inhabituelle',
//     category: 'Fraude & Sécurité',
//     icon: "Clock",
//     severity: 'moyenne',
//     title: 'Heure inhabituelle de transaction',
//     description: 'Horaires nocturnes ou atypiques',
//     department: 'Monétique',
//     location: 'Fès',
//     baseRisk: 71,
//     baseImpactMAD: 3200,

//   }
// ];

// export const generateMockAlertsMonetique = (count = 10) => {
//   const alerts = [];
//   const now = new Date();

//   // Mock merchant data
//   const merchants = [
//     { name: "Morocco Mall Electronics", city: "Casablanca" },
//     { name: "Marjane Hypermarché", city: "Rabat" },
//     { name: "Station Afriquia", city: "Marrakech" },
//     { name: "Virement International", city: "Tanger" },
//     { name: "Acima Shopping", city: "Fès" },
//   ];

//   // Mock metadata
//   const channels = ["POS", "E-commerce", "Mobile"];
//   const countries = ["MA", "FR"];
//   const issuers = ["Banque Populaire", "Attijariwafa Bank", "CIH"];

//   // Helpers
//   const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
//   const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

//   for (let i = 0; i < count; i++) {
//     const tpl = pick(alertTemplatesMonetique);
//     const merchant = pick(merchants);
//     const channel = pick(channels);
//     const country = pick(countries);
//     const issuer = pick(issuers);

//     // Randomized values
//     const amount = rand(100, 90000);
//     const recentOps = rand(1, 8);
//     const hoursAgo = rand(0, 24);

//     const riskScore = Math.min(100, tpl.baseRisk + rand(-10, 10));
//     const financialImpact = Math.round(
//       tpl.baseImpactMAD * (0.8 + Math.random() * 0.8)
//     );

//     alerts.push({
//       id: `mnq-${i + 1}`,

//       // From template
//       type: tpl.type,
//       icon: tpl.icon,
//       category: tpl.category,
//       severity: tpl.severity.toLowerCase(),
//       title: tpl.title,
//       description: tpl.description,
//       department: tpl.department || "Monétique",
//       location: merchant.city,

//       // Dynamic metadata
//       merchantName: merchant.name,
//       channel,
//       country,
//       issuer,
//       cardLast4: `${rand(1000, 9999)}`,

//       // Values used by FeedCard
//       amount,
//       currency: country === "MA" ? "MAD" : "EUR",
//       recentCountLastHour: recentOps,
//       riskScore,
//       financialImpact,

//       // Timestamps & state
//       timestamp: new Date(now - hoursAgo * 3600 * 1000),
//       status: pick(["new", "investigating", "resolved"]),
//       likes: rand(0, 15),
//       comments: rand(0, 8),
//       views: rand(20, 120),
//     });
//   }

//   // Newest first
//   return alerts.sort((a, b) => b.timestamp - a.timestamp);
// };
