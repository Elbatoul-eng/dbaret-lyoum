import { useState } from 'react';
import { useNavigate } from 'react-router';
import { getUtilisateurs } from '../services/api.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function Connexion() {
  const [email, setEmail] = useState('');
  const [motDePasse, setMotDePasse] = useState('');
  const [erreur, setErreur] = useState('');
  const { connecter } = useAuth();
  const navigate = useNavigate();
  const valide = email.includes('@') && motDePasse !== '';

  async function soumettre(e) {
    e.preventDefault();
    try {
      const users = await getUtilisateurs(email);
      const user = users.find((u) => u.email === email && u.password === motDePasse);
      if (!user) return setErreur('Email ou mot de passe incorrect.');
      connecter(user);
      navigate('/recettes');
    } catch {
      setErreur('Serveur indisponible.');
    }
  }

  return (
    <form className="formulaire" onSubmit={soumettre}>
      <h1>Connexion</h1>
      <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <input type="password" placeholder="Mot de passe" value={motDePasse} onChange={(e) => setMotDePasse(e.target.value)} />
      {erreur && <p className="erreur">{erreur}</p>}
      <button disabled={!valide}>Se connecter</button>
    </form>
  );
}