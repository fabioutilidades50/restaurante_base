import { BUSINESS } from '../config/business';
import { useConsent } from '../context/ConsentContext';
import { withBase } from '../hooks/useRouter';
import type { LegalRoute, RoutePath } from '../types/business';

interface LegalPageProps {
  route: LegalRoute;
  onNavigate: (route: RoutePath) => void;
}

export function LegalPage({ route, onNavigate }: LegalPageProps) {
  const doc = BUSINESS.legal[route];
  const { openPreferences } = useConsent();

  return (
    <section
      data-surface="light"
      className="surface-light bg-[var(--limestone)] text-[var(--ink)] pt-32 pb-24"
    >
      <div className="container-editorial max-w-[920px]">
        <a
          href={withBase('/')}
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="seta seta-back text-[var(--wine-dark)] no-underline"
        >
          <span aria-hidden="true">←</span>
          <span>{BUSINESS.ui.legalBackHome}</span>
        </a>

        <header className="mt-8 border-b border-[var(--line-dark)] pb-8">
          <p className="eyebrow text-[var(--wine-dark)]">{doc.eyebrow}</p>
          <h1 className="mt-3 font-display text-[clamp(42px,6vw,76px)] text-[var(--ink)]">
            {doc.title}
          </h1>
          <p className="mt-4 text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
            {BUSINESS.ui.legalUpdatedPrefix} {doc.updatedAt}
          </p>
        </header>

        <div className="divide-y divide-[var(--line-dark)]">
          {doc.sections.map((section) => (
            <article key={section.heading} className="py-8">
              <h2 className="font-display text-3xl text-[var(--ink)]">{section.heading}</h2>
              <div className="mt-4 space-y-4 text-[16px] leading-[1.7] text-[var(--ink)]">
                {section.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                {section.list && (
                  <ul className="list-disc pl-6 space-y-2 text-[var(--muted)]">
                    {section.list.map((item) => (
                      <li key={item} className="text-[var(--ink)]">
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
                {section.links && (
                  <div className="pt-2 flex flex-wrap gap-4">
                    {section.links.map((lnk) => {
                      const cleanLabel = lnk.label.replace(/\s*↗$/, '');
                      return (
                        <a
                          key={lnk.href}
                          href={lnk.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-outline-dark"
                        >
                          <span>{cleanLabel}</span>
                          <span aria-hidden="true">↗</span>
                        </a>
                      );
                    })}
                  </div>
                )}
              </div>
            </article>
          ))}

          {route === '/cookies' && (
            <article className="py-8">
              <div className="overflow-x-auto rounded-2xl border border-[var(--line-dark)] bg-[var(--sand)]">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-[var(--line-dark)] bg-[var(--ink)]/5">
                      {BUSINESS.ui.legalCookieTableHeaders.map((header) => (
                        <th
                          key={header}
                          className="p-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--ink)]"
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--line-dark)]">
                    {BUSINESS.ui.legalCookieRows.map((row) => (
                      <tr key={row[0]}>
                        <td className="p-4 font-medium text-[var(--ink)]">{row[0]}</td>
                        <td className="p-4 text-[var(--ink)]">{row[1]}</td>
                        <td className="p-4 text-[var(--muted)]">{row[2]}</td>
                        <td className="p-4 text-[var(--muted)]">{row[3]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={openPreferences}
                  className="btn btn-wine"
                >
                  <span>{BUSINESS.ui.legalCookieManageBtn}</span>
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}
