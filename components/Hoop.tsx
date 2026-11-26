/* Foto num bastidor de bordado: aro externo, aro interno com parafuso
   e uma costura que é "bordada" em volta da foto ao carregar a página. */
export default function Hoop({ alt }: { alt: string }) {
  return (
    <figure className="hoop">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/img/jader.webp" alt={alt} width={720} height={720} fetchPriority="high" />
      <svg viewBox="0 0 400 400" aria-hidden="true" focusable="false">
        <defs>
          <mask id="costura-mascara">
            <circle className="hoop-sew" cx="200" cy="200" r="156" pathLength="1" />
          </mask>
        </defs>
        <circle className="hoop-ring" cx="200" cy="200" r="181" />
        <circle className="hoop-ring-inner" cx="200" cy="200" r="168" />
        <g className="hoop-clamp">
          <rect x="183" y="2" width="34" height="26" rx="5" />
          <circle cx="200" cy="15" r="5" />
        </g>
        <circle className="hoop-stitch" cx="200" cy="200" r="156" mask="url(#costura-mascara)" />
      </svg>
    </figure>
  );
}
