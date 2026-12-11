import '@fontsource-variable/bricolage-grotesque';
import '@fontsource-variable/nunito-sans';
import './styles/tokens.css';
import './styles/base.css';
import './styles/sections.css';
import { enhance } from './enhance';

if (import.meta.env.DEV) {
  // In `npm run dev` there is no prerendered HTML, so render the app in the browser.
  // This branch is removed from the production bundle.
  import('./dev').then(({ renderDev }) => {
    renderDev();
    enhance();
  });
} else {
  enhance();
}
