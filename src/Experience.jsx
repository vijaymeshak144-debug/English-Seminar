import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowLeft, ArrowRight, Check, Menu, Pause, Play, RotateCcw, Sparkles, Volume2, X } from 'lucide-react'

const poemLines = [
  "Even rocks crack, I'm telling you,",
  'and not on account of age.',
  'For years they lie on their backs',
  'in the heat and the cold,',
  'so many years,',
  'it almost creates the illusion of calm.',
  "They don't move, so the cracks stay hidden.",
  'A kind of pride.',
  'Years pass over them as they wait.',
  'Whoever is going to shatter them',
  "hasn't come yet.",
  'And so the moss flourishes, the seaweed',
  'whips around,',
  'the sea bursts forth and rolls back --',
  'and still they seem motionless.',
  'Till a little sea comes to rub up against the rocks,',
  'comes and goes.',
  'And suddenly the rock has an open wound.',
  'I told you, when rocks crack, it comes as a surprise.',
  'All the more so, people.',
]

const stanzas = [
  { title: 'The first sign', lines: [0, 5] },
  { title: 'A kind of pride', lines: [6, 10] },
  { title: 'The restless sea', lines: [11, 14] },
  { title: 'The open wound', lines: [15, 19] },
]

const tamilStanzas = [
  { title: 'முதல் அறிகுறி', lines: [
    'கற்களும் பிளவுபடுகின்றன, நான் சொல்லுகிறேன்;',
    'அது அவற்றின் வயது காரணமாக மட்டும் இல்லை.',
    'ஆண்டுகள் பலகாலம் அவை முதுகைமேல் கிடக்கின்றன',
    'வெப்பத்திலும் குளிரிலும்;',
    'இத்தனை ஆண்டுகள்',
    'அவை அமைதியாக இருக்கின்றன என்ற மாயையை உருவாக்குகின்றன.',
  ] },
  { title: 'ஒரு வகை பெருமை', lines: [
    'அவை அசையாததால் பிளவுகள் தெரியவில்லை.',
    'ஒரு வகை பெருமை.',
    'ஆண்டுகள் கடந்து போகின்றன; அவை காத்திருக்கின்றன.',
    'எந்தக்கை அவற்றை உடைக்கப் போகிறதோ',
    'அது இன்னும் வரவில்லை.',
  ] },
  { title: 'அலைகள் அலைபாயும் கடல்', lines: [
    'ஆனாலும் பாசி வளர்கிறது, கடற்பாசி',
    'சிறகடிக்கிறது;',
    'கடல் கீறிக்கொண்டு பின்வாங்குகிறது',
    'அப்படியும் அவை அசையாததாகத் தெரிகின்றன.',
  ] },
  { title: 'திறந்த காயம்', lines: [
    'சிறிய அலை கற்களைத் தேய்த்துக்கொண்டு',
    'வந்து போகிறது.',
    'திடீரென கல்லில் திறந்த காயம் ஏற்படுகிறது.',
    'கற்கள் பிளக்கும் போது அது ஆச்சரியமாக வருகிறது.',
    'மனிதர்களைப் பற்றி என்ன சொல்ல?',
  ] },
]

const narration = [
  {
    label: 'The poet',
    text: 'Dahlia Ravikovitch was an Israeli poet and translator. She received the Israel Prize for poetry in 1998. She is considered one of the most significant poets of Hebrew modern literature. Her groundbreaking feminist poetry earned recognition, and her language, inner life, and extreme sensitivity contributed to her literary significance.',
  },
  {
    label: 'The poem',
    text: 'Pride begins with a simple surprise: even rocks crack. The poem watches rocks remain still through years of heat, cold, and moving water. Their quiet surface hides what is happening underneath.',
  },
  {
    label: 'Stanza one',
    text: 'The speaker says rocks can crack, and not only because they are old. They lie through heat and cold for years. Their long stillness creates an illusion of calm.',
  },
  {
    label: 'Stanza two',
    text: 'The rocks do not move, so their cracks stay hidden. The speaker calls this a kind of pride. Years pass while the rocks wait for the force that will shatter them.',
  },
  {
    label: 'Stanza three',
    text: 'Moss flourishes and seaweed whips around. The sea bursts forward and rolls back. Everything around the rocks moves, yet they still seem motionless.',
  },
  {
    label: 'Stanza four',
    text: 'A little sea rubs against the rocks, coming and going. Suddenly, a rock has an open wound. The crack surprises us because it was hidden before.',
  },
  {
    label: 'The central meaning',
    text: 'The rocks suggest people who appear calm and strong. Their hidden cracks suggest vulnerabilities and pain that others may not see. The sea keeps moving around them, as life and its pressures keep moving around us.',
  },
  {
    label: 'The conclusion',
    text: 'The poem ends: all the more so, people. If rocks can hide cracks beneath a still surface, people can hide struggles behind a calm appearance. Strength does not mean the absence of pain.',
  },
]

