const API = import.meta.env.VITE_API_URL || 'http://localhost:3001';

async function requete(chemin, options) {
  const reponse = await fetch(`${API}${chemin}`, options);
  if (!reponse.ok) throw new Error('Erreur API');
  return reponse.json();
}

const envoyer = (method, donnees) => ({
  method,
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(donnees),
});

export const getRecettes = () => requete('/recettes');
export const getRecette = (id) => requete(`/recettes/${id}`);
export const ajouterRecette = (recette) => requete('/recettes', envoyer('POST', recette));
export const modifierRecette = (id, recette) => requete(`/recettes/${id}`, envoyer('PUT', recette));
export const supprimerRecette = (id) => requete(`/recettes/${id}`, { method: 'DELETE' });
export const getUtilisateurs = (email) => requete(`/users?email=${encodeURIComponent(email)}`);