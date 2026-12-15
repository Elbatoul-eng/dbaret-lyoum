import { Link } from 'react-router';

const etapes = [
  { titre: '1. Votre budget', texte: 'Indiquez le montant et le nombre de repas.' },
  { titre: '2. Vos préférences', texte: 'Choisissez normal ou végétarien.' },
  { titre: '3. Vos courses', texte: 'Recevez vos idées de repas et la liste à acheter.' },
];

export default function Accueil() {
  return (
    <>
      <section className="hero">
        <div>
          <h1>Qu'est-ce qu'on mange aujourd'hui ?</h1>
          <p>Des repas tunisiens adaptés à votre budget.</p>
          <div className="actions">
            <Link className="bouton" to="/planificateur">Planifier mes repas</Link>
            <Link className="bouton secondaire" to="/recettes">Voir les recettes</Link>
          </div>
        </div>
        <img src="/images/ojja.jpg" alt="Ojja aux merguez" />
      </section>

      <section className="grille">
        {etapes.map((e) => (
          <article key={e.titre} className="carte">
            <h3>{e.titre}</h3>
            <p>{e.texte}</p>
          </article>
        ))}
      </section>
    </>
  );
}