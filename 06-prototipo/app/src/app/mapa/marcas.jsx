// As marcas da operação (A08, mapa.md), com os tokens --map-*: o veículo com o halo, a parada nos estados, a UO,
// as cercas, a área proibida, o previsto, o realizado, o ocioso e a rota da navegação. Desenhadas em coordenada de tela.

const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const d = (pts) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' L');

// as linhas: em coordenada de base, com a largura dividida pela escala (ficam dentro do <g> da vista)
export function Linha({ vista, pts, tipo, base = true }) {
  if (!pts || pts.length < 2) return null;
  const k = base ? vista.s : 1;
  const dd = d(base ? pts : pts.map((p) => vista.xy(...p)));
  const m = vista.m;
  if (tipo === 'rota' || tipo === 'feito') {
    const w = clamp(m(16), 7, 10);
    return (
      <>
        <path d={dd} stroke="var(--map-route-case)" strokeWidth={(w + 5) / k} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d={dd} stroke={tipo === 'rota' ? 'var(--map-route)' : 'var(--map-done)'} strokeWidth={w / k} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </>
    );
  }
  if (tipo === 'realizado') {
    const w = clamp(m(9), 3.5, 5.5);
    return (
      <>
        <path d={dd} stroke="var(--map-line-case)" strokeWidth={(w + 3) / k} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d={dd} stroke="var(--map-realizado)" strokeWidth={w / k} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </>
    );
  }
  if (tipo === 'previsto') {
    const w = clamp(m(8), 3, 4);
    return (
      <>
        <path d={dd} stroke="var(--map-line-case)" strokeWidth={(w + 3) / k} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity="0.85" />
        <path d={dd} stroke="var(--map-previsto)" strokeWidth={w / k} fill="none" strokeLinecap="butt" strokeLinejoin="round" strokeDasharray={`${(w * 2.4) / k} ${(w * 1.6) / k}`} />
      </>
    );
  }
  if (tipo === 'ocioso') {
    const w = clamp(m(8), 3.2, 4.5);
    return <path d={dd} stroke="var(--map-realizado)" strokeWidth={w / k} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${0.1 / k} ${(w * 2.1) / k}`} />;
  }
  if (tipo === 'longe') {
    return <path d={dd} stroke="var(--warning)" strokeWidth={3 / k} fill="none" strokeLinecap="round" strokeDasharray={`${0.1 / k} ${7 / k}`} />;
  }
  return null;
}

export function Cerca({ vista, xy, raioM }) {
  const [x, y] = vista.xy(...xy);
  return <circle cx={x.toFixed(1)} cy={y.toFixed(1)} r={vista.m(raioM).toFixed(1)} fill="var(--map-fence-fill)" stroke="var(--map-fence)" strokeWidth="1.75" strokeDasharray="6 4" />;
}

export function Area({ vista, pts }) {
  return <path d={d(pts.map((p) => vista.xy(...p))) + ' Z'} fill="var(--map-area-proibida-fill)" stroke="var(--map-area-proibida)" strokeWidth="2.25" strokeLinejoin="round" />;
}

// o veículo: o círculo primary com a seta no rumo e o halo da precisão; sem GPS, cinza na última posição
export function Veiculo({ vista, xy, rumo = 0, tamanho = 44, halo = true, semGps }) {
  const [x, y] = vista.xy(...xy);
  const ang = rumo - vista.rot;
  const r = tamanho / 2;
  return (
    <>
      {halo && <circle cx={x.toFixed(1)} cy={y.toFixed(1)} r={(r + 10).toFixed(1)} fill={semGps ? 'var(--map-puck-lost-halo)' : 'var(--map-puck-halo)'} />}
      <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`} className="veiculo">
        <circle r={r.toFixed(1)} fill={semGps ? 'var(--subtle-foreground)' : 'var(--map-puck)'} stroke="var(--map-puck-ring)" strokeWidth="3" style={{ filter: 'var(--x-sombra-veiculo)' }} />
        <g transform={`rotate(${ang.toFixed(1)}) scale(${(tamanho / 42).toFixed(3)})`}>
          <path d="M0 -11.5 L8.5 9 L0 3.2 L-8.5 9 Z" fill="var(--map-puck-arrow)" stroke="var(--map-puck-arrow)" strokeWidth="1.4" strokeLinejoin="round" />
        </g>
      </g>
    </>
  );
}

