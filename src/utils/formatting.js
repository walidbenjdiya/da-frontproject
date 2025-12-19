export const formatMontant = (montant) => {
  if (!Number.isFinite(montant)) return "—";
  if (montant === 0) return "0 MAD";
  return `${Math.abs(montant).toLocaleString("fr-MA")} MAD`;
};

export const formatK = (n) => `${(n / 1000).toFixed(0)}K MAD`;
