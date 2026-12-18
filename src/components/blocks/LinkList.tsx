import { TransitionLink } from '../chrome/TransitionLink';

/** Numbered list whose rows link to detail pages */
export function LinkList({ items }: { items: { href: string; title: string; label: string; text: string }[] }) {
  return (
    <ul className="svc articles roles">
      {items.map((item, i) => (
        <li key={item.href} className="fade-up">
          <TransitionLink href={item.href}>
            <span className="n">{String(i + 1).padStart(2, '0')}</span><span className="t">{item.title}</span><span className="d"><b>{item.label}</b>{item.text}</span>
          </TransitionLink>
        </li>
      ))}
    </ul>
  );
}