const tamilNarration = [
  { label: 'கவிஞர்', text: 'தாலியா ரவிகோவிட்ச் ஒரு இசுரேலி கவிஞர் மற்றும் மொழிபெயர்ப்பாளர். 1998-ஆம் ஆண்டு கவிதைக்கான இசுரேல் விருது பெற்றார். எபிரேய நவீன இலக்கியத்தின் முக்கிய கவிஞர்களில் ஒருவர் என்று கருதப்படுகிறார்.' },
  { label: 'கவிதை', text: 'இந்தக் கவிதை ஒரு வியப்பான உண்மையில் தொடங்குகிறது: கற்களும் பிளவுபடும். பல ஆண்டுகள் வெயிலும் குளிரும் கடலின் அலைகளும் அவற்றைச் சுற்றி நகரும்; வெளியே அமைதியாகத் தெரிந்தாலும், உள்ளே மாற்றம் நிகழ்ந்து கொண்டிருக்கும்.' },
  { label: 'முதல் பகுதி', text: 'கற்கள் வயதாகியதால் மட்டும் பிளவுபடுவது அல்ல என்று கவிஞர் சொல்கிறார். அவை நீண்ட ஆண்டுகள் வெப்பத்திலும் குளிரிலும் மௌனமாக அமைகின்றன. இந்த நீண்ட மௌனம் அமைதியின் மாயையை உருவாக்குகிறது.' },
  { label: 'இரண்டாம் பகுதி', text: 'கற்கள் அசையாததால் பிளவுகள் வெளியில் தெரியவில்லை. இது ஒரு வகை பெருமை என்று கவிஞர் கூறுகிறார். அவை உடைக்கும் சக்தி வரும் வரை பல ஆண்டுகள் பொறுமையாகக் காத்திருக்கின்றன.' },
  { label: 'மூன்றாம் பகுதி', text: 'பாசியும் கடற்பாசியும் அசைகின்றன. கடல் முன்னே வந்து பின்னே செல்கிறது. சுற்றுச்சூழல் நகர்ந்து கொண்டிருக்கிறது; ஆனால் கற்கள் அசையாததாகத் தோன்றுகின்றன.' },
  { label: 'நான்காம் பகுதி', text: 'ஒரு சிறிய அலை கல்லைத் தேய்க்கிறது; வருகிறது, போகிறது. திடீரென கல்லில் ஒரு திறந்த காயம் உண்டாகிறது. பிளவு முன்பே இருந்தது, ஆனால் அதைக் காண அலை வந்து சென்ற நேரம் மட்டுமே இருந்தது.' },
  { label: 'முக்கிய பொருள்', text: 'கற்கள் அமைதியாகவும் உறுதியாகவும் காணப்படும் மனிதர்களைக் குறிப்பதாகச் சுட்டிக்காட்டலாம். கண்ணுக்குத் தெரியாத பிளவுகள் நாம் மற்றவர்களுக்கு வெளிப்படுத்தாத வலியையும் சோர்வையும் குறிக்கின்றன.' },
  { label: 'முடிவு', text: 'கவிதையின் முடிவு: மனிதர்களுக்கும் இது அதிகமாய் உண்மையாகும். அமைதியாகத் தெரியும் ஒருவருக்கும் கண்ணுக்குத் தெரியாத போராட்டங்கள் இருக்கலாம். வலிமை என்பது வலி இல்லாதது என்று அர்த்தமல்ல.' },
]

const explanations = [
  { question: 'Why do the rocks appear calm?', answer: 'They do not move. Their stillness creates an illusion of calm.', narration: 2 },
  { question: 'Why do their cracks stay hidden?', answer: 'The rocks lie still for years, so the cracks are not easy to see.', narration: 3 },
  { question: 'What does “a kind of pride” suggest?', answer: 'The rocks seem self-contained and steady, even though they can break.', narration: 3 },
  { question: 'Why an “open wound”?', answer: 'The sudden visible crack turns a hidden break into an image of injury.', narration: 5 },
  { question: 'Why compare rocks with people?', answer: 'People, too, may look strong while carrying pain others cannot see.', narration: 6 },
]

const tamilExplanations = [
  { question: 'கற்கள் ஏன் அமைதியாகத் தெரிகின்றன?', answer: 'அவை அசைவதில்லை. அந்த அசையாமை அமைதியின் மாயையை உருவாக்குகிறது.' },
  { question: 'பிளவுகள் ஏன் தெரியவில்லை?', answer: 'கற்கள் பல ஆண்டுகள் அசையாமல் இருக்கின்றன. அதனால் உள்ளே இருக்கும் பிளவுகள் பார்வைக்கு மறைந்திருக்கின்றன.' },
  { question: '“ஒரு வகை பெருமை” என்பது என்ன?', answer: 'கற்கள் தங்களை உறுதியாய் வைத்துக் காட்டுகின்றன. ஆனால் அவர்கள் உடையக் கூடியவர்களாகவும் இருக்கலாம்.' },
  { question: '“திறந்த காயம்” ஏன்?', answer: 'திடீரெனத் தெரியும் பிளவு கண்ணுக்குத் தெரியாத வலியைக் காட்டுகிறது.' },
  { question: 'கற்களை மனிதர்களுடன் ஏன் ஒப்பிடுகிறார்கள்?', answer: 'மனிதர்களும் வெளியில் வலிமையாகத் தெரியலாம்; ஆனால் உள்ளே வேதனை மறைந்திருக்கலாம்.' },
]

