/*
 * Ilustrações da Glicoteca — flat, paleta do DESIGN.md (Oura).
 * A mascote é a Gli, uma gota de glicose. Tudo aria-hidden: decorativo.
 */

interface IlloProps {
  size?: number
  className?: string
}

const C = {
  gold: '#ddaa61',
  goldDeep: '#af751b',
  goldPale: '#ddbe78',
  blue: '#2a72de',
  blueDeep: '#1d55a8',
  clay: '#6b443d',
  espresso: '#39221e',
  forest: '#224228',
  olive: '#5c6f5d',
  sage: '#849671',
  sagePale: '#ced4b8',
  cream: '#f7f1e8',
  white: '#ffffff',
  ink: '#1c1b1a',
  red: '#e33a22',
}

function Frame({ bg, size = 96, className, children }: IlloProps & { bg: string; children: React.ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      aria-hidden
      className={className}
      role="presentation"
    >
      <circle cx="60" cy="60" r="58" fill={bg} />
      {children}
    </svg>
  )
}

/** Corpo da gota Gli, reutilizado em várias cenas. */
function Drop({
  x = 60,
  y = 62,
  scale = 1,
  body = C.gold,
  outline = C.goldDeep,
  happy = true,
}: {
  x?: number
  y?: number
  scale?: number
  body?: string
  outline?: string
  happy?: boolean
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path
        d="M0 -34 C 14 -14 26 0 26 12 A 26 26 0 1 1 -26 12 C -26 0 -14 -14 0 -34 Z"
        fill={body}
        stroke={outline}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* brilho */}
      <circle cx="-11" cy="2" r="4" fill={C.white} opacity="0.55" />
      {/* olhos */}
      <circle cx="-8" cy="10" r="3.2" fill={C.ink} />
      <circle cx="8" cy="10" r="3.2" fill={C.ink} />
      {/* boca */}
      {happy ? (
        <path d="M-7 18 Q 0 25 7 18" fill="none" stroke={C.ink} strokeWidth="2.8" strokeLinecap="round" />
      ) : (
        <path d="M-6 21 Q 0 16 6 21" fill="none" stroke={C.ink} strokeWidth="2.8" strokeLinecap="round" />
      )}
      {/* bochechas */}
      <circle cx="-14" cy="16" r="3" fill={C.red} opacity="0.25" />
      <circle cx="14" cy="16" r="3" fill={C.red} opacity="0.25" />
    </g>
  )
}

/** Gli acenando — herói da Home. */
export function IlloHero({ size = 120, className }: IlloProps) {
  return (
    <Frame bg={C.sagePale} size={size} className={className}>
      <Drop scale={1.15} y={64} />
      {/* bracinho acenando */}
      <path d="M86 56 Q 96 46 92 36" fill="none" stroke={C.goldDeep} strokeWidth="4" strokeLinecap="round" />
      <circle cx="92" cy="34" r="5" fill={C.gold} stroke={C.goldDeep} strokeWidth="2.5" />
      {/* brilhos */}
      <path d="M24 30 l3 6 6 3 -6 3 -3 6 -3 -6 -6 -3 6 -3 Z" fill={C.white} opacity="0.9" />
      <circle cx="96" cy="78" r="3" fill={C.white} opacity="0.8" />
    </Frame>
  )
}

/** M1 · Entendendo — gota sob a lupa. */
export function IlloEntender({ size, className }: IlloProps) {
  return (
    <Frame bg={C.goldPale} size={size} className={className}>
      <Drop x={52} y={58} scale={0.8} />
      <g stroke={C.espresso} strokeWidth="5" fill="none" strokeLinecap="round">
        <circle cx="56" cy="56" r="30" stroke={C.espresso} fill="none" />
        <path d="M78 78 L 96 96" />
      </g>
      <circle cx="56" cy="56" r="30" fill={C.white} opacity="0.12" />
    </Frame>
  )
}

/** M2 · Insulina — a chave que abre a célula. */
export function IlloChave({ size, className }: IlloProps) {
  return (
    <Frame bg={C.sagePale} size={size} className={className}>
      {/* célula com fechadura */}
      <circle cx="78" cy="48" r="24" fill={C.white} stroke={C.olive} strokeWidth="3" />
      <circle cx="78" cy="44" r="6" fill={C.olive} />
      <rect x="75" y="46" width="6" height="12" rx="3" fill={C.olive} />
      {/* chave azul (insulina) */}
      <g transform="rotate(35 40 80)">
        <circle cx="30" cy="80" r="11" fill="none" stroke={C.blue} strokeWidth="6" />
        <path d="M40 80 H 72 M62 80 v8 M70 80 v10" stroke={C.blue} strokeWidth="6" strokeLinecap="round" />
      </g>
      {/* faíscas de energia entrando */}
      <path d="M96 70 l2 4 4 2 -4 2 -2 4 -2 -4 -4 -2 4 -2 Z" fill={C.gold} />
    </Frame>
  )
}

