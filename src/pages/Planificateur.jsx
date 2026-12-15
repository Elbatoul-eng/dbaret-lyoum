import { useEffect, useState } from 'react';
import { getRecettes } from '../services/api.js';
import { promos } from '../data/promos.js';
import RecetteCard from '../components/RecetteCard.jsx';

export default function Planificateur() {
  const [recettes, setRecettes] = useState([]);
  const [erreur, setErreur] = useState('');
  const [budget, setBudget] = useState('20');
  const [nbRepas, setNbRepas] = useState('3');
  const [preference, setPreference] = useState('');

  useEffect(() => {
    getRecettes()
      .then(setRecettes)
      .catch(() => setErreur('Impossible de charger les recettes.'));
  }, []);

  const candidats = recettes
    .filter((r) => preference === '' || r.typeAlimentaire === preference)
    .sort((a, b) => a.cout - b.cout);

  const menu = [];
  let total = 0;
  for (const r of candidats) {
    if (menu.length < Number(nbRepas) && total + r.cout <= Number(budget)) {
      menu.push(r);
      total += r.cout;
    }
  }

  const courses = [...new Set(menu.flatMap((r) => r.ingredients))];

  if (erreur) return <p>{erreur}</p>;

  return (
    <>
      <h1>Mon planificateur</h1>
      <div className="filtres">
        <label>
          Budget (DT){' '}
          <input type="number" min="1" value={budget} onChange={(e) => setBudget(e.target.value)} />
        </label>
        <label>
          Nombre de repas{' '}
          <input type="number" min="1" value={nbRepas} onChange={(e) => setNbRepas(e.target.value)} />
        </label>
        <label>
          Préférence{' '}
          <select value={preference} onChange={(e) => setPreference(e.target.value)}>
            <option value="">Toutes</option>
            <option value="Végétarien">Végétarien</option>
            <option value="Normal">Normal</option>
          </select>
        </label>
      </div>

      {menu.length === 0 ? (
        <p>Aucun repas possible avec ces critères.</p>
      ) : (
        <>
          <h2>{menu.length} repas pour {total} DT</h2>
          <div className="grille">
            {menu.map((r) => <RecetteCard key={r.id} {...r} />)}
          </div>
          <h2>Liste de courses</h2>
          <ul>
            {courses.map((c) => (
              <li key={c}>
                {c} {promos[c] && <strong>Promo {promos[c]}</strong>}
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}