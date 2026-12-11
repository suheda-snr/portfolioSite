import avatar320 from '../assets/avatar-320.webp';
import { MoreLink } from '../components/bits';
import { getStrings, pathFor, type Lang } from '../content';

export function NotFound({ lang }: { lang: Lang }) {
  const t = getStrings(lang);
  return (
    <div className="container page not-found">
      <img src={avatar320} width={160} height={160} alt="" />
      <div>
        <p className="eyebrow">404</p>
        <h1>{t.notFound.title}</h1>
        <p>{t.notFound.text}</p>
        <MoreLink href={pathFor({ lang, page: 'home' })}>{t.notFound.home}</MoreLink>
      </div>
    </div>
  );
}
