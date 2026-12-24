import { useRouter } from '../lib/router';
import { ActionLink } from './ActionLink';

export function NotFoundView() {
  const { content } = useRouter();

  return (
    <section className="surface-void bg-void text-chalk py-28 lg:py-40">
      <div className="editorial-container">
        <div className="max-w-2xl">
          <p className="type-meta mb-4 text-sky">{content.notFound.code}</p>
          <h1 className="type-h1 text-white">{content.notFound.title}</h1>
          <p className="type-lead mt-5 text-slate-light">{content.notFound.body}</p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <ActionLink href="/" variant="primary">
              {content.notFound.backHome}
            </ActionLink>
            {content.servicesMenu.map((item) => (
              <ActionLink key={item.id} href={item.path} variant="ghost-dark">
                {item.label}
              </ActionLink>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