const visualExplanations = [
  { tamil: 'கல் என்றால் கடினமான பொருள். ஆனால் நேரம் செல்லும்போது பிளவுகள் ஏற்படலாம்.', label: 'கல் மற்றும் பிளவு', image: '/rock-fracture.svg' },
  { tamil: 'பெருமையாக நிமிர்ந்து நிற்கும் மனிதரைப் போல கற்கள் தம்மை வெளிப்படுத்துகின்றன.', label: 'அமைதியான மேற்பரப்பு', image: 'https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=900&q=82' },
  { tamil: 'கடல் தொடர்ந்து நகரும்; வாழ்க்கையின் மாற்றங்களும் மனிதனின் மனதில் தொடர்ந்திருக்கும்.', label: 'நகரும் அலைகள்', image: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=900&q=82' },
  { tamil: 'ஒரு சிறிய காயம் கடினமான கல்லிலும் மாற்றத்தை உருவாக்கலாம். மனித மனமும் இப்படித்தான்.', label: 'திறந்த காயம்', image: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=900&q=82' },
]

const questions = [
  {
    prompt: 'In the poem, what do the rocks represent?',
    choices: ['Mountains', 'Human beings', 'Buildings', 'Weather'],
    answer: 1,
  },
  {
    prompt: 'What do the hidden cracks symbolize?',
    choices: ['Hidden pain and vulnerability', 'Happiness', 'Wealth', 'Age'],
    answer: 0,
  },
  {
    prompt: "What is the poet's final message?",
    choices: [
      'Rocks are stronger than people.',
      'People never experience pain.',
      'Even people who appear strong can have hidden vulnerabilities.',
      'Nature is always peaceful.',
    ],
    answer: 2,
  },
]

const phases = [
  { label: 'Introduction', seconds: 45, target: 'guide' },
  { label: 'Poem + explanation', seconds: 120, target: 'poem' },
  { label: 'Interactive game', seconds: 60, target: 'game' },
  { label: 'Conclusion', seconds: 75, target: 'conclusion' },
]
const journeySteps = ['Meet the poem', 'Find the meaning', 'Try the idea', 'Take it with you']
const firstThoughts = ['Nothing is happening', 'Change is happening quietly', 'It is about to break']
const totalSeconds = phases.reduce((total, phase) => total + phase.seconds, 0)
const formatTime = (seconds) => `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`

function App() {
  const reduceMotion = useReducedMotion()
  const hasSpeech = typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window
  const [language, setLanguage] = useState('english')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [voices, setVoices] = useState([])
  const [selectedVoice, setSelectedVoice] = useState('')
  const [guideIndex, setGuideIndex] = useState(0)
  const [speaking, setSpeaking] = useState(false)
  const [speechPaused, setSpeechPaused] = useState(false)
  const [speechNotice, setSpeechNotice] = useState('')
  const [activeStanza, setActiveStanza] = useState(0)
  const [firstThought, setFirstThought] = useState(null)
  const [presentation, setPresentation] = useState({ active: false, paused: false, phase: 0, elapsed: 0 })
  const [lastSpokenPhase, setLastSpokenPhase] = useState(0)
  const [game, setGame] = useState({ level: 0, cracks: 0, score: 0, selected: null, feedback: '', complete: false })
  const speechRun = useRef(0)
  const speechRef = useRef(null)
  const sequenceEnd = useRef(narration.length - 1)
  const speakAt = useRef(null)

  useEffect(() => {
    if (!hasSpeech) return undefined
    const updateVoices = () => setVoices(window.speechSynthesis.getVoices())
    updateVoices()
    window.speechSynthesis.addEventListener?.('voiceschanged', updateVoices)
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', updateVoices)
      window.speechSynthesis.cancel()
    }
  }, [hasSpeech])

  speakAt.current = (index, endIndex = index) => {
    if (!hasSpeech) {
      setSpeechNotice('Speech synthesis is not available in this browser. Try a recent version of Chrome, Edge, or Safari.')
      return
    }
    const currentRun = ++speechRun.current
    window.speechSynthesis.cancel()
    sequenceEnd.current = endIndex
    setGuideIndex(index)
    setSpeaking(true)
    setSpeechPaused(false)
    setSpeechNotice('')
    const spokenText = language === 'tamil' ? tamilNarration[index].text : narration[index].text
    const utterance = new window.SpeechSynthesisUtterance(spokenText)
    const voice = voices.find((item) => item.voiceURI === selectedVoice)
    if (voice) utterance.voice = voice
    utterance.lang = voice?.lang || (language === 'tamil' ? 'ta-IN' : 'en-US')
    utterance.rate = 0.94
    utterance.onend = () => {
      if (currentRun !== speechRun.current) return
      if (index < sequenceEnd.current) {
        window.setTimeout(() => {
          if (currentRun === speechRun.current) speakAt.current?.(index + 1, sequenceEnd.current)
        }, 180)
      } else {
        setSpeaking(false)
        setSpeechPaused(false)
      }
    }
    utterance.onerror = (event) => {
      if (currentRun !== speechRun.current || ['canceled', 'interrupted'].includes(event.error)) return
      setSpeaking(false)
      setSpeechPaused(false)
      setSpeechNotice('The selected voice could not start. Choose another available voice and try again.')
    }
    speechRef.current = utterance
    window.speechSynthesis.speak(utterance)
  }

  useEffect(() => {
    if (guideIndex >= 2 && guideIndex <= 5) setActiveStanza(guideIndex - 2)
  }, [guideIndex])

  useEffect(() => {
    if (!presentation.active) return undefined
    const phase = phases[presentation.phase]
    const interval = window.setInterval(() => {
      setPresentation((current) => {
        if (!current.active || current.paused) return current
        const nextElapsed = Math.min(current.elapsed + 1, phase.seconds)
        if (nextElapsed < phase.seconds) return { ...current, elapsed: nextElapsed }
        if (current.phase === 0 && firstThought === null) {
          return current.elapsed >= phase.seconds ? current : { ...current, elapsed: phase.seconds }
        }
        if (current.phase === 2 && !game.complete) {
          return current.elapsed >= phase.seconds ? current : { ...current, elapsed: phase.seconds }
        }
        if (current.phase === phases.length - 1) return { ...current, elapsed: phase.seconds, paused: true }
        return { ...current, phase: current.phase + 1, elapsed: 0 }
      })
    }, 1000)
    return () => window.clearInterval(interval)
  }, [presentation.active, presentation.paused, presentation.phase, game.complete, firstThought])

  useEffect(() => {
    if (!presentation.active) return
    const phaseIndex = presentation.phase
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
    if (phaseIndex === lastSpokenPhase) return
    setLastSpokenPhase(phaseIndex)
    if (phaseIndex === 0) speakAt.current?.(0, 0)
    if (phaseIndex === 1) speakAt.current?.(1, 6)
    if (phaseIndex === 2) stopSpeech()
    if (phaseIndex === 3) speakAt.current?.(7, 7)
  }, [presentation.active, presentation.phase])

  const stopSpeech = () => {
    speechRun.current += 1
    if (hasSpeech) window.speechSynthesis.cancel()
    setSpeaking(false)
    setSpeechPaused(false)
  }

  const replayNarration = (index) => speakAt.current?.(index, index)

  const startPresentation = () => {
    stopSpeech()
    setMobileOpen(false)
    setFirstThought(null)
    setGame({ level: 0, cracks: 0, score: 0, selected: null, feedback: '', complete: false })
    setLastSpokenPhase(0)
    setPresentation({ active: true, paused: false, phase: 0, elapsed: 0 })
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
    speakAt.current?.(0, 0)
  }

  const togglePresentation = () => {
    setPresentation((current) => ({ ...current, paused: !current.paused }))
    if (presentation.paused) {
      if (hasSpeech) window.speechSynthesis.resume()
      setSpeechPaused(false)
    } else if (speaking && hasSpeech) {
      window.speechSynthesis.pause()
      setSpeechPaused(true)
    }
  }

  const restartPresentation = () => {
    stopSpeech()
    startPresentation()
  }

  const moveToPhase = (phase) => {
    if (phase < 0 || phase >= phases.length) return
    if (presentation.phase === 2 && !game.complete && phase > presentation.phase) return
    stopSpeech()
    setPresentation((current) => ({ ...current, phase, elapsed: 0, paused: false }))
  }

  const scrollTo = (id) => {
    setMobileOpen(false)
    if (presentation.active) {
      stopSpeech()
      setPresentation((current) => ({ ...current, active: false, paused: false }))
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' })
      }, 0)
      return
    }
    document.getElementById(id)?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' })
  }

  const chooseAnswer = (choiceIndex) => {
    if (game.feedback === 'correct' || game.complete) return
    if (choiceIndex === questions[game.level].answer) {
      const score = game.score + 1
      const cracks = game.cracks + 1
      setGame((current) => ({ ...current, selected: choiceIndex, feedback: 'correct', score, cracks, complete: current.level === questions.length - 1 }))
    } else {
      setGame((current) => ({ ...current, selected: choiceIndex, feedback: 'wrong' }))
    }
  }

  const continueGame = () => setGame((current) => ({ ...current, level: current.level + 1, selected: null, feedback: '' }))
  const resetGame = () => setGame({ level: 0, cracks: 0, score: 0, selected: null, feedback: '', complete: false })

  const phaseElapsed = phases.slice(0, presentation.phase).reduce((total, phase) => total + phase.seconds, 0) + presentation.elapsed
  const presentationProgress = Math.min(100, (phaseElapsed / totalSeconds) * 100)
  const remainingTime = Math.max(0, totalSeconds - phaseElapsed)
  const waitingForGame = presentation.active && presentation.phase === 2 && presentation.elapsed >= phases[2].seconds && !game.complete
  const journeyComplete = presentation.phase === phases.length - 1 && presentation.elapsed >= phases[phases.length - 1].seconds
  const canContinue = presentation.phase === 0 ? firstThought !== null : presentation.phase !== 2 || game.complete

  return <div className={`experience-shell ${presentation.active ? 'guided-active' : ''}`}>
    <header className="xp-header">
      <a className="xp-brand" href="#home" onClick={(event) => { event.preventDefault(); scrollTo('home') }}><span className="xp-mark">P</span><span>PRIDE <i> / </i> SEMINAR</span></a>
      <nav className={mobileOpen ? 'xp-nav open' : 'xp-nav'} aria-label="Main navigation">
        {[['Guide', 'guide'], ['Poem', 'poem'], ['Meaning game', 'game'], ['Conclusion', 'conclusion']].map(([label, id]) => <a href={`#${id}`} key={id} onClick={(event) => { event.preventDefault(); scrollTo(id) }}>{label}</a>)}
      </nav>
      <div className="header-actions">
        {presentation.active ? <div className="timer-controls">
          <span className="timer-readout" aria-live="polite">{waitingForGame ? 'ANSWER ALL 3 TO CONTINUE' : journeyComplete ? 'JOURNEY COMPLETE' : `${phases[presentation.phase].label.toUpperCase()} · ${formatTime(remainingTime)}`}</span>
          {!journeyComplete && <button aria-label={presentation.paused ? 'Resume seminar' : 'Pause seminar'} onClick={togglePresentation}>{presentation.paused ? <Play size={15} /> : <Pause size={15} />}</button>}
          <button aria-label="Restart seminar" onClick={restartPresentation}><RotateCcw size={15} /></button>
          <button aria-label="Exit seminar" onClick={() => scrollTo('home')}><X size={15} /></button>
        </div> : <button className="start-seminar header-start" onClick={startPresentation}><Play size={13} fill="currentColor" /> START 5-MINUTE SEMINAR</button>}
        <button className="mobile-menu" aria-label={mobileOpen ? 'Close menu' : 'Open menu'} aria-expanded={mobileOpen} onClick={() => setMobileOpen(!mobileOpen)}>{mobileOpen ? <X size={19} /> : <Menu size={19} />}</button>
      </div>
    </header>

    {presentation.active && <div className="presentation-progress" aria-label={`Presentation ${Math.round(presentationProgress)} percent complete`}><span style={{ width: `${presentationProgress}%` }} /></div>}

    <main className={presentation.active ? 'guided-mode' : ''} data-phase={presentation.phase}>
      <section id="home" className="xp-hero">
        <div className="hero-backdrop" />
        <div className="hero-vignette" />
        <div className="hero-content">
          <span className="eyebrow">A FIVE-MINUTE INTERACTIVE SEMINAR</span>
          <h1>PRIDE</h1>
          <p className="hero-line">EVEN ROCKS CRACK</p>
          <p className="hero-author">A poem by Dahlia Ravikovitch</p>
          <p className="hero-description">A still surface. A hidden fracture.<br />A human truth beneath the waves.</p>
          <div className="hero-actions"><button className="start-seminar" onClick={startPresentation}><Play size={14} fill="currentColor" /> START 5-MINUTE SEMINAR</button><button className="hero-link" onClick={() => scrollTo('guide')}>MEET YOUR POETRY GUIDE <ArrowDown size={14} /></button></div>
          <div className="poet-caption"><span>DAHLIA RAVIKOVITCH</span><i /> ISRAELI POET & TRANSLATOR <i /> ISRAEL PRIZE, 1998
          </div>
        </div>
        <span className="hero-index">01 <i> / </i> 04</span>
      </section>

      <section id="guide" className="guide-section section-wrap">
        <div className="section-intro"><span className="eyebrow">{presentation.active ? 'STEP 01 · GET CURIOUS' : 'LISTEN · 01'}</span><h2>{presentation.active ? 'Start with your first instinct.' : 'AI Poetry Guide'}</h2><p>{presentation.active ? 'Before the poem explains itself, notice what you expect to find beneath a calm surface.' : 'Short, spoken notes for a close reading. Choose a voice, then let the poem unfold.'}</p></div>
        {presentation.active && <div className="warmup-card">
          <div className="warmup-heading">
            <span className="warmup-icon"><Sparkles size={18} /></span>
            <div><span className="warmup-label">A 10-SECOND GUT CHECK</span><h3>A rock looks completely still. What do you think is happening underneath?</h3></div>
          </div>
          <div className="warmup-choices">
            {firstThoughts.map((thought, index) => <button key={thought} className={firstThought === index ? 'selected' : ''} aria-pressed={firstThought === index} onClick={() => setFirstThought(index)}>
              <span>{String.fromCharCode(65 + index)}</span>{thought}{firstThought === index && <Check size={16} />}
            </button>)}
          </div>
          {firstThought !== null && <p className="warmup-feedback" role="status"><Check size={15} /> Keep that thought. The poem will reveal what the still surface has been hiding.</p>}
        </div>}
        <div className="guide-layout">
          <div className="guide-console">
            <div className="console-top"><span><Volume2 size={15} /> BROWSER VOICE · {language === 'tamil' ? 'TAMIL / தமிழ்' : 'ENGLISH'}</span><span>{String(guideIndex + 1).padStart(2, '0')} / 08</span></div>
            <div className="language-switch" aria-label="Explanation language">
              <button className={language === 'english' ? 'active' : ''} onClick={() => setLanguage('english')}><span>EN</span> English</button>
              <button className={language === 'tamil' ? 'active' : ''} onClick={() => setLanguage('tamil')}><span>தமிழ்</span> தமிழ் விளக்கம்</button>
            </div>
            <div className="voice-picker"><label htmlFor="voice-choice">VOICE</label><select id="voice-choice" value={selectedVoice} onChange={(event) => setSelectedVoice(event.target.value)} disabled={!voices.length}><option value="">Default English voice</option>{voices.map((voice) => <option value={voice.voiceURI} key={voice.voiceURI}>{voice.name} · {voice.lang}</option>)}</select></div>
            <div className={`subtitle-panel ${speaking ? 'is-speaking' : ''}`} aria-live="polite" aria-atomic="true"><span className="subtitle-label">{speechPaused ? 'PAUSED' : speaking ? 'NOW SPEAKING' : 'CURRENT SECTION'}</span><p>{language === 'tamil' ? tamilNarration[guideIndex].text : narration[guideIndex].text}</p></div>
            <div className="voice-controls">
              <button className="voice-play" onClick={() => speakAt.current?.(guideIndex, narration.length - 1)}><Play size={15} fill="currentColor" /> PLAY</button>
              <button onClick={() => { if (hasSpeech && speaking) { window.speechSynthesis.pause(); setSpeechPaused(true) } }} disabled={!speaking || speechPaused}><Pause size={15} /> PAUSE</button>
              <button onClick={() => { if (hasSpeech && speechPaused) { window.speechSynthesis.resume(); setSpeechPaused(false) } }} disabled={!speechPaused}><Play size={15} /> RESUME</button>
              <button onClick={stopSpeech}><X size={15} /> STOP</button>
            </div>
            {speechNotice ? <p className="speech-notice" role="status">{speechNotice}</p> : <p className="browser-note">Voice is spoken by your browser. No API key or external AI service is used.</p>}
          </div>
          <div className="guide-chapters" aria-label="Narration chapters">
            {narration.map((chapter, index) => <button key={chapter.label} className={guideIndex === index ? 'chapter active' : 'chapter'} onClick={() => replayNarration(index)}>
              <span>{String(index + 1).padStart(2, '0')}</span><span>{chapter.label}</span><Play size={13} />
            </button>)}
          </div>
        </div>
      </section>

      <section id="poem" className="poem-section section-wrap">
        <div className="poem-section-heading"><div><span className="eyebrow">READ · 02</span><h2>The poem, one moment at a time.</h2></div><span className="poem-credit">PRIDE <i> / </i> DAHLIA RAVIKOVITCH</span></div>
        <div className="poem-reader">
          <div className="stanza-rail" aria-label="Choose a poem section">{stanzas.map((stanza, index) => <button key={stanza.title} className={`${activeStanza === index ? 'active' : ''} ${guideIndex === index + 2 ? 'narrated' : ''}`} onClick={() => setActiveStanza(index)} aria-label={`Show stanza ${index + 1}: ${stanza.title}`}><span>0{index + 1}</span><i /></button>)}</div>
          <AnimatePresence mode="wait"><motion.div className="stanza-view" key={activeStanza} initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.32 }}>
            <span className="stanza-count">STANZA 0{activeStanza + 1} <i> / 04</i></span>
            <h3>{language === 'tamil' ? tamilStanzas[activeStanza].title : stanzas[activeStanza].title}</h3>
            <div className="poem-lines">{(language === 'tamil' ? tamilStanzas[activeStanza].lines : poemLines.slice(stanzas[activeStanza].lines[0], stanzas[activeStanza].lines[1] + 1)).map((line, index) => <p key={line} className={guideIndex === activeStanza + 2 && speaking ? 'spoken-line' : ''}>{line}</p>)}</div>
            <button className="replay-stanza" onClick={() => replayNarration(activeStanza + 2)}><Volume2 size={15} /> REPLAY THIS STANZA</button>
          </motion.div></AnimatePresence>
          <div className="stanza-arrows"><button aria-label="Previous stanza" onClick={() => setActiveStanza((current) => Math.max(0, current - 1))} disabled={activeStanza === 0}><ArrowLeft size={17} /></button><button aria-label="Next stanza" onClick={() => setActiveStanza((current) => Math.min(stanzas.length - 1, current + 1))} disabled={activeStanza === stanzas.length - 1}><ArrowRight size={17} /></button></div>
        </div>
        {language === 'tamil' && <div className="visual-reading">
          <div className="visual-reading-copy">
            <span className="eyebrow">பார்வை விளக்கம் · VISUAL MEANING</span>
            <h3>{visualExplanations[activeStanza].label}</h3>
            <p>{visualExplanations[activeStanza].tamil}</p>
          </div>
          <figure>
            <img src={visualExplanations[activeStanza].image} alt={visualExplanations[activeStanza].tamil} />
            <figcaption>படம் மூலம் பொருள் புரிதல் · {visualExplanations[activeStanza].label}</figcaption>
          </figure>
        </div>}
        <div className="understand-block">
          <div className="understand-heading"><span className="eyebrow">A QUICK READING</span><h3>Understand the poem</h3></div>
          <div className="explanation-list">{(language === 'tamil' ? tamilExplanations : explanations).map((item, index) => <article className="explanation-item" key={item.question}>
            <span className="explanation-index">0{index + 1}</span><div><h4>{item.question}</h4><p>{item.answer}</p></div><button aria-label={`Speak explanation: ${item.question}`} onClick={() => replayNarration(item.narration ?? (index >= 3 ? 5 : index >= 2 ? 3 : index + 2))}><Volume2 size={16} /></button>
          </article>)}</div>
        </div>
      </section>

      <section id="game" className="game-section section-wrap">
        <div className="section-intro game-intro"><span className="eyebrow">PLAY · 03</span><h2>Crack the meaning.</h2><p>Three questions. Each right answer reveals another fracture.</p></div>
        <div className="game-layout">
          <div className={`rock-stage ${game.complete ? 'broken' : ''}`} role="img" aria-label={`Rock with ${game.cracks} of three visible cracks`}>
            <svg className={`rock-art ${game.complete ? 'is-broken' : ''}`} viewBox="0 0 400 430" aria-hidden="true">
              <defs>
                <linearGradient id="stone-base" x1=".15" y1=".1" x2=".88" y2=".92"><stop stopColor="#77766d" /><stop offset=".42" stopColor="#434743" /><stop offset="1" stopColor="#202829" /></linearGradient>
                <linearGradient id="stone-face" x1=".1" y1="0" x2=".8" y2="1"><stop stopColor="#aaa08a" stopOpacity=".52" /><stop offset=".45" stopColor="#6b7069" stopOpacity=".18" /><stop offset="1" stopColor="#151b1c" stopOpacity=".72" /></linearGradient>
                <clipPath id="stone-left"><path d="M0 0 H204 L187 118 L211 155 L174 198 L193 237 L162 280 L187 345 L0 430 Z" /></clipPath>
                <clipPath id="stone-right"><path d="M204 0 H400 V430 H187 L162 280 L193 237 L174 198 L211 155 L187 118 Z" /></clipPath>
                <path id="stone-shape" d="M70 348 L60 303 L80 267 L72 229 L91 191 L99 158 L124 124 L149 99 L180 72 L208 57 L238 71 L267 93 L289 127 L308 161 L321 204 L340 246 L337 284 L350 318 L329 350 L296 366 L257 374 L216 370 L178 383 L137 372 L101 374 Z" />
              </defs>
              <g className="rock-whole"><use href="#stone-shape" fill="url(#stone-base)" stroke="#a69a82" strokeOpacity=".36" strokeWidth="2" /><path d="M90 228 L123 160 L164 120 L201 86 L195 158 L166 198 L181 247 L143 286 L111 315 Z" fill="url(#stone-face)" /><path d="M212 89 L256 116 L282 169 L301 217 L278 197 L250 178 L231 135 Z" fill="#c0b59b" opacity=".1" /><path d="M101 327 L149 307 L188 321 L216 294 L248 315 L297 295 L329 313 L296 346 L256 355 L218 350 L176 364 L137 350 Z" fill="#12191a" opacity=".39" /></g>
              <g className="rock-split rock-half-left" clipPath="url(#stone-left)"><use href="#stone-shape" fill="url(#stone-base)" stroke="#a69a82" strokeOpacity=".36" strokeWidth="2" /><path d="M90 228 L123 160 L164 120 L201 86 L195 158 L166 198 L181 247 L143 286 L111 315 Z" fill="url(#stone-face)" /><path d="M101 327 L149 307 L188 321 L216 294 L248 315 L297 295 L329 313 L296 346 L256 355 L218 350 L176 364 L137 350 Z" fill="#12191a" opacity=".39" /></g>
              <g className="rock-split rock-half-right" clipPath="url(#stone-right)"><use href="#stone-shape" fill="url(#stone-base)" stroke="#a69a82" strokeOpacity=".36" strokeWidth="2" /><path d="M90 228 L123 160 L164 120 L201 86 L195 158 L166 198 L181 247 L143 286 L111 315 Z" fill="url(#stone-face)" /><path d="M212 89 L256 116 L282 169 L301 217 L278 197 L250 178 L231 135 Z" fill="#c0b59b" opacity=".1" /><path d="M101 327 L149 307 L188 321 L216 294 L248 315 L297 295 L329 313 L296 346 L256 355 L218 350 L176 364 L137 350 Z" fill="#12191a" opacity=".39" /></g>
              <g className="rock-cracks">
                <path className={game.cracks >= 1 ? 'crack-mark visible' : 'crack-mark'} d="M208 66 L190 116 L211 151 L177 194 L198 229" />
                <path className={game.cracks >= 2 ? 'crack-mark visible' : 'crack-mark'} d="M190 116 L151 108 L127 130 M211 151 L248 133 L270 152" />
                <path className={game.cracks >= 3 ? 'crack-mark visible' : 'crack-mark'} d="M177 194 L147 224 L152 256 M198 229 L231 250 L226 279" />
              </g>
            </svg>
            <span className="rock-caption">HIDDEN DOES NOT MEAN UNBROKEN</span>
            <span className="crack-count">{game.cracks} <i>/ 3</i> CRACKS FOUND</span>
          </div>
          <div className="game-card">
            {!game.complete ? <>
              <div className="game-progress"><span>LEVEL 0{game.level + 1} <i>/ 03</i></span><div>{questions.map((_, index) => <span className={index < game.cracks ? 'done' : ''} key={index} />)}</div></div>
              <AnimatePresence mode="wait"><motion.div className="game-question" key={game.level} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -8 }}>
                <h3>{questions[game.level].prompt}</h3>
                <div className="game-choices">{questions[game.level].choices.map((choice, index) => <button key={choice} disabled={game.feedback === 'correct'} className={`game-choice ${game.selected === index ? game.feedback : ''}`} onClick={() => chooseAnswer(index)}><span>{String.fromCharCode(65 + index)}</span>{choice}{game.selected === index && game.feedback === 'correct' && <Check size={16} />}</button>)}</div>
                {game.feedback === 'wrong' && <div className="game-feedback wrong" role="status"><p>Not quite. Look at what the poem keeps hidden.</p><button onClick={() => setGame((current) => ({ ...current, selected: null, feedback: '' }))}>TRY AGAIN <RotateCcw size={13} /></button></div>}
                {game.feedback === 'correct' && <div className="game-feedback right" role="status"><p>That’s it. Another hidden fracture appears.</p><button onClick={continueGame}>NEXT LEVEL <ArrowRight size={14} /></button></div>}
              </motion.div></AnimatePresence>
              <span className="game-score">SCORE <strong>{game.score}</strong> / 3</span>
            </> : <motion.div className="game-result" initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }}>
              <span className="eyebrow">THE SURFACE GIVES WAY</span><strong className="final-reveal">EVEN ROCKS CRACK.<br />ALL THE MORE SO, PEOPLE.</strong><p>YOUR SCORE <b>{game.score} / 3</b></p><button className="replay-game" onClick={resetGame}><RotateCcw size={14} /> PLAY AGAIN</button>
            </motion.div>}
          </div>
        </div>
      </section>

      <section id="conclusion" className="conclusion-section">
        <div className="conclusion-backdrop" />
        <div className="conclusion-content section-wrap"><span className="eyebrow">CARRY THIS WITH YOU · 04</span><h2>Strength does not mean<br />the absence of pain.</h2><p>Even the strongest-looking people may have hidden struggles.</p><button className="conclusion-voice" onClick={() => replayNarration(7)}><Volume2 size={16} /> HEAR THE CONCLUSION</button><strong>ALL THE MORE SO,<br /><em>PEOPLE.</em></strong></div>
      </section>
      {presentation.active && <div className="journey-dock" aria-label="Seminar step controls">
        <div className="journey-overview">
          <span className="journey-kicker">YOUR JOURNEY</span>
          <div className="journey-steps" aria-label={`Step ${presentation.phase + 1} of ${phases.length}`}>
            {journeySteps.map((step, index) => <div className={`journey-step ${index === presentation.phase ? 'current' : index < presentation.phase ? 'complete' : ''}`} key={step} aria-current={index === presentation.phase ? 'step' : undefined}>
              <span>{index < presentation.phase ? <Check size={13} /> : `0${index + 1}`}</span><span>{step}</span>
            </div>)}
          </div>
        </div>
        <div className="journey-actions">
          <button className="journey-back" onClick={() => moveToPhase(presentation.phase - 1)} disabled={presentation.phase === 0}><ArrowLeft size={16} /> BACK</button>
          {presentation.phase === phases.length - 1
            ? <button className="journey-next" onClick={() => scrollTo('home')}><Check size={16} /> FINISH JOURNEY</button>
            : <button className="journey-next" onClick={() => moveToPhase(presentation.phase + 1)} disabled={!canContinue}>
              {!canContinue ? presentation.phase === 0 ? 'MAKE YOUR PICK' : 'ANSWER TO CONTINUE' : <>CONTINUE <ArrowRight size={16} /></>}
            </button>}
        </div>
      </div>}
    </main>

    <footer className="xp-footer"><span>PRIDE · DAHLIA RAVIKOVITCH</span><span>A FIVE-MINUTE POETRY EXPERIENCE</span><button onClick={() => scrollTo('home')}>BACK TO THE BEGINNING <ArrowUp /></button></footer>
  </div>
}

function ArrowUp() {
  return <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 13V3M4 7l4-4 4 4" stroke="currentColor" strokeWidth="1.3" /></svg>
}

export default App