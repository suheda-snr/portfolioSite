import { createRoot } from 'react-dom/client';
import { App } from './App';
import { parsePath } from './content';
import { getMeta } from './meta';

/** Development only: render the page for the current URL in the browser. */
export function renderDev(): void {
  const route = parsePath(location.pathname);
  document.documentElement.lang = route.lang;
  document.title = getMeta(route).title;
  createRoot(document.getElementById('root')!).render(<App route={route} />);
}
