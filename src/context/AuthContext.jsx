import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [utilisateur, setUtilisateur] = useState(() =>
    JSON.parse(localStorage.getItem('utilisateur'))
  );

  const connecter = (u) => {
    const infos = { id: u.id, nom: u.nom };
    localStorage.setItem('utilisateur', JSON.stringify(infos));
    setUtilisateur(infos);
  };

  const deconnecter = () => {
    localStorage.removeItem('utilisateur');
    setUtilisateur(null);
  };

  return (
    <AuthContext.Provider value={{ utilisateur, connecter, deconnecter }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);