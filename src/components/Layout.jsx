import Header from './Header.jsx';

export default function Layout({ children }) {
  return (
    <>
      <Header />
      <main className="contenu">{children}</main>
    </>
  );
}
