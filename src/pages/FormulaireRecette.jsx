import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { ajouterRecette, getRecette, modifierRecette } from '../services/api.js';

const vide = {
  nom: '', description: '', categorie: 'Déjeuner', typeAlimentaire: 'Normal',image: '',
  ingredients: '', etapes: '', cout: '', duree: '',
};

const enListe = (texte) => [...new Set(texte.split('\n').map((l) => l.trim()).filter(Boolean))];

export default function FormulaireRecette() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(vide);
  const [erreur, setErreur] = useState('');

  useEffect(() => {
    if (!id) return;
    getRecette(id)
      .then((r) => setForm({ ...r, ingredients: r.ingredients.join('\n'), etapes: r.etapes.join('\n') }))
      .catch(() => setErreur('Recette introuvable.'));
  }, [id]);

  const changer = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const erreurs = [];
  if (!form.nom.trim()) erreurs.push('Le nom est obligatoire.');
  if (!form.description.trim()) erreurs.push('La description est obligatoire.');
  if (enListe(form.ingredients).length === 0) erreurs.push('Ajoutez au moins un ingrédient.');
  if (enListe(form.etapes).length === 0) erreurs.push('Ajoutez au moins une étape.');
  if (!(Number(form.cout) > 0)) erreurs.push('Le coût doit être positif.');
  if (!(Number(form.duree) > 0)) erreurs.push('La durée doit être positive.');

  async function soumettre(e) {
    e.preventDefault();
    if (erreurs.length > 0) return;
    const recette = {
      ...form,
      ingredients: enListe(form.ingredients),
      etapes: enListe(form.etapes),
      cout: Number(form.cout),
      duree: Number(form.duree),
    };
    try {
      if (id) await modifierRecette(id, recette);
      else await ajouterRecette(recette);
      navigate('/recettes');
    } catch {
      setErreur("L'enregistrement a échoué.");
    }
  }

  return (
    <form className="formulaire" onSubmit={soumettre}>
      <h1>{id ? 'Modifier la recette' : 'Nouvelle recette'}</h1>
      <input name="nom" placeholder="Nom" value={form.nom} onChange={changer} />
      <textarea name="description" placeholder="Description" value={form.description} onChange={changer} />
      <select name="categorie" value={form.categorie} onChange={changer}>
        {['Petit-déjeuner', 'Déjeuner', 'Dîner', 'Entrée', 'Dessert'].map((c) => <option key={c}>{c}</option>)}
      </select>
      <select name="typeAlimentaire" value={form.typeAlimentaire} onChange={changer}>
        <option>Normal</option>
        <option>Végétarien</option>
      </select>
      <textarea name="ingredients" rows="5" placeholder="Ingrédients (un par ligne)" value={form.ingredients} onChange={changer} />
      <textarea name="etapes" rows="5" placeholder="Étapes (une par ligne)" value={form.etapes} onChange={changer} />
      <input name="cout" type="number" step="any" placeholder="Coût (DT)" value={form.cout} onChange={changer} />
      <input name="duree" type="number" placeholder="Durée (min)" value={form.duree} onChange={changer} />
      {erreurs.map((m) => <p key={m} className="erreur">{m}</p>)}
      {erreur && <p className="erreur">{erreur}</p>}
      <button disabled={erreurs.length > 0}>Enregistrer</button>
      <input name="image" placeholder="Image (ex. /images/lablabi.jpg)" value={form.image || ''} onChange={changer} />
      <input name="image" placeholder="Image (ex. /images/ojja.jpg)" value={form.image || ''} onChange={changer} />
      <input name="image" placeholder="Image (ex. /images/mechouia.jpg)" value={form.image || ''} onChange={changer} />
    </form>
  );
}