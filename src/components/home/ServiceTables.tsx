import { useId } from 'react';

// Orthographic dining-room vignette. The two front tables change assignment,
// then settle into the same finish as the rest of the room at review.
export function ServiceTables({ step }: { step: number }) {
  const id = useId();
  const finish = step === 0 ? '#ff795f' : step === 1 ? '#f9be61' : '#78bf9c';
  return (
    <svg className="service-tables" viewBox="0 0 200 152" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={id + 'wood'} x2="0.8" y2="1">
          <stop stopColor="#92775c" /><stop offset=".5" stopColor="#594635" /><stop offset="1" stopColor="#33261e" />
        </linearGradient>
        <linearGradient id={id + 'silk'} x2="0.7" y2="1">
          <stop stopColor="white" stopOpacity=".55" /><stop offset=".65" stopColor="white" stopOpacity="0" />
          <stop offset="1" stopColor="#21150a" stopOpacity=".18" />
        </linearGradient>
        <g id={id + 'chair'}>
          <path d="M-9 3v10m14-11v10" stroke="#453322" strokeWidth="3" />
          <path d="M-10 2Q-2-7 9 0v4Q2 11-10 6Z" fill="#ba8d60" />
          <path d="M-10 4v-9q6-5 16-2v5Q-4-5-6 5Z" fill="#80603e" stroke="#d8b080" />
        </g>
        <g id={id + 'plate'}>
          <ellipse rx="6.5" ry="3.6" fill="#b9a685" cy="1.4" />
          <ellipse rx="6.5" ry="3.6" fill="#fffcf1" />
          <ellipse rx="4.2" ry="2.1" fill="#e8e0ce" />
        </g>
      </defs>
      <path d="M2 83 100 33 198 83v9L100 144 2 92Z" fill="#3c3024" />
      <path d="m2 83 98-50 98 50-98 52Z" fill={'url(#' + id + 'wood)'} stroke="#b29371" />
      <path d="m100 135 98-52v9l-98 52Z" fill="#251f1c" />
      {[[100,59],[53,83],[147,83],[100,108]].map(([x,y], i) => (
        <g key={x + '-' + y} transform={'translate(' + x + ' ' + y + ')'}>
          <ellipse rx="31" ry="14" fill="#1b0f0a" opacity=".46" />
          <g className="setting" style={{ color: i >= 2 ? finish : '#dfcfb0' }}>
            <use href={'#' + id + 'chair'} x="-22" y="-10" />
            <use href={'#' + id + 'chair'} x="22" y="-10" />
            <path d="M-12 -2v-15h24v15q-12 7-24 0Z" fill="#4b3523" />
            <path d="M-22 -18v5a22 12 0 0 0 44 0v-5Z" fill="currentColor" />
            <path d="M-22 -18v5a22 12 0 0 0 44 0v-5Z" fill="#29160b" opacity=".35" />
            <ellipse cy="-18" rx="22" ry="12" fill="currentColor" />
            <ellipse cy="-18" rx="22" ry="12" fill={'url(#' + id + 'silk)'} />
            <use href={'#' + id + 'plate'} x="-11" y="-17" />
            <use href={'#' + id + 'plate'} x="11" y="-19" />
            <path d="M0 -19v-8" stroke="#fff8e7" strokeWidth="3" strokeLinecap="round" />
            <circle cy="-30" r="2" fill="#ffbb52" stroke="#fff2a2" />
          </g>
        </g>
      ))}
    </svg>
  );
}
