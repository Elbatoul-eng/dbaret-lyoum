import Header from './Header.jsx';
import Footer from './Footer.jsx';
import BoutonHaut from './BoutonHaut.jsx';

export default function Layout({ children }) {
  return (
    <>
      <Header />
      <main className="contenu">{children}</main>
      <Footer />
      <BoutonHaut />
    </>
  );
}