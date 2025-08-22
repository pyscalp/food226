import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Menu from './pages/Menu';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';

function App() {
  const location = useLocation();

  // This component ensures that the page scrolls to the top on route change.
  const ScrollToTop = () => {
    const { pathname } = useLocation();
    React.useEffect(() => {
      if (typeof window !== 'undefined') {
        window.scrollTo(0, 0);
      }
    }, [pathname]);
    return null;
  };

  return (
    <>
      <ScrollToTop />
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="tentang" element={<About />} />
          <Route path="menu" element={<Menu />} />
          <Route path="galeri" element={<Gallery />} />
          <Route path="kontak" element={<Contact />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;