import { renderToStaticMarkup } from 'react-dom/server';
import { App } from './App';
import { allRoutes, pathFor, type Route } from './content';
import { getMeta, renderHead } from './meta';

export { allRoutes, pathFor };

/** Render one route to static HTML. Used only at build time by scripts/prerender.mjs. */
export function render(route: Route) {
  const html = renderToStaticMarkup(<App route={route} />);
  const head = renderHead(getMeta(route), route.lang);
  return { html, head };
}
