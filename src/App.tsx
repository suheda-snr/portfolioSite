import { Layout } from './components/Layout';
import type { Route } from './content';
import { Home } from './pages/Home';
import { NotFound } from './pages/NotFound';
import { ProjectPage, ProjectsPage } from './pages/Projects';

export function App({ route }: { route: Route }) {
  return (
    <Layout route={route}>
      {route.page === 'home' && <Home lang={route.lang} />}
      {route.page === 'projects' && <ProjectsPage lang={route.lang} />}
      {route.page === 'project' && route.projectId && <ProjectPage lang={route.lang} id={route.projectId} />}
      {route.page === 'notFound' && <NotFound lang={route.lang} />}
    </Layout>
  );
}
