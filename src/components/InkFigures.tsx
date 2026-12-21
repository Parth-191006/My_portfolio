// Simple hand-drawn style ink sketches, rendered as inline SVG on paper.
export default function InkFigure({ variant }: { variant: number }) {
  const stroke = "#141414";
  const common = {
    fill: "none",
    stroke,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  return (
    <svg viewBox="0 0 200 250" className="h-full w-full" role="img" aria-label={`Ink sketch, figure ${variant}`}>
      <rect width="200" height="250" fill="#ece6d8" />
      {/* paper grain */}
      <filter id={`paper-${variant}`}>
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
        <feColorMatrix type="saturate" values="0" />
        <feComponentTransfer>
          <feFuncA type="linear" slope="0.06" />
        </feComponentTransfer>
      </filter>
      <rect width="200" height="250" filter={`url(#paper-${variant})`} opacity="0.7" />

      {variant === 1 && (
        <g {...common}>
          {/* seated figure, back view */}
          <path d="M96 52 C84 54 78 66 82 78 C85 88 95 94 106 92 C120 90 128 78 125 65 C122 52 110 48 96 52Z" strokeWidth="3.2" />
          <path d="M70 112 C78 96 88 92 102 94 C116 92 128 98 138 116 C146 134 148 164 144 196 C140 222 132 234 126 238 L74 238 C66 232 58 216 55 194 C50 162 54 132 70 112Z" strokeWidth="3.4" />
          <path d="M88 118 C84 148 86 190 92 230" strokeWidth="1.8" opacity="0.75" />
          <path d="M112 120 C118 150 118 192 112 228" strokeWidth="1.8" opacity="0.75" />
          <path d="M60 196 C84 184 116 184 142 196" strokeWidth="2.4" />
          <path d="M52 214 L150 214" strokeWidth="3.6" />
          <path d="M66 230 L140 230" strokeWidth="2.4" />
          {/* hatching */}
          <path d="M132 130 L138 128 M134 142 L140 140 M134 154 L141 152 M134 166 L141 164" strokeWidth="2" />
          <path d="M68 126 C62 146 60 170 63 190" strokeWidth="1.4" opacity="0.6" />
        </g>
      )}

      {variant === 2 && (
        <g {...common}>
          {/* face profile */}
          <path d="M76 58 C90 38 122 40 132 62 C140 78 136 94 130 104 C128 110 132 118 130 124 C128 130 120 130 118 138 C117 145 120 150 114 156 C108 162 102 164 104 174 C106 186 120 196 136 202" strokeWidth="3.2" />
          <path d="M104 72 C112 68 122 70 126 76" strokeWidth="2.6" />
          <path d="M106 84 C113 80 121 82 124 88 C121 92 113 92 107 90" strokeWidth="2.4" />
          <path d="M86 86 C82 96 80 104 82 112" strokeWidth="1.8" opacity="0.7" />
          <path d="M78 62 C60 74 52 94 56 116 C60 138 76 152 96 158" strokeWidth="2.2" />
          {/* hair wash + scribbles */}
          <path d="M86 54 C98 44 118 44 128 56 M74 64 C70 72 66 82 66 92" strokeWidth="4.6" opacity="0.85" />
          <path d="M80 124 C86 140 96 148 108 150 M74 140 C84 156 98 162 112 164" strokeWidth="1.4" opacity="0.45" />
          <path d="M76 170 C90 180 106 186 124 188" strokeWidth="4" opacity="0.25" />
        </g>
      )}

      {variant === 3 && (
        <g {...common}>
          {/* standing figure, loose lines */}
          <path d="M101 36 C92 36 86 44 88 54 C90 63 99 68 108 65 C116 62 120 53 117 45 C114 38 108 36 101 36Z" strokeWidth="3" />
          <path d="M84 78 C76 82 70 92 68 104 C66 112 68 118 74 120 C78 120 82 114 84 108" strokeWidth="2.8" />
          <path d="M116 78 C126 84 134 96 136 110 C137 118 134 124 128 124 C122 122 118 114 116 108" strokeWidth="2.8" />
          <path d="M88 78 C98 72 108 72 116 78 C120 98 118 120 114 138 C122 166 126 200 128 238 L112 238 C110 206 106 180 100 160 C94 180 90 206 88 238 L72 238 C74 200 78 166 86 138 C82 118 82 98 88 78Z" strokeWidth="3.2" />
          <path d="M100 96 C98 116 98 140 100 158" strokeWidth="1.6" opacity="0.65" />
          <path d="M108 84 C110 100 110 118 108 132" strokeWidth="1.4" opacity="0.5" />
          <path d="M80 146 C76 168 74 194 74 216" strokeWidth="3.8" opacity="0.2" />
        </g>
      )}

      {variant === 4 && (
        <g {...common}>
          {/* two hands / loop study */}
          <path d="M56 132 C34 108 46 76 78 72 C106 68 124 88 118 112 C114 132 94 142 72 140 C52 138 36 152 44 174 C54 200 92 208 122 196 C148 186 158 158 146 136" strokeWidth="3.2" />
          <path d="M84 84 C96 78 110 84 112 98 C114 112 102 122 88 120 C76 118 70 106 74 96" strokeWidth="2.4" />
          <path d="M62 152 C76 148 92 152 100 164 C106 174 102 188 90 192" strokeWidth="2.2" />
          <path d="M124 104 C136 112 142 128 136 142 M130 94 C144 106 150 124 146 142" strokeWidth="1.6" opacity="0.6" />
          <path d="M60 116 C62 108 68 100 76 96" strokeWidth="1.4" opacity="0.6" />
        </g>
      )}

      {variant === 5 && (
        <g {...common}>
          {/* curled figure */}
          <path d="M70 200 C52 178 56 144 76 126 C96 108 126 112 142 130 C162 152 160 186 142 204" strokeWidth="3.4" />
          <path d="M88 140 C80 124 86 104 102 98 C118 92 134 102 138 118 C142 136 130 152 112 154 C100 154 92 150 88 140Z" strokeWidth="3" />
          <path d="M96 118 C102 112 112 112 118 118 M100 132 C106 136 114 136 120 130" strokeWidth="2" />
          <path d="M74 186 C92 170 120 168 140 184" strokeWidth="2.6" />
          <path d="M78 206 C98 216 122 214 140 202" strokeWidth="3" />
          <path d="M128 142 C140 164 138 196 122 218" strokeWidth="1.6" opacity="0.6" />
          <path d="M70 152 C64 166 64 180 70 192" strokeWidth="1.4" opacity="0.5" />
        </g>
      )}
    </svg>
  );
}
