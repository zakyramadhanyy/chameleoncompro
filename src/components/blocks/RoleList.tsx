import type { Role } from '@/content/types';
import { TransitionLink } from '../chrome/TransitionLink';

export function RoleList({ roles }: { roles: Role[] }) {
  return (
    <ul className="svc articles roles">
      {roles.map(r => (
        <li key={r.slug} className="fade-up">
          <TransitionLink href={`/careers/${r.slug}`}>
            <span className="n">{r.team}</span><span className="t">{r.title}</span><span className="d">{r.location} · {r.type}</span>
          </TransitionLink>
        </li>
      ))}
    </ul>
  );
}
