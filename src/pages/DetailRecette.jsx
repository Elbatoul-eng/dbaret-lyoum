import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import { getRecette, supprimerRecette } from '../services/api.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function DetailRecette() {
  const { id } = useParams();
  const [recette, setRecette] = useState(null);
  const [erreur, setErreur] = useState('');
  const { utilisateur } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    getRecette(id).then(setRecette).catch(() => setErreur('Recette introuvable.'));
  }, [id]);

  async function supprimer() {
    if (!window.confirm('Supprimer cette recette ?')) return;
    try {
      await supprimerRecette(id);
      navigate('/recettes');
    } catch {
      setErreur('La suppression a échoué.');
    }
  }

  if (erreur) return <p className="erreur">{erreur}</p>;
  if (!recette) return <p>Chargement...</p>;

  return (
    <>
      <h1>{recette.nom}</h1>
      {recette.image && <img className="photo grande" src={recette.image} alt={recette.nom} />}
      <p>{recette.description}</p>
      <p>{recette.categorie} · {recette.typeAlimentaire} · {recette.cout} DT · {recette.duree} min</p>
      <h2>Ingrédients</h2>
      <ul>{recette.ingredients.map((i) => <li key={i}>{i}</li>)}</ul>
      <h2>Préparation</h2>
      <ol>{recette.etapes.map((etape) => <li key={etape}>{etape}</li>)}</ol>
      {utilisateur && (
        <div className="filtres">
          <Link to={`/recettes/${id}/modifier`}>Modifier</Link>
          <button onClick={supprimer}>Supprimer</button>
        </div>
      )}
    </>
  );
}