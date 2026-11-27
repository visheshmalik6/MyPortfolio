import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { IdeProvider } from './context/IdeContext';
import { IdeLayout } from './components/IdeLayout';
import { HomePage } from './pages/HomePage';
import { ProjectPage } from './pages/ProjectPage';

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <IdeProvider>
        <Routes>
          <Route path="/" element={<IdeLayout />}>
            <Route index element={<HomePage />} />
            <Route path="projects/:slug" element={<ProjectPage />} />
          </Route>
        </Routes>
      </IdeProvider>
    </BrowserRouter>
  );
};

export default App;
