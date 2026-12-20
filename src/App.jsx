import React, { useCallback, useEffect, useState } from 'react';
import './index.css';
import Preloader from './components/common/Preloader';
import Header from './components/header/Header';
import Nav from './components/nav/Nav';
import About from './components/about/About';
import Experience from './components/experience/Experience';
import Work from './components/work/Work';
import Portfolio from './components/portfolio/Portfolio';
import Services from './components/services/Services';
import Contact from './components/contact/Contact';
import Footer from './components/footer/Footer';
import ChatWidget from './components/chat/ChatWidget';

/*
 * The page mounts only once the intro hands over. Mounting behind the curtain
 * would burn the hero's entrance animation while nobody could see it, so the
 * sections start building at the moment the curtain parts.
 */
const App = () => {
  const [ready, setReady] = useState(false);
  const handleDone = useCallback(() => setReady(true), []);

  useEffect(() => {
    document.body.classList.toggle('is-booting', !ready);
    return () => document.body.classList.remove('is-booting');
  }, [ready]);

  return (
    <>
      <Preloader onDone={handleDone} />

      {ready && (
        <>
          <Header />
          <Nav />
          <main>
            <About />
            <Experience />
            <Work />
            <Portfolio />
            <Services />
            <Contact />
          </main>
          <Footer />
          <ChatWidget />
        </>
      )}
    </>
  );
};

export default App;