/** M3 · Comida — prato amigável. */
export function IlloPrato({ size, className }: IlloProps) {
  return (
    <Frame bg={C.goldPale} size={size} className={className}>
      <ellipse cx="60" cy="68" rx="40" ry="26" fill={C.white} stroke={C.clay} strokeWidth="3" />
      <ellipse cx="60" cy="66" rx="30" ry="18" fill={C.cream} />
      {/* arroz */}
      <ellipse cx="48" cy="62" rx="12" ry="8" fill={C.white} stroke={C.goldDeep} strokeWidth="2" />
      {/* feijão */}
      <ellipse cx="70" cy="60" rx="10" ry="7" fill={C.clay} />
      {/* brócolis */}
      <circle cx="62" cy="74" r="5" fill={C.olive} />
      <circle cx="68" cy="72" r="4" fill={C.sage} />
      {/* garfo */}
      <path d="M22 34 v14 M27 34 v14 M32 34 v14 M27 48 v22" stroke={C.espresso} strokeWidth="3" strokeLinecap="round" />
    </Frame>
  )
}

/** M4 · Monitoramento — celular com a curva feliz. */
export function IlloSensor({ size, className }: IlloProps) {
  return (
    <Frame bg={C.sagePale} size={size} className={className}>
      <rect x="34" y="24" width="52" height="76" rx="10" fill={C.white} stroke={C.olive} strokeWidth="3" />
      <rect x="42" y="44" width="36" height="30" rx="4" fill={C.sagePale} opacity="0.6" />
      <path d="M44 66 C 52 66 54 52 62 52 S 72 60 78 58" fill="none" stroke={C.blue} strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="78" cy="58" r="3.5" fill={C.blue} />
      <path d="M60 32 h0" stroke={C.olive} strokeWidth="4" strokeLinecap="round" />
      {/* sensor redondo ao lado */}
      <circle cx="24" cy="84" r="12" fill={C.white} stroke={C.olive} strokeWidth="3" />
      <circle cx="24" cy="84" r="4" fill={C.olive} />
      <path d="M90 80 q 6 4 0 10 M96 74 q 10 8 0 20" stroke={C.gold} strokeWidth="3" fill="none" strokeLinecap="round" />
    </Frame>
  )
}

/** M5 · Hipoglicemia — Gli descendo de paraquedas, com calma. */
export function IlloHipo({ size, className }: IlloProps) {
  return (
    <Frame bg={C.goldPale} size={size} className={className}>
      <path d="M28 44 A 32 32 0 0 1 92 44 Z" fill={C.red} opacity="0.85" />
      <path d="M28 44 A 32 32 0 0 1 92 44" fill="none" stroke={C.clay} strokeWidth="3" />
      <path d="M44 45 A 16 16 0 0 1 76 45" fill={C.white} opacity="0.3" />
      <path d="M30 45 L 48 74 M92 45 L 72 74 M60 45 L 60 70" stroke={C.clay} strokeWidth="2.5" />
      <Drop x={60} y={88} scale={0.62} />
    </Frame>
  )
}

/** M6 · Hiperglicemia — Gli subindo de balão, de olho no alerta. */
export function IlloHiper({ size, className }: IlloProps) {
  return (
    <Frame bg={C.sagePale} size={size} className={className}>
      <circle cx="60" cy="42" r="26" fill={C.gold} stroke={C.goldDeep} strokeWidth="3" />
      <path d="M48 24 Q 60 18 72 24" stroke={C.white} strokeWidth="3" fill="none" opacity="0.6" />
      <path d="M44 60 L 52 76 M76 60 L 68 76" stroke={C.goldDeep} strokeWidth="2.5" />
      <rect x="50" y="76" width="20" height="14" rx="4" fill={C.clay} />
      {/* alerta */}
      <g transform="translate(92 28)">
        <circle r="11" fill={C.red} />
        <path d="M0 -5 v6" stroke={C.white} strokeWidth="3" strokeLinecap="round" />
        <circle cy="4.5" r="1.8" fill={C.white} />
      </g>
    </Frame>
  )
}

