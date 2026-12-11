import { useEffect } from 'react'
import { Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import Home from './pages/Home'
import ProjectPage from './pages/ProjectPage'
import NotFound from './pages/NotFound'
import PopeyesExperience from './popeyes/PopeyesExperience'

// Ao mudar de rota, a página sempre volta para o topo
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

// Ao recarregar (F5) dentro da página de um projeto, volta para o início
function ReloadToHome() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  useEffect(() => {
    const [nav] = performance.getEntriesByType('navigation');
    if (nav?.type === 'reload' && pathname.startsWith('/projects/')) {
      navigate('/', { replace: true });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return null;
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ScrollToTop />
      <ReloadToHome />
      <Routes>
        {/* Portfólio na página inicial */}
        <Route path="/" element={<Home />} />
        <Route path="/projects/:slug" element={<ProjectPage />} />

        {/* Conceito pessoal Popeyes, apresentado como um dos projetos */}
        <Route path="/popeyes" element={<PopeyesExperience />} />

        {/* Endereço antigo do portfólio continua funcionando */}
        <Route path="/portfolio" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </MotionConfig>
  );
}
