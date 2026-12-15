import { Link } from 'react-router';

const plats = [
  { image: '/images/ojja.jpg', nom: 'Ojja' },
  { image: '/images/couscous.jpg', nom: 'Couscous' },
  { image: '/images/makrouna.jpg', nom: 'Makrouna' },
  { image: '/images/masfouf.jpg', nom: 'Masfouf' },
];

const etapes = [
  { icone: '💰', titre: 'Fixez le budget', texte: 'Vous décidez combien dépenser.' },
  { icone: '🥗', titre: 'Vos préférences', texte: 'Normal ou végétarien.' },
  { icone: '🛒', titre: 'Faites les courses', texte: 'La liste se prépare toute seule.' },
];

export default function Accueil() {
  return (
    <>
      <section className="banniere">
        {['🥕', '🍅', '🥦', '🍋', '🌶️'].map((l) => (
          <span key={l} className="flottant" aria-hidden="true">{l}</span>
        ))}
        <h1>Bien manger, <em>dépenser moins.</em></h1>
        <p>Qu'est-ce qu'on mange aujourd'hui ? Dbaret lyoum vous répond selon votre budget.</p>
        <div className="actions">
          <Link className="bouton" to="/planificateur">Planifier mes repas</Link>
          <Link className="bouton secondaire" to="/recettes">Voir les recettes</Link>
        </div>
      </section>

      <section className="galerie">
        {plats.map((p) => (
          <figure key={p.nom}>
            <img src={p.image} alt={p.nom} />
            <figcaption>{p.nom}</figcaption>
          </figure>
        ))}
      </section>

      <h2 className="titre-centre">Comment ça marche ?</h2>
      <section className="grille">
        {etapes.map((e) => (
          <article key={e.titre} className="carte etape">
            <span className="icone">{e.icone}</span>
            <h3>{e.titre}</h3>
            <p>{e.texte}</p>
          </article>
        ))}
      </section>
    </>
  );
}