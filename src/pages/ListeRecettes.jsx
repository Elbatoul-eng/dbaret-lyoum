import { useEffect, useState } from 'react';
import { getRecettes } from '../services/api.js';
import RecetteCard from '../components/RecetteCard.jsx';
import Filtre from '../components/Filtre.jsx';
import { Link } from 'react-router';
import { useAuth } from '../context/AuthContext.jsx';
export default function ListeRecettes() {
  const { utilisateur } = useAuth();
  const [recettes, setRecettes] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState('');
  const [recherche, setRecherche] = useState('');
  const [categorie, setCategorie] = useState('');
  const [type, setType] = useState('');
  const [tri, setTri] = useState('');

  useEffect(() => {
    getRecettes()
      .then(setRecettes)
      .catch(() => setErreur('Impossible de charger les recettes.'))
      .finally(() => setChargement(false));
  }, []);

  if (chargement) return <p>Chargement...</p>;
  if (erreur) return <p>{erreur}</p>;

  const categories = [...new Set(recettes.map((r) => r.categorie))];
  const types = [...new Set(recettes.map((r) => r.typeAlimentaire))];

  const resultats = recettes
    .filter((r) => r.nom.toLowerCase().includes(recherche.toLowerCase()))
    .filter((r) => categorie === '' || r.categorie === categorie)
    .filter((r) => type === '' || r.typeAlimentaire === type);

  if (tri === 'asc') resultats.sort((a, b) => a.cout - b.cout);
  if (tri === 'desc') resultats.sort((a, b) => b.cout - a.cout);

  return (
    <>
      <h1>Recettes</h1>
      {utilisateur && <p><Link to="/recettes/nouveau">+ Ajouter une recette</Link></p>}
      <div className="filtres">
        <input
          placeholder="Rechercher par nom"
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />
        <Filtre label="Catégorie" valeur={categorie} options={categories} onChange={setCategorie} />
        <Filtre label="Type" valeur={type} options={types} onChange={setType} />
        <select value={tri} onChange={(e) => setTri(e.target.value)}>
          <option value="">Sans tri</option>
          <option value="asc">Coût croissant</option>
          <option value="desc">Coût décroissant</option>
        </select>
      </div>

      {resultats.length === 0 ? (
        <p>Aucune recette trouvée.</p>
      ) : (
        <div className="grille">
          {resultats.map((r) => (
            <RecetteCard key={r.id} {...r} />
          ))}
        </div>
      )}
    </>
  );
}