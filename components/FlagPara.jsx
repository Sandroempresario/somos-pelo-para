export default function FlagPara({ size = 20, className = "" }) {
  // Bandeira do Pará dentro de um círculo
  const s = size;
  const r = s / 2;
  return (
    <svg
      width={s}
      height={s}
      viewBox={`0 0 ${s} ${s}`}
      className={className}
      role="img"
      aria-label="Bandeira do Pará"
    >
      <title>Bandeira do Pará</title>
      <defs>
        <clipPath id="paraCircle">
          <circle cx={r} cy={r} r={r} />
        </clipPath>
      </defs>
      <g clipPath="url(#paraCircle)">
        {/* fundo vermelho */}
        <rect x="0" y="0" width={s} height={s} fill="#D40000" />
        {/* faixa diagonal branca (TL -> BR) */}
        <g transform={`rotate(45 ${r} ${r})`}>
          <rect
            x={-s}
            y={r - s * 0.12}
            width={s * 2}
            height={s * 0.24}
            fill="#FFFFFF"
          />
        </g>
        {/* estrela azul no centro */}
        <polygon
          fill="#0047AB"
          points={`
            ${r},${r - s * 0.20}
            ${r + s * 0.052},${r - s * 0.07}
            ${r + s * 0.23},${r - s * 0.065}
            ${r + s * 0.09},${r + s * 0.03}
            ${r + s * 0.14},${r + s * 0.20}
            ${r},${r + s * 0.11}
            ${r - s * 0.14},${r + s * 0.20}
            ${r - s * 0.09},${r + s * 0.03}
            ${r - s * 0.23},${r - s * 0.065}
            ${r - s * 0.052},${r - s * 0.07}
          `}
        />
      </g>
      {/* borda do círculo (opcional) */}
      <circle cx={r} cy={r} r={r - 0.5} fill="none" stroke="rgba(0,0,0,.06)" />
    </svg>
  );
}
