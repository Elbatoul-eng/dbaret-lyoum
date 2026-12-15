import { Link } from 'react-router';

export default function RecetteCard({ id, nom, categorie, cout, duree, image }) {
  return (
    <article className="carte">
      {image && <img className="photo" src={image} alt={nom} />}
      <h3>{nom}</h3>
      <p>{categorie}</p>
      <p>{cout} DT · {duree} min</p>
      <Link to={`/recettes/${id}`}>Voir le détail</Link>
    </article>
  );
}