/** M7 · Vida real — tênis em movimento. */
export function IlloVida({ size, className }: IlloProps) {
  return (
    <Frame bg={C.goldPale} size={size} className={className}>
      <path
        d="M28 70 C 30 58 40 54 48 56 C 56 58 58 64 68 66 L 92 70 C 98 71 98 82 90 82 L 32 82 C 27 82 27 74 28 70 Z"
        fill={C.blue}
        stroke={C.blueDeep}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M30 76 H 92" stroke={C.white} strokeWidth="3" />
      <path d="M52 60 l6 6 M60 58 l6 6" stroke={C.white} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M20 46 h12 M16 54 h10 M24 38 h10" stroke={C.olive} strokeWidth="3" strokeLinecap="round" />
    </Frame>
  )
}

/** M8 · Direitos — escudo com coração. */
export function IlloDireitos({ size, className }: IlloProps) {
  return (
    <Frame bg={C.sagePale} size={size} className={className}>
      <path
        d="M60 22 L 90 32 V 58 C 90 78 76 90 60 98 C 44 90 30 78 30 58 V 32 Z"
        fill={C.forest}
        stroke={C.olive}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M60 72 C 50 64 44 58 44 51 a 8.5 8.5 0 0 1 16 -3 a 8.5 8.5 0 0 1 16 3 c 0 7 -6 13 -16 21 Z"
        fill={C.white}
      />
    </Frame>
  )
}

/** Quiz — balão de pergunta. */
export function IlloQuiz({ size, className }: IlloProps) {
  return (
    <Frame bg={C.goldPale} size={size} className={className}>
      <path
        d="M30 34 h60 a8 8 0 0 1 8 8 v28 a8 8 0 0 1 -8 8 H 58 l-14 14 v-14 h-14 a8 8 0 0 1 -8 -8 V 42 a8 8 0 0 1 8 -8 Z"
        fill={C.white}
        stroke={C.clay}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M52 50 a 8 8 0 1 1 12 7 c -2.5 1.5 -4 3 -4 6"
        fill="none"
        stroke={C.blue}
        strokeWidth="5"
        strokeLinecap="round"
      />
      <circle cx="60" cy="70" r="3" fill={C.blue} />
    </Frame>
  )
}

/** Simulador — curvinha feliz. */
export function IlloSim({ size, className }: IlloProps) {
  return (
    <Frame bg={C.sagePale} size={size} className={className}>
      <rect x="26" y="30" width="68" height="56" rx="10" fill={C.white} stroke={C.olive} strokeWidth="3" />
      <rect x="32" y="52" width="56" height="18" rx="4" fill={C.sagePale} opacity="0.7" />
      <path
        d="M32 66 C 42 66 44 44 54 44 S 66 60 74 58 S 84 48 88 50"
        fill="none"
        stroke={C.blue}
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <circle cx="88" cy="50" r="3.5" fill={C.blue} />
      <circle cx="48" cy="98" r="6" fill={C.gold} stroke={C.goldDeep} strokeWidth="2.5" />
      <circle cx="66" cy="98" r="6" fill={C.white} stroke={C.olive} strokeWidth="2.5" />
    </Frame>
  )
}

/** SOS — maleta de primeiros socorros. */
export function IlloSos({ size, className }: IlloProps) {
  return (
    <Frame bg="#f6d7cf" size={size} className={className}>
      <rect x="26" y="42" width="68" height="48" rx="10" fill={C.red} stroke={C.clay} strokeWidth="3" />
      <path d="M46 42 v-6 a6 6 0 0 1 6 -6 h16 a6 6 0 0 1 6 6 v6" fill="none" stroke={C.clay} strokeWidth="3" />
      <rect x="52" y="56" width="16" height="20" rx="2" fill={C.white} />
      <rect x="50" y="62" width="20" height="8" rx="2" fill={C.white} />
    </Frame>
  )
}

/** Glossário — livrinho aberto. */
export function IlloGlossario({ size, className }: IlloProps) {
  return (
    <Frame bg={C.goldPale} size={size} className={className}>
      <path
        d="M60 36 C 50 30 38 30 28 34 V 84 C 38 80 50 80 60 86 C 70 80 82 80 92 84 V 34 C 82 30 70 30 60 36 Z"
        fill={C.white}
        stroke={C.clay}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M60 36 V 86" stroke={C.clay} strokeWidth="2.5" />
      <path d="M36 44 h14 M36 52 h14 M36 60 h10 M70 44 h14 M70 52 h12" stroke={C.sage} strokeWidth="3" strokeLinecap="round" />
    </Frame>
  )
}

