import { motion } from 'framer-motion'

const sceneNames = [
  'The first fracture',
  'More than age',
  'Stones at rest',
  'Heat and cold',
  'Years passing',
  'An illusion of calm',
  'A hidden crack',
  'A proud silence',
  'The long wait',
  'No one has come',
  'Still waiting',
  'Moss and seaweed',
  'Seaweed in motion',
  'The sea surges',
  'Still as stone',
  'A small wave',
  'Coming and going',
  'An open wound',
  'The sudden break',
  'All the more so, people',
]

function PoemScene({ index, description, title }) {
  const isWeather = index === 3
  const isTime = index === 4 || index === 8
  const isWaiting = index === 9 || index === 10
  const hasSeaweed = index >= 11 && index <= 13
  const hasMoss = index >= 11 && index <= 15
  const hasStrongWaves = index === 13
  const hasSmallWave = index === 15
  const hasCrack = index === 0 || index === 17 || index === 18 || index === 19
  const hasHiddenCrack = index === 5 || index === 6 || index === 7 || index === 14
  const crackIsOpen = index >= 17
  const wavePath = hasStrongWaves
    ? 'M0 278 C115 230 130 322 250 274 C370 226 396 320 510 275 C625 232 660 306 760 267 L760 440 L0 440 Z'
    : hasSmallWave
      ? 'M0 322 C116 302 170 345 280 322 C408 296 482 344 580 321 C670 301 720 322 760 310 L760 440 L0 440 Z'
      : index === 16
        ? 'M0 306 C90 274 170 345 250 307 C345 262 418 345 520 306 C630 267 692 334 760 295 L760 440 L0 440 Z'
        : 'M0 310 C110 286 190 326 300 308 C410 288 498 328 606 308 C680 294 726 309 760 302 L760 440 L0 440 Z'
  const isPerson = index === 19
  const impactLines = index === 18

  return <motion.svg
    className="poem-scene-art"
    viewBox="0 0 760 440"
    role="img"
    aria-label={`${title}: ${description}`}
    initial={{ scale: .99, opacity: .7 }}
    animate={{ scale: 1, opacity: 1 }}
    transition={{ duration: .45, ease: 'easeOut' }}
  >
    <defs>
      <linearGradient id={`scene-sky-${index}`} x1="380" y1="0" x2="380" y2="440" gradientUnits="userSpaceOnUse">
        <stop stopColor={isWeather ? '#FDE7C9' : '#DDEBFB'} />
        <stop offset="1" stopColor={isWeather ? '#F8F1E6' : '#F6F9FE'} />
      </linearGradient>
      <linearGradient id={`scene-rock-${index}`} x1="270" y1="130" x2="530" y2="390" gradientUnits="userSpaceOnUse">
        <stop stopColor="#9AA9BB" />
        <stop offset=".58" stopColor="#66788E" />
        <stop offset="1" stopColor="#40536B" />
      </linearGradient>
      <linearGradient id={`scene-water-${index}`} x1="380" y1="275" x2="380" y2="440" gradientUnits="userSpaceOnUse">
        <stop stopColor="#82B7D7" />
        <stop offset="1" stopColor="#4A83AA" />
      </linearGradient>
      <filter id={`scene-glow-${index}`} x="0" y="0" width="760" height="440" colorInterpolationFilters="sRGB">
        <feGaussianBlur stdDeviation="9" />
      </filter>
    </defs>
    <rect width="760" height="440" fill={`url(#scene-sky-${index})`} />
    <circle cx="610" cy="94" r={isTime ? 34 : 43} fill={isWeather ? '#F2B861' : '#FFFDF6'} />
    {isWeather && <path d="M380 0h380v440H380z" fill="#D9EAFE" fillOpacity=".52" />}
    {isWeather && <g stroke="#80A8D4" strokeWidth="4" strokeLinecap="round" opacity=".8">
      <path d="M565 82v28m-14-14h28m-24-10 20 20m0-20-20 20" />
      <path d="M685 142v22m-11-11h22m-19-8 16 16m0-16-16 16" />
    </g>}
    {isTime && <g fill="none" stroke="#7186A2" strokeOpacity=".44" strokeWidth="2">
      <circle cx="390" cy="224" r="152" strokeDasharray="5 9" />
      <path d="M381 73a151 151 0 0 1 151 151" />
    </g>}
    {isWaiting && <g fill="#72849A" opacity=".72">
      <circle cx="650" cy="243" r="10" />
      <path d="M644 255h12l9 36h-30z" />
    </g>}
    {impactLines && <g stroke="#F0A84D" strokeWidth="5" strokeLinecap="round" opacity=".85">
      <path d="m385 99-12-29m42 34 10-31m-65 37-27-19m89 40 29-8" />
    </g>}
    <path d="M0 290c130-25 225-3 350 10 126 13 250-4 410-31v171H0z" fill={`url(#scene-water-${index})`} />
    <path className="scene-wave scene-wave-back" d={wavePath} fill="#B5D9EA" fillOpacity=".78" />
    <path className="scene-wave scene-wave-front" d="M0 354c105-17 185 15 294 0 112-16 209 13 324 0 59-7 99-4 142-12v98H0z" fill="#5E9BBC" fillOpacity=".5" />
    <g className="scene-rock-group" transform={index === 2 ? 'rotate(11 390 304)' : undefined}>
      <path d="m253 345 18-61-21-46 37-61 16-57 61-43 65-32 62 16 67 46 45 52 30 80 21 66-27 79-53 45-68 20-78-11-69 18-71-35z" fill={`url(#scene-rock-${index})`} stroke="#52657C" strokeWidth="4" />
      <path d="m276 239 34-71 55-55 63-39-4 78-42 70 23 85-55 69-62-22z" fill="#E4EDF7" fillOpacity=".25" />
      {hasHiddenCrack && <path d="m398 92-26 72 31 48-43 60 29 60" fill="none" stroke="#283C55" strokeOpacity=".45" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />}
      {hasCrack && <path d="m398 92-26 72 31 48-43 60 29 60" fill="none" stroke={crackIsOpen ? '#FFF4D8' : '#263A52'} strokeWidth={crackIsOpen ? 9 : 6} strokeLinecap="round" strokeLinejoin="round" />}
      {crackIsOpen && <path d="m398 92-26 72 31 48-43 60 29 60" fill="none" stroke="#ED987A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />}
      {hasMoss && <g fill="#77A77E">
        <ellipse cx="294" cy="222" rx="25" ry="9" transform="rotate(-27 294 222)" />
        <ellipse cx="330" cy="195" rx="18" ry="7" transform="rotate(18 330 195)" />
        <ellipse cx="280" cy="250" rx="15" ry="6" transform="rotate(-12 280 250)" />
      </g>}
    </g>
    {hasSeaweed && <g className="scene-seaweed" fill="none" stroke="#347C72" strokeWidth="7" strokeLinecap="round">
      <path d="M127 382c-15-34 25-43 7-75-11-21-5-42 8-53" />
      <path d="M165 388c15-28-8-43 13-65 16-17 8-41-3-54" />
      <path d="M583 386c-14-30 20-43 4-69-11-18-8-36 4-51" />
    </g>}
    {isPerson && <g>
      <circle cx="630" cy="236" r="21" fill="#344B67" />
      <path d="M609 264q21-19 42 0l17 87h-76z" fill="#506A86" />
      <path d="m628 275 13 16-12 20-12-20z" fill="#F2B7A1" />
    </g>}
    {index === 12 && <g stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".7">
      <path d="m109 292 21 7m-12-19 15 21m445-9 22-4m-10 18 15-21" />
    </g>}
  </motion.svg>
}

export { sceneNames }
export default PoemScene
