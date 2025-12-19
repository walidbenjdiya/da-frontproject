export const normaliserTexte = (texte = "") => {
  return String(texte)
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .trim()
    .toLowerCase();
};
