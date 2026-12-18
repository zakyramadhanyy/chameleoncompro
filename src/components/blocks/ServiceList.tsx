import { TransitionLink } from '../chrome/TransitionLink';

/** Large linked service rows; a mint panel rises behind the row on hover. */
export function ServiceList({ items }: { items: { title: string; text: string; scope: string[]; href: string }[] }) {
  return (
    <ul className="services">
      {items.map(item => (
        <li key={item.href} className="fade-up">
          <TransitionLink href={item.href}>
            <h3>{item.title}</h3>
            <div>
              <p>{item.text}</p>
              <p className="scope">{item.scope.map(s => <span key={s}>{s}</span>)}</p>
            </div>
            <span className="services-arrow" aria-hidden="true">→</span>
          </TransitionLink>
        </li>
      ))}
    </ul>
  );
}
