import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { parsePath } from './content';
import { getMeta } from './meta';

/** Development only: render the page for the current URL in the browser. */
export function renderDev(): void {
  const route = parsePath(location.pathname);
  document.documentElement.lang = route.lang;
  document.title = getMeta(route).title;
  const root = createRoot(document.getElementById('root')!);
  flushSync(() => root.render(<App route={route} />));
  // The browser looked for #section before the page existed, so jump there now.
  // Again after fonts and images load, since they push the section down.
  const jump = () => {
    if (location.hash) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
  };
  jump();
  if (document.readyState === 'complete') document.fonts.ready.then(jump);
  else window.addEventListener('load', jump, { once: true });
}
