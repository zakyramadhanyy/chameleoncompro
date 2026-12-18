export type OfferArtName = 'loyalty' | 'ai' | 'web' | 'game';

const text = { fontFamily: 'var(--font-sans), sans-serif' };

/** Illustrations for the home page offers and for products without a screenshot. Elements with .pop appear one after another (see globals.css). */
export function OfferArt({ name }: { name: OfferArtName }) {
  if (name === 'loyalty') return (
    <svg viewBox="0 0 260 180" style={text}>
      <rect width="260" height="180" fill="#dcedcd" />
      <g transform="rotate(-6 130 90)">
        <rect x="36" y="32" width="188" height="116" rx="12" fill="#013b13" />
        <text x="52" y="58" fill="#fff" fontSize="13" fontWeight="600">Your Brand</text>
        <text x="208" y="58" fill="#dcedcd" fontSize="10" textAnchor="end">Member</text>
        {Array.from({ length: 10 }, (_, i) => {
          const x = 62 + (i % 5) * 34, y = 88 + Math.floor(i / 5) * 32;
          return (
            <g key={i}>
              <circle cx={x} cy={y} r="11" fill="none" stroke="#dcedcd" strokeOpacity=".5" />
              {i < 7 && <circle className="pop" style={{ transitionDelay: `${0.12 + i * 0.05}s` }} cx={x} cy={y} r="11" fill={i === 6 ? '#e6237f' : '#7fd0d4'} />}
            </g>
          );
        })}
      </g>
    </svg>
  );
  if (name === 'ai') return (
    <svg viewBox="0 0 260 180" style={text}>
      <rect width="260" height="180" fill="#cdd1fd" />
      <g className="pop" style={{ transitionDelay: '.1s' }}>
        <rect x="92" y="26" width="146" height="36" rx="18" fill="#fff" />
        <text x="165" y="48" fill="#111" fontSize="12" textAnchor="middle">Is my order ready?</text>
      </g>
      <g className="pop" style={{ transitionDelay: '.3s' }}>
        <rect x="22" y="74" width="178" height="54" rx="18" fill="#2a1640" />
        <text x="40" y="97" fill="#fff" fontSize="12">Yes, it is ready for pickup.</text>
        <text x="40" y="114" fill="#cdd1fd" fontSize="12">Want directions?</text>
      </g>
      <g className="pop" style={{ transitionDelay: '.5s' }}>
        <rect x="172" y="138" width="66" height="28" rx="14" fill="#fff" />
        <text x="205" y="156" fill="#111" fontSize="12" textAnchor="middle">Yes!</text>
      </g>
    </svg>
  );
  if (name === 'game') return (
    <svg viewBox="0 0 260 180" style={text} aria-hidden="true">
      <rect width="260" height="180" fill="#10131f" />
      {[[22, 46, 22, '#4a69b0'], [48, 30, 26, '#8b1b5a'], [78, 56, 18, '#2a5a55'], [162, 52, 20, '#2a5a55'], [186, 26, 26, '#4a69b0'], [216, 42, 22, '#a87a22']].map(([x, y, w, fill]) => (
        <rect key={x} x={x} y={y} width={w} height={96 - Number(y)} fill={String(fill)} />
      ))}
      <g stroke="#7fd0d4" strokeOpacity=".45">
        {[96, 103, 114, 130, 152].map(y => <path key={y} d={`M0 ${y}H260`} />)}
        {[-260, -150, -70, 0, 70, 150, 260].map(x => <path key={x} d={`M${130 + x * 0.3} 96L${130 + x} 180`} />)}
      </g>
      <g className="pop" style={{ transitionDelay: '.1s' }}>
        <rect x="102" y="66" width="56" height="30" rx="3" fill="#10131f" stroke="#e6237f" strokeWidth="2" />
        <path d="M120 96V80h20v16" fill="none" stroke="#e6237f" strokeWidth="2" />
      </g>
      <g className="pop" style={{ transitionDelay: '.25s' }}>
        <path d="M130 108l10 20-10-5-10 5z" fill="#dcedcd" />
        <ellipse cx="130" cy="136" rx="16" ry="4" fill="none" stroke="#dcedcd" strokeOpacity=".6" />
      </g>
      <g className="pop" style={{ transitionDelay: '.35s' }}>
        <rect x="14" y="134" width="40" height="32" rx="5" fill="#000" stroke="#fff" strokeOpacity=".3" />
        <circle cx="28" cy="146" r="2.5" fill="#e6a923" /><path d="M39 150l3 7-3-2-3 2z" fill="#fff" />
      </g>
      <g className="pop" style={{ transitionDelay: '.45s' }} fontSize="8" textAnchor="middle" fill="#fff">
        {([['W', 217, 135], ['A', 201, 151], ['S', 217, 151], ['D', 233, 151]] as const).map(([k, x, y]) => (
          <g key={k}><rect x={x - 7} y={y} width="14" height="14" rx="3" fill="#000" stroke="#fff" strokeOpacity=".4" /><text x={x} y={y + 10}>{k}</text></g>
        ))}
      </g>
    </svg>
  );
  return (
    <svg viewBox="0 0 260 180">
      <rect width="260" height="180" fill="#7fd0d4" />
      <rect x="24" y="26" width="180" height="126" rx="8" fill="#fff" />
      <path d="M24 44h180" stroke="#111" strokeOpacity=".15" />
      {[34, 43, 52].map(x => <circle key={x} cx={x} cy="35" r="2.5" fill="#111" fillOpacity=".3" />)}
      <rect className="pop" style={{ transitionDelay: '.1s' }} x="36" y="56" width="92" height="50" rx="4" fill="#4a69b0" />
      <rect className="pop" style={{ transitionDelay: '.18s' }} x="136" y="56" width="56" height="8" rx="4" fill="#111" />
      <rect className="pop" style={{ transitionDelay: '.24s' }} x="136" y="70" width="40" height="6" rx="3" fill="#111" fillOpacity=".3" />
      <rect className="pop" style={{ transitionDelay: '.3s' }} x="36" y="114" width="44" height="26" rx="4" fill="#dcedcd" />
      <rect className="pop" style={{ transitionDelay: '.36s' }} x="88" y="114" width="44" height="26" rx="4" fill="#cdd1fd" />
      <g className="pop" style={{ transitionDelay: '.45s' }}>
        <rect x="172" y="66" width="62" height="102" rx="10" fill="#111" />
        <rect x="177" y="72" width="52" height="90" rx="6" fill="#fff" />
        <rect x="183" y="80" width="40" height="32" rx="4" fill="#e6237f" />
        <rect x="183" y="119" width="30" height="5" rx="2.5" fill="#111" />
        <rect x="183" y="129" width="22" height="5" rx="2.5" fill="#111" fillOpacity=".3" />
        <rect x="183" y="143" width="40" height="11" rx="5.5" fill="#013b13" />
      </g>
    </svg>
  );
}
