import { NavLink } from 'react-router';
import { useAuth } from '../context/AuthContext.jsx';
import { Link } from 'react-router';
import Logo from './Logo.jsx';
export default function Header() {
  const { utilisateur, deconnecter } = useAuth();

  return (
    <header className="header">
      <Link to="/">
        <Logo />
      </Link>
      <strong>Dbaret lyoum</strong>
      <nav>
        <NavLink to="/">Accueil</NavLink>
        <NavLink to="/recettes">Recettes</NavLink>
        <NavLink to="/planificateur">Planificateur</NavLink>
        {utilisateur ? (
          <>
            <span>Bonjour {utilisateur.nom}</span>
            <button onClick={deconnecter}>Déconnexion</button>
          </>
        ) : (
          <NavLink to="/connexion">Connexion</NavLink>
        )}
      </nav>
    </header>
  );
}