/** Caderneta "Meus números" — caderninho com lápis. */
export function IlloCaderneta({ size, className }: IlloProps) {
  return (
    <Frame bg={C.sagePale} size={size} className={className}>
      <rect x="32" y="28" width="52" height="66" rx="8" fill={C.white} stroke={C.olive} strokeWidth="3" />
      <path d="M32 40 h52 M42 54 h24 M42 64 h30 M42 74 h20" stroke={C.sage} strokeWidth="3" strokeLinecap="round" />
      <circle cx="40" cy="34" r="2.5" fill={C.olive} />
      <circle cx="48" cy="34" r="2.5" fill={C.olive} />
      {/* lápis */}
      <g transform="rotate(40 88 70)">
        <rect x="82" y="46" width="10" height="38" rx="2" fill={C.gold} stroke={C.goldDeep} strokeWidth="2.5" />
        <path d="M82 84 L 87 96 L 92 84 Z" fill={C.espresso} />
      </g>
    </Frame>
  )
}

/** Modo treino — gota com lápis e continha. */
export function IlloTreino({ size, className }: IlloProps) {
  return (
    <Frame bg={C.goldPale} size={size} className={className}>
      <Drop x={42} y={66} scale={0.75} />
      {/* quadro com conta */}
      <rect x="64" y="34" width="36" height="30" rx="6" fill={C.white} stroke={C.clay} strokeWidth="3" />
      <text x="82" y="54" textAnchor="middle" fontSize="15" fontWeight="700" fill={C.blueDeep}>
        ÷ =
      </text>
      <path d="M70 78 l4 8 M78 78 l-4 8" stroke={C.olive} strokeWidth="3" strokeLinecap="round" />
      <path d="M88 80 l8 0 M92 76 l0 8" stroke={C.goldDeep} strokeWidth="3" strokeLinecap="round" />
    </Frame>
  )
}

/** Alimentos — cesta de feira. */
export function IlloAlimentos({ size, className }: IlloProps) {
  return (
    <Frame bg={C.sagePale} size={size} className={className}>
      {/* cesta */}
      <path d="M30 62 h60 l-8 32 h-44 Z" fill={C.gold} stroke={C.goldDeep} strokeWidth="3" strokeLinejoin="round" />
      <path d="M38 62 a22 22 0 0 1 44 0" fill="none" stroke={C.goldDeep} strokeWidth="4" strokeLinecap="round" />
      <path d="M40 70 l4 18 M55 70 l2 18 M70 70 l-2 18 M84 70 l-4 18" stroke={C.goldDeep} strokeWidth="2" opacity="0.5" />
      {/* frutas saindo */}
      <circle cx="46" cy="54" r="9" fill={C.red} opacity="0.85" />
      <circle cx="64" cy="50" r="10" fill={C.olive} />
      <path d="M64 40 q3 -5 7 -5" stroke={C.forest} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M76 58 q4 -14 12 -18" stroke={C.gold} strokeWidth="7" strokeLinecap="round" fill="none" />
    </Frame>
  )
}

/** Modo acompanhante — Gli de mãos dadas com gota azul (quem cuida). */
export function IlloAcompanhante({ size, className }: IlloProps) {
  return (
    <Frame bg="#dce4f2" size={size} className={className}>
      <Drop x={40} y={66} scale={0.72} />
      <Drop x={82} y={62} scale={0.88} body="#7fa3e0" outline={C.blueDeep} />
      {/* mãos dadas */}
      <path d="M56 76 Q 62 82 67 76" stroke={C.blueDeep} strokeWidth="4" fill="none" strokeLinecap="round" />
      {/* coração */}
      <path
        d="M60 30 c -3 -6 -12 -5 -12 2 c 0 6 8 10 12 13 c 4 -3 12 -7 12 -13 c 0 -7 -9 -8 -12 -2 Z"
        fill={C.red}
        opacity="0.8"
      />
    </Frame>
  )
}

/** Cartão de emergência — cartãozinho com cruz e gota. */
export function IlloCartao({ size, className }: IlloProps) {
  return (
    <Frame bg="#f6d7cf" size={size} className={className}>
      <rect x="22" y="38" width="76" height="48" rx="8" fill={C.white} stroke={C.clay} strokeWidth="3" />
      <rect x="30" y="48" width="14" height="14" rx="3" fill={C.red} />
      <path d="M35 51 v8 M31 55 h8" stroke={C.white} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M52 52 h36 M52 62 h28 M52 72 h32" stroke={C.sage} strokeWidth="3.5" strokeLinecap="round" />
      <Drop x={36} y={76} scale={0.32} />
    </Frame>
  )
}

export const MODULE_ILLOS: Record<number, (p: IlloProps) => React.ReactElement> = {
  1: IlloEntender,
  2: IlloChave,
  3: IlloPrato,
  4: IlloSensor,
  5: IlloHipo,
  6: IlloHiper,
  7: IlloVida,
  8: IlloDireitos,
}

export function ModuleIllo({ module, ...props }: IlloProps & { module: number }) {
  const Illo = MODULE_ILLOS[module] ?? IlloEntender
  return <Illo {...props} />
}
