import { Routes, Route } from 'react-router';
import Layout from './components/Layout.jsx';
import RouteProtegee from './components/RouteProtegee.jsx';
import Accueil from './pages/Accueil.jsx';
import ListeRecettes from './pages/ListeRecettes.jsx';
import DetailRecette from './pages/DetailRecette.jsx';
import FormulaireRecette from './pages/FormulaireRecette.jsx';
import Planificateur from './pages/Planificateur.jsx';
import Connexion from './pages/Connexion.jsx';
import PageIntrouvable from './pages/PageIntrouvable.jsx';

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path="/recettes" element={<ListeRecettes />} />
        <Route path="/recettes/nouveau" element={<RouteProtegee><FormulaireRecette key="ajout" /></RouteProtegee>} />
        <Route path="/recettes/:id" element={<DetailRecette />} />
        <Route path="/recettes/:id/modifier" element={<RouteProtegee><FormulaireRecette key="modif" /></RouteProtegee>} />
        <Route path="/planificateur" element={<Planificateur />} />
        <Route path="/connexion" element={<Connexion />} />
        <Route path="*" element={<PageIntrouvable />} />
      </Routes>
    </Layout>
  );
}