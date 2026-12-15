import { Link } from 'react-router';

export default function Accueil() {
  return (
    <>
      <h1>Qu'est-ce qu'on mange aujourd'hui ?</h1>
      <p>Planifiez vos repas selon votre budget.</p>
      <Link to="/recettes">Voir les recettes</Link>
    </>
  );
}