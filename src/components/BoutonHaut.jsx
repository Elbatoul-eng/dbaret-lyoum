import { useEffect, useState } from 'react';

export default function BoutonHaut() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const surveiller = () => setVisible(window.scrollY > 300);
    window.addEventListener('scroll', surveiller);
    return () => window.removeEventListener('scroll', surveiller);
  }, []);

  if (!visible) return null;

  return (
    <button className="haut" aria-label="Retour en haut" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
      ↑
    </button>
  );
}