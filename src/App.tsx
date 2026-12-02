import { Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { LearnPage } from './pages/LearnPage';
import { LessonPage } from './pages/LessonPage';
import { ConceptsPage } from './pages/ConceptsPage';
import { PropertiesPage } from './pages/PropertiesPage';
import { TheoremsPage } from './pages/TheoremsPage';
import { LabPage } from './pages/LabPage';
import { PlayPage } from './pages/PlayPage';
import { GamePage } from './pages/GamePage';
import { ResourcesPage } from './pages/ResourcesPage';
import { ResourceDetailPage } from './pages/ResourceDetailPage';
import { ContactPage } from './pages/ContactPage';
import { ProfilePage } from './pages/ProfilePage';
import { LoginPage, RegisterPage } from './pages/AuthPages';
import { NotFoundPage } from './pages/NotFoundPage';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="aprender" element={<LearnPage />} />
        <Route path="aprender/:slug" element={<LessonPage />} />
        <Route path="conceptos" element={<ConceptsPage />} />
        <Route path="propiedades" element={<PropertiesPage />} />
        <Route path="teoremas" element={<TheoremsPage />} />
        <Route path="laboratorio" element={<LabPage />} />
        <Route path="jugar" element={<PlayPage />} />
        <Route path="jugar/:id" element={<GamePage />} />
        <Route path="recursos" element={<ResourcesPage />} />
        <Route path="recursos/:slug" element={<ResourceDetailPage />} />
        <Route path="contacto" element={<ContactPage />} />
        <Route path="perfil" element={<ProfilePage />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="registro" element={<RegisterPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
