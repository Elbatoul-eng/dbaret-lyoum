import { Navigate } from 'react-router';
import { useAuth } from '../context/AuthContext.jsx';

export default function RouteProtegee({ children }) {
  const { utilisateur } = useAuth();
  return utilisateur ? children : <Navigate to="/connexion" replace />;
}