import { useState } from 'react';
import ContainerList from './components/ContainerList';
import ImageList from './components/ImageList';

function App() {
  const [activeTab, setActiveTab] = useState('containers');

  return (
    <div className="app">
      <header className="header">
        <h1>🐳 Docker Manager</h1>
      </header>

      <nav className="tabs">
        <button 
          className={activeTab === 'containers' ? 'active' : ''} 
          onClick={() => setActiveTab('containers')}
        >
          Containers
        </button>
        <button 
          className={activeTab === 'images' ? 'active' : ''} 
          onClick={() => setActiveTab('images')}
        >
          Images
        </button>
      </nav>

      <main className="content">
        {activeTab === 'containers' && <ContainerList />}
        {activeTab === 'images' && <ImageList />}
      </main>
    </div>
  );
}

export default App;
