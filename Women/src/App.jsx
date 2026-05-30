import React from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Contacts from './pages/Contacts';
import Tools from './pages/Tools';
import Resources from './pages/Resources';

function App() {
  const location = useLocation();

  return (
    <Layout>
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/contacts" element={<Contacts />} />
        <Route path="/tools" element={<Tools />} />
        <Route path="/resources" element={<Resources />} />
      </Routes>
    </Layout>
  );
}

export default App;