const ESTILO_DA_PARADA = {
  pendente: ['var(--map-stop-bg)', 'var(--map-stop-brd)', 'var(--map-stop-fg)', null],
  proxima: ['var(--map-stop-next-bg)', 'var(--map-stop-next-brd)', 'var(--map-stop-next-fg)', 'var(--map-stop-next-halo)'],
  entregue: ['var(--success)', 'var(--map-stop-case)', 'var(--on-signal)', null],
  nao_entregue: ['var(--destructive)', 'var(--map-stop-case)', 'var(--on-signal)', null],
  fora_da_janela: ['var(--map-stop-bg)', 'var(--destructive)', 'var(--destructive)', null],
  // a parada em que o veículo está é um sinal, como a entregue e a não entregue: o número no --on-signal (C-200)
  atual: ['var(--primary)', 'var(--map-stop-case)', 'var(--on-signal)', 'var(--map-stop-next-halo)'],
};
export function Parada({ vista, xy, n, estado = 'pendente', tamanho = 28, onClick, rotulo }) {
  const [x, y] = vista.xy(...xy);
  const [f, s, t, anel] = ESTILO_DA_PARADA[estado];
  const r = tamanho / 2;
  const sw = estado === 'proxima' || estado === 'fora_da_janela' || estado === 'pendente' ? 2.5 : 2;
  const fs = tamanho >= 30 ? 14 : tamanho >= 26 ? 13 : 12;
  return (
    <g onClick={onClick} role={onClick ? 'button' : undefined} aria-label={rotulo} tabIndex={onClick ? 0 : undefined} style={onClick ? { cursor: 'pointer' } : undefined}
      onKeyDown={onClick ? (e) => { if (e.key === 'Enter' || e.key === ' ') onClick(); } : undefined}>
      {anel && <circle cx={x.toFixed(1)} cy={y.toFixed(1)} r={(r + 7).toFixed(1)} fill={anel} />}
      <circle cx={x.toFixed(1)} cy={y.toFixed(1)} r={r.toFixed(1)} fill={f} stroke={s} strokeWidth={sw} style={{ filter: 'var(--x-sombra-parada)' }} />
      <text x={x.toFixed(1)} y={(y + 0.5).toFixed(1)} textAnchor="middle" dominantBaseline="central" fontFamily="Inter, system-ui, sans-serif" fontSize={fs} fontWeight="700" fill={t} style={{ fontVariantNumeric: 'tabular-nums' }}>
        {n}
      </text>
      {onClick && <circle cx={x.toFixed(1)} cy={y.toFixed(1)} r="24" fill="transparent" />}
    </g>
  );
}

export function Uo({ vista, xy, tamanho = 34 }) {
  const [x, y] = vista.xy(...xy);
  const s = tamanho;
  const sc = (s - 14) / 24;
  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`}>
      <rect x={-s / 2} y={-s / 2} width={s} height={s} rx="10" fill="var(--map-uo-bg)" stroke="var(--map-stop-case)" strokeWidth="2" style={{ filter: 'var(--x-sombra-uo)' }} />
      <g transform={`translate(${(-12 * sc).toFixed(2)} ${(-12 * sc).toFixed(2)}) scale(${sc.toFixed(3)})`} fill="none" stroke="var(--map-uo-fg)" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 8.35V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8.35A2 2 0 0 1 3.26 6.5l8-3.2a2 2 0 0 1 1.48 0l8 3.2A2 2 0 0 1 22 8.35Z" />
        <path d="M6 18h12" />
        <path d="M6 14h12" />
        <rect width="12" height="12" x="6" y="10" />
      </g>
    </g>
  );
}
