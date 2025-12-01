
import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { PageView } from './types';
import { Home } from './pages/Home';
import { Give } from './pages/Give';
import { Admin } from './pages/Admin';
import { Events } from './pages/Events';
import { Sermons } from './pages/Sermons';
import { Ministries } from './pages/Ministries';
import { About } from './pages/About';
import { Contact } from './pages/Contact';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageView>('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={setCurrentPage} />;
      case 'give':
        return <Give />;
      case 'events':
        return <Events />;
      case 'admin':
        return <Admin />;
      case 'about':
        return <About />;
      case 'ministries':
        return <Ministries />;
      case 'sermons':
        return <Sermons />;
      case 'contact':
        return <Contact />;
      default:
        return <Home onNavigate={setCurrentPage} />;
    }
  };

  // Admin page typically has its own layout, but we keep the structure consistent for this demo
  if (currentPage === 'admin') {
    return <Admin />;
  }

  return (
    <Layout currentPage={currentPage} onNavigate={setCurrentPage}>
      {renderPage()}
    </Layout>
  );
};

export default App;
