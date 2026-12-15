import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowDown, ArrowLeft, ArrowRight, BookOpen, Check, ChevronDown, ChevronUp,
  Expand, Menu, Pause, Play, RotateCcw, X,
} from 'lucide-react'

const VIDEO_SOURCE = 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4'
const SEA_IMAGE = 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=2200&q=85'
const ROCK_IMAGE = 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=2200&q=85'
const COAST_IMAGE = 'https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=2200&q=85'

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

const sections = [
  {
    title: 'The first fracture', range: [0, 3],
    simple: 'The speaker begins with a surprising fact: rocks can break, and age is not the reason. They have endured heat and cold for a long time.',
    deeper: 'The poem immediately asks us to reconsider what looks permanent. A rock carries a history that its still surface does not reveal.',
    words: 'crack: a split or break · on account of: because of',
    emotion: 'People, too, can carry pressure for a long time without showing what it is doing to them.',
  },
  {
    title: 'The appearance of calm', range: [4, 7],
    simple: 'Time passes. Because the rocks do not move, their cracks remain out of sight. Their stillness can look like calmness and pride.',
    deeper: 'The “illusion” is important: what appears peaceful may only be something we cannot see clearly. Pride here suggests an outward dignity or composed appearance.',
    words: 'illusion: something that appears real but is not · hidden: kept out of sight',
    emotion: 'A composed face or quiet manner does not prove that someone feels no pain.',
  },
  {
    title: 'Waiting, surrounded by life', range: [8, 10],
    simple: 'The rocks wait while years pass. The force that will break them has not arrived yet.',
    deeper: 'The poem creates suspense without telling us what the breaking force will be. The waiting makes vulnerability feel inevitable, not visible.',
    words: 'shatter: break suddenly into pieces · wait: remain until something happens',
    emotion: 'A person may seem unchanged while difficult experiences are still gathering around them.',
  },
  {
    title: 'The restless sea', range: [11, 14],
    simple: 'Moss grows, seaweed moves, and the sea surges and retreats. Even amid all this motion, the rocks seem still.',
    deeper: 'The contrast between restless surroundings and unmoving rocks sharpens the gap between appearance and inner condition.',
    words: 'flourishes: grows well · motionless: not moving at all',
    emotion: 'Life keeps moving around people, while an observer may mistake silence for strength.',
  },
  {
    title: 'A small sea, an open wound', range: [15, 17],
    simple: 'A small sea repeatedly brushes against the rocks. Then, suddenly, one rock has an open wound.',
    deeper: 'The change arrives quietly and then becomes impossible to miss. The poem does not say the wound appeared from nowhere; it surprises us because the cracks were hidden.',
    words: 'rub up against: touch repeatedly · wound: an injury or opening',
    emotion: 'Pain can become visible after a long period in which others did not notice it.',
  },
  {
    title: 'The human turn', range: [18, 19],
    simple: 'The speaker repeats that a rock’s breaking surprises us, then makes the comparison explicit: people are even more vulnerable.',
    deeper: 'The final line transforms the natural image into a human reflection. If rocks can conceal cracks, people can conceal struggles too.',
    words: 'surprise: something unexpected · all the more so: even more true of',
    emotion: 'The ending invites empathy: do not assume that a person who looks strong is untouched by pain.',
  },
]

const themes = [
  ['Central Theme', 'Strength can conceal vulnerability. The poem moves from a rock’s hidden cracks to the unseen struggles people may carry.'],
  ['Human Vulnerability', 'The final comparison places people alongside the rocks: outward steadiness does not make anyone immune to pain.'],
  ['Hidden Emotional Pain', 'Cracks stay out of sight before the rock has an open wound. The image suggests that inner pain may remain unnoticed.'],
  ['Pride and Appearance', '“A kind of pride” names the composed appearance of the unmoving rocks, not proof that they cannot break.'],
  ['Nature Imagery', 'Heat, cold, moss, seaweed, and waves make the rock’s long exposure to its surroundings tangible.'],
  ['Symbolism', 'Rocks suggest people; cracks suggest vulnerabilities; the changing sea evokes forces that continue to surround life.'],
  ['Metaphor', 'The rock’s “open wound” gives a physical image to a sudden, visible break and invites a human reading.'],
  ['Personification', 'The rocks “lie,” “wait,” and hold “pride,” giving them human-like qualities that prepare the comparison.'],
]

const vocabulary = [
  ['Crack', 'A narrow split or break.', 'A hidden weakness in the rock, and an image of vulnerability.'],
  ['Calm', 'Quiet, peaceful, or without disturbance.', 'The poem calls it an “illusion”: the rocks look at rest, but that appearance hides what is happening.'],
  ['Pride', 'A sense of dignity or self-respect.', 'Here it describes the rock’s still, self-contained appearance.'],
  ['Shatter', 'To break suddenly into pieces.', 'The word makes the rock’s possible breaking feel forceful, even as the poem delays it.'],
  ['Motionless', 'Not moving.', 'The rocks seem still even while seaweed and water move around them.'],
  ['Flourishes', 'Grows or develops well.', 'Moss flourishing shows life continuing on the rock’s surface.'],
  ['Vulnerability', 'The possibility of being hurt or affected.', 'The poem connects hidden cracks in rocks with the struggles people may conceal.'],
  ['Surprise', 'A feeling caused by something unexpected.', 'The breaking seems sudden to an observer because the earlier cracks were hidden.'],
]

const quiz = [
  { question: 'Who wrote “Pride”?', options: ['Dahlia Ravikovitch', 'Emily Dickinson', 'Maya Angelou', 'Sylvia Plath'], answer: 0 },
  { question: 'What central idea does the poem develop?', options: ['Nature is always peaceful', 'Outward strength can hide vulnerability', 'Age is the only cause of change', 'Pride prevents all pain'], answer: 1 },
  { question: 'What do the rocks primarily suggest?', options: ['A distant landscape', 'People who seem strong and still', 'A passing season', 'The speaker’s home'], answer: 1 },
  { question: 'What do the cracks suggest in the human comparison?', options: ['Hidden vulnerabilities and pain', 'A change in the weather', 'A lack of time', 'A kind of celebration'], answer: 0 },
  { question: 'What does “All the more so, people” emphasize?', options: ['People never change', 'People are even more capable of hidden vulnerability', 'People are stronger than rocks in every way', 'The sea has stopped moving'], answer: 1 },
]

const navigation = [
  ['Home', 'home'], ['About Poet', 'about'], ['The Poem', 'poem'], ['Explanation', 'explanation'],
  ['Visual Story', 'story'], ['Literary Analysis', 'analysis'], ['Quiz', 'quiz'],
  ['Reflection', 'reflection'], ['Our Team', 'team'],
]

const storyScenes = [
  { number: '01', title: 'A silent presence', copy: 'A massive rock stands beside the ocean, apparently untouched.', image: ROCK_IMAGE, className: 'scene-rock' },
  { number: '02', title: 'Years pass', copy: 'Heat, cold, and weather move through years of stillness.', image: COAST_IMAGE, className: 'scene-years' },
  { number: '03', title: 'The restless edge', copy: 'Waves keep arriving, breaking, and drawing back.', image: SEA_IMAGE, className: 'scene-waves' },
  { number: '04', title: 'What stays hidden', copy: 'Tiny fractures exist beneath a surface that appears calm.', image: ROCK_IMAGE, className: 'scene-hidden' },
  { number: '05', title: 'The sudden wound', copy: 'At last, the crack can no longer be mistaken for stillness.', image: COAST_IMAGE, className: 'scene-crack' },
  { number: '06', title: 'From stone to self', copy: 'The image gives way to a human presence: the poem’s true subject.', image: SEA_IMAGE, className: 'scene-human' },
]

function highlightLine(line) {
  const parts = line.split(/(crack\w*|calm|pride|shatter\w*|motionless|flourish\w*|surprise|wound|people)/gi)
  return parts.map((part, index) => /^(crack\w*|calm|pride|shatter\w*|motionless|flourish\w*|surprise|wound|people)$/i.test(part)
    ? <span className="poem-highlight" key={`${part}-${index}`}>{part}</span>
    : part)
}

function SectionHeading({ eyebrow, title, note }) {
  return <div className="section-heading">
    <span className="eyebrow">{eyebrow}</span>
    <h2>{title}</h2>
    {note && <p>{note}</p>}
  </div>
}

function App() {
  const reduceMotion = useReducedMotion()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [readingMode, setReadingMode] = useState(false)
  const [openStanza, setOpenStanza] = useState(0)
  const [activeTheme, setActiveTheme] = useState(0)
  const [activeWord, setActiveWord] = useState(0)
  const [answers, setAnswers] = useState(Array(quiz.length).fill(null))
  const [questionIndex, setQuestionIndex] = useState(0)
  const [quizComplete, setQuizComplete] = useState(false)
  const [videoPlaying, setVideoPlaying] = useState(false)
  const [seminar, setSeminar] = useState(() => {
    try {
      const saved = localStorage.getItem('pride-seminar-details')
      return saved ? JSON.parse(saved) : {
        college: 'Your College Name', department: 'Department of Computer Science',
        title: 'Pride — Even Rocks Crack',
        members: [{ name: 'Group member name', role: 'Poet & context' }, { name: 'Group member name', role: 'Poem analysis' }, { name: 'Group member name', role: 'Visual storytelling' }],
      }
    } catch {
      return { college: 'Your College Name', department: 'Department of Computer Science', title: 'Pride — Even Rocks Crack', members: [{ name: 'Group member name', role: 'Presentation' }] }
    }
  })
  const videoRef = useRef(null)

  useEffect(() => {
    localStorage.setItem('pride-seminar-details', JSON.stringify(seminar))
  }, [seminar])

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setReadingMode(false)
        setMobileOpen(false)
      }
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [])

  const scrollTo = (id) => {
    setMobileOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' })
  }

  const setSeminarField = (field, value) => setSeminar((current) => ({ ...current, [field]: value }))
  const updateMember = (index, field, value) => setSeminar((current) => ({
    ...current,
    members: current.members.map((member, memberIndex) => memberIndex === index ? { ...member, [field]: value } : member),
  }))
  const score = answers.reduce((total, answer, index) => total + (answer === quiz[index].answer ? 1 : 0), 0)

  const toggleVideo = async () => {
    if (!videoRef.current) return
    if (videoRef.current.paused) {
      try {
        await videoRef.current.play()
        setVideoPlaying(true)
      } catch {
        setVideoPlaying(false)
      }
    } else {
      videoRef.current.pause()
      setVideoPlaying(false)
    }
  }

  const toggleFullscreen = () => {
    if (!videoRef.current) return
    if (document.fullscreenElement) document.exitFullscreen()
    else videoRef.current.requestFullscreen?.()
  }

  return <>
    <header className="topbar">
      <a className="brand" href="#home" onClick={(event) => { event.preventDefault(); scrollTo('home') }} aria-label="Pride, home">
        <span className="brand-mark">P.</span><span>FIELD NOTES <i> / </i> 01</span>
      </a>
      <nav className="desktop-nav" aria-label="Main navigation">
        {navigation.map(([label, id]) => <a href={`#${id}`} key={id} onClick={(event) => { event.preventDefault(); scrollTo(id) }}>{label}</a>)}
      </nav>
      <button className="menu-toggle" aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={mobileOpen} onClick={() => setMobileOpen(!mobileOpen)}>
        {mobileOpen ? <X size={20} /> : <Menu size={20} />}
      </button>
      <AnimatePresence>{mobileOpen && <motion.nav className="mobile-nav" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} aria-label="Mobile navigation">
        {navigation.map(([label, id]) => <a href={`#${id}`} key={id} onClick={(event) => { event.preventDefault(); scrollTo(id) }}>{label}<ArrowRight size={14} /></a>)}
      </motion.nav>}</AnimatePresence>
    </header>

    <main>
      <section id="home" className="hero">
        <div className="hero-image" />
        <div className="hero-shade" />
        <div className="grain" />
        <div className="hero-meta"><span>AN INTERACTIVE POETRY EXHIBITION</span><span>ENGLISH LITERATURE · 01 / 08</span></div>
        <motion.div className="hero-copy" initial={reduceMotion ? false : { opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, delay: 0.2 }}>
          <span className="hero-kicker">DAHLIA RAVIKOVITCH</span>
          <h1>PRIDE</h1>
          <p className="hero-subtitle">EVEN ROCKS CRACK</p>
          <div className="hero-rule" />
          <p className="hero-byline">A poem by Dahlia Ravikovitch</p>
          <p className="hero-deck">Even the strongest appearances can hide<br className="desktop-break" /> unexpected vulnerability.</p>
          <button className="enter-button" onClick={() => scrollTo('poem')}><span>ENTER THE POEM</span><ArrowDown size={16} /></button>
        </motion.div>
        <div className="hero-caption"><span>01</span><span>THE SEA KEEPS ITS OWN TIME</span></div>
        <div className="hero-scroll-line" />
      </section>

      <section id="about" className="about section-pad">
        <div className="about-side"><span className="vertical-label">THE POET · 01</span><div className="about-image" role="img" aria-label="Dark coastal water" /></div>
        <div className="about-content">
          <span className="eyebrow">A VOICE THAT LISTENS INWARD</span>
          <h2>Dahlia<br /><em>Ravikovitch</em></h2>
          <p className="about-lede">A significant voice in Hebrew modern literature, whose poetry made room for a fiercely attentive inner life.</p>
          <div className="about-rule" />
          <p>Dahlia Ravikovitch was a famous Israeli poet and translator. Her groundbreaking feminist poetry earned recognition, and her language, inner life, and extreme sensitivity contributed to her literary significance.</p>
          <div className="poet-facts">
            <div><strong>1998</strong><span>Israel Prize<br />for poetry</span></div>
            <div><strong>HEBREW</strong><span>Modern literature<br />significant poet</span></div>
            <div><strong>POET +</strong><span>Translator<br />and feminist voice</span></div>
          </div>
          <span className="source-note">BIOGRAPHICAL NOTES · TEXTBOOK INFORMATION</span>
        </div>
      </section>

      <section id="poem" className="poem-section section-pad">
        <div className="poem-heading">
          <div><span className="eyebrow">THE ORIGINAL POEM · 02</span><h2>Read slowly.</h2><p>Let the stillness hold for a moment.</p></div>
          <button className="text-action" onClick={() => setReadingMode(true)}><BookOpen size={16} /> DISTRACTION-FREE READING</button>
        </div>
        <div className="poem-layout">
          <aside className="poem-margin"><span>PRIDE</span><span>DAHLIA RAVIKOVITCH</span><span>01 — 20</span></aside>
          <div className="poem-lines" aria-label="Pride by Dahlia Ravikovitch">
            {poemLines.map((line, index) => <motion.p className="poem-line" key={line} initial={reduceMotion ? false : { opacity: 0.15, x: -12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.7 }} transition={{ duration: 0.55, delay: Math.min((index % 4) * 0.045, 0.15) }}>
              <span className="line-number">{String(index + 1).padStart(2, '0')}</span><span>{highlightLine(line)}</span>
            </motion.p>)}
          </div>
          <aside className="poem-side-note">“The cracks stay hidden.”<span>— A NOTE ON APPEARANCE</span></aside>
        </div>
        <div className="poem-endnote"><span>THE END OF THE POEM</span><span>AND THE BEGINNING OF A QUESTION <ArrowDown size={13} /></span></div>
      </section>

      <section id="explanation" className="explanation section-pad">
        <SectionHeading eyebrow="A CLOSE READING · 03" title="Understand Every Line" note="Move through the poem in six moments. Each one opens another way into its image." />
        <div className="stanza-list">
          {sections.map((section, index) => <article className={`stanza ${openStanza === index ? 'is-open' : ''}`} key={section.title}>
            <button className="stanza-trigger" aria-expanded={openStanza === index} onClick={() => setOpenStanza(openStanza === index ? -1 : index)}>
              <span className="stanza-index">0{index + 1}</span><span className="stanza-title">{section.title}</span><span className="stanza-preview">LINES {String(section.range[0] + 1).padStart(2, '0')}–{String(section.range[1] + 1).padStart(2, '0')}</span>{openStanza === index ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </button>
            <AnimatePresence initial={false}>{openStanza === index && <motion.div className="stanza-content" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.32 }}>
              <div className="stanza-original">{poemLines.slice(section.range[0], section.range[1] + 1).map((line) => <p key={line}>{line}</p>)}</div>
              <div className="stanza-reading">
                <div><span className="micro-label">IN PLAIN ENGLISH</span><p>{section.simple}</p></div>
                <div><span className="micro-label">LOOK CLOSER</span><p>{section.deeper}</p></div>
                <div><span className="micro-label">WORDS TO KEEP</span><p>{section.words}</p></div>
                <div><span className="micro-label">THE HUMAN ECHO</span><p>{section.emotion}</p></div>
              </div>
            </motion.div>}</AnimatePresence>
          </article>)}
        </div>
      </section>

      <section id="story" className="story-section">
        <div className="story-intro section-pad"><span className="eyebrow">A VISUAL READING · 04</span><h2>FROM ROCKS TO<br /><em>HUMAN EMOTIONS</em></h2><p>Follow the poem’s movement: from apparent stillness to the wound we could not see.</p><span className="story-count">SIX SCENES · ONE TRANSFORMATION</span></div>
        <div className="story-sequence">
          {storyScenes.map((scene, index) => <motion.article className={`story-scene ${scene.className}`} key={scene.number} style={{ backgroundImage: `linear-gradient(90deg, rgba(10,15,17,.83), rgba(10,15,17,.12)), url("${scene.image}")` }} initial={reduceMotion ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.7 }}>
            <span className="scene-number">{scene.number} <i>/ 06</i></span>
            {scene.className === 'scene-human' && <div className="human-silhouette" aria-hidden="true"><span /></div>}
            <div className="scene-copy"><span className="micro-label">{index < 3 ? 'THE ROCK' : index < 5 ? 'THE REVEAL' : 'THE TURN'}</span><h3>{scene.title}</h3><p>{scene.copy}</p></div>
            <span className="scene-horizon" />
          </motion.article>)}
        </div>
        <div className="story-final"><span>07 / 07 · THE HUMAN ECHO</span><p>All the more so,<br /><em>people.</em></p><span className="final-rule" /></div>
      </section>

      <section id="analysis" className="analysis-section section-pad">
        <SectionHeading eyebrow="TOOLS FOR SEEING · 05" title="The language beneath" note="A small field guide to the poem’s images, ideas, and choices." />
        <div className="analysis-grid">
          <div className="theme-list" role="tablist" aria-label="Themes and literary devices">
            {themes.map(([title], index) => <button className={activeTheme === index ? 'theme-tab active' : 'theme-tab'} key={title} role="tab" aria-selected={activeTheme === index} onClick={() => setActiveTheme(index)}><span>0{index + 1}</span>{title}<ArrowRight size={15} /></button>)}
          </div>
          <motion.div className="theme-detail" key={activeTheme} role="tabpanel" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
            <span className="eyebrow">READING NOTE · 0{activeTheme + 1}</span><h3>{themes[activeTheme][0]}</h3><p>{themes[activeTheme][1]}</p>
            <div className="reading-connections"><span>ROCKS <i>→</i> PEOPLE</span><span>CRACKS <i>→</i> VULNERABILITY</span><span>STILLNESS <i>→</i> APPEARANCE</span></div>
          </motion.div>
        </div>
        <div className="word-explorer">
          <div className="word-header"><span className="eyebrow">THE WORD EXPLORER</span><h3>Words with weight.</h3><p>Select a word to follow it into the poem.</p></div>
          <div className="word-panel">
            <div className="word-list" role="tablist" aria-label="Explore poem vocabulary">{vocabulary.map(([word], index) => <button key={word} role="tab" aria-selected={activeWord === index} className={activeWord === index ? 'word-chip active' : 'word-chip'} onClick={() => setActiveWord(index)}>{word}<ArrowRight size={13} /></button>)}</div>
            <motion.div className="word-definition" key={activeWord} role="tabpanel" initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }}>
              <span className="micro-label">A WORD IN CONTEXT</span><h4>{vocabulary[activeWord][0]}</h4><p>{vocabulary[activeWord][1]}</p><p className="word-context">{vocabulary[activeWord][2]}</p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="film-section section-pad">
        <div className="film-heading"><div><span className="eyebrow">A TEMPORARY STUDY · 06</span><h2>WATCH THE POEM</h2></div><p>A moving image placeholder for the film your seminar will make its own.</p></div>
        <div className="film-frame">
          <video ref={videoRef} className="film-video" src={VIDEO_SOURCE} poster={SEA_IMAGE} playsInline preload="metadata" onPlay={() => setVideoPlaying(true)} onPause={() => setVideoPlaying(false)} aria-label="Temporary video placeholder for the poem film" />
          <div className="film-overlay"><span className="film-label">FIELD FILM · TEMPORARY PLACEHOLDER</span><button className="play-button" aria-label={videoPlaying ? 'Pause video' : 'Play video'} onClick={toggleVideo}>{videoPlaying ? <Pause size={21} fill="currentColor" /> : <Play size={21} fill="currentColor" />}</button><span className="film-caption">A VISUAL STUDY OF STILLNESS & PRESSURE</span></div>
          <button className="fullscreen-button" aria-label="Toggle fullscreen video" onClick={toggleFullscreen}><Expand size={17} /></button>
          <span className="film-bottom"><span>REPLACE WITH YOUR OWN FILM</span><span>HTML5 VIDEO</span></span>
        </div>
        <p className="film-description">A temporary sample clip marks the place for your group’s cinematic interpretation. Replace the <code>VIDEO_SOURCE</code> in <code>src/App.jsx</code> with your own video file when it is ready.</p>
      </section>

      <section id="quiz" className="quiz-section section-pad">
        <div className="quiz-aside"><span className="eyebrow">CHECK YOUR READING · 07</span><h2>What stays<br /><em>with you?</em></h2><p>Five questions. Take your time; the poem will wait.</p><div className="quiz-mark">01—05</div></div>
        <div className="quiz-card">
          {!quizComplete ? <>
            <div className="quiz-progress"><span>QUESTION 0{questionIndex + 1} <i>/ 05</i></span><div className="progress-track"><span style={{ width: `${((questionIndex + 1) / quiz.length) * 100}%` }} /></div></div>
            <AnimatePresence mode="wait"><motion.div key={questionIndex} className="question-body" initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -14 }} transition={{ duration: 0.22 }}>
              <h3>{quiz[questionIndex].question}</h3>
              <div className="answer-list">{quiz[questionIndex].options.map((option, index) => {
                const selected = answers[questionIndex] === index
                const correct = quiz[questionIndex].answer === index
                const revealed = answers[questionIndex] !== null
                return <button key={option} className={`answer-option ${selected ? (correct ? 'correct' : 'incorrect') : ''} ${revealed && correct ? 'show-correct' : ''}`} onClick={() => setAnswers((current) => current.map((answer, answerIndex) => answerIndex === questionIndex ? index : answer))} aria-pressed={selected}>
                  <span className="answer-letter">{String.fromCharCode(65 + index)}</span><span>{option}</span>{selected && (correct ? <Check size={17} /> : <X size={17} />)}{!selected && revealed && correct && <Check size={17} />}
                </button>
              })}</div>
              {answers[questionIndex] !== null && <p className={answers[questionIndex] === quiz[questionIndex].answer ? 'answer-feedback right' : 'answer-feedback wrong'}>{answers[questionIndex] === quiz[questionIndex].answer ? 'Yes. That reading follows the poem.' : `Not quite. The answer is ${quiz[questionIndex].options[quiz[questionIndex].answer]}.`}</p>}
            </motion.div></AnimatePresence>
            <div className="quiz-controls"><button className="quiz-prev" disabled={questionIndex === 0} onClick={() => setQuestionIndex(questionIndex - 1)}><ArrowLeft size={15} /> PREVIOUS</button>{questionIndex < quiz.length - 1 ? <button className="quiz-next" onClick={() => setQuestionIndex(questionIndex + 1)}>NEXT <ArrowRight size={15} /></button> : <button className="quiz-next" onClick={() => setQuizComplete(true)}>SEE RESULT <ArrowRight size={15} /></button>}</div>
          </> : <motion.div className="quiz-result" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
            <span className="eyebrow">YOUR READING, REFLECTED</span><div className="score-number">{score}<span> / 5</span></div><h3>{score === 5 ? 'Nothing slipped past you.' : score >= 3 ? 'You read between the lines.' : 'There is more to uncover.'}</h3><p>The strongest answer is not always the loudest one. Keep the final line close.</p><button className="text-action" onClick={() => { setAnswers(Array(quiz.length).fill(null)); setQuestionIndex(0); setQuizComplete(false) }}><RotateCcw size={15} /> TRY AGAIN</button>
          </motion.div>}
        </div>
      </section>

      <section id="reflection" className="reflection-section">
        <div className="reflection-image" />
        <div className="reflection-shade" />
        <div className="reflection-content section-pad"><span className="eyebrow">THE LAST WORD · 08</span><h2>THE MESSAGE<br />BEHIND THE <em>CRACKS</em></h2><p>Sometimes the people who appear strongest are carrying struggles that nobody can see. Just as rocks may hide their cracks for years, human beings may hide their vulnerabilities behind a calm appearance. The poem reminds us that everyone can experience unexpected pain.</p><span className="reflection-quote">“All the more so, people.”</span></div>
        <span className="reflection-coordinate">A THOUGHT TO CARRY WITH YOU</span>
      </section>

      <section id="team" className="team-section section-pad">
        <div className="team-heading"><div><span className="eyebrow">THE PEOPLE BEHIND THIS READING</span><h2>Our seminar.</h2></div><span className="editable-note">EDIT ANY FIELD TO PERSONALIZE</span></div>
        <div className="seminar-title-field"><span className="micro-label">SEMINAR TITLE</span><input aria-label="Seminar title" value={seminar.title} onChange={(event) => setSeminarField('title', event.target.value)} /></div>
        <div className="seminar-meta">
          <label><span className="micro-label">COLLEGE NAME</span><input value={seminar.college} aria-label="College name" onChange={(event) => setSeminarField('college', event.target.value)} /></label>
          <label><span className="micro-label">DEPARTMENT</span><input value={seminar.department} aria-label="Department" onChange={(event) => setSeminarField('department', event.target.value)} /></label>
        </div>
        <div className="members-heading"><span className="micro-label">GROUP MEMBERS & PRESENTATION ROLES</span><button className="add-member" onClick={() => setSeminar((current) => ({ ...current, members: [...current.members, { name: 'Group member name', role: 'Presentation role' }] }))}>+ ADD MEMBER</button></div>
        <div className="member-list">{seminar.members.map((member, index) => <div className="member-row" key={index}><span className="member-index">0{index + 1}</span><input aria-label={`Group member ${index + 1} name`} value={member.name} onChange={(event) => updateMember(index, 'name', event.target.value)} /><input aria-label={`Group member ${index + 1} role`} value={member.role} onChange={(event) => updateMember(index, 'role', event.target.value)} /><button className="remove-member" aria-label={`Remove group member ${index + 1}`} onClick={() => setSeminar((current) => ({ ...current, members: current.members.filter((_, memberIndex) => memberIndex !== index) }))}><X size={15} /></button></div>)}</div>
        <div className="saved-note"><span className="saved-dot" /> SAVED IN THIS BROWSER</div>
      </section>
    </main>

    <footer className="footer"><a className="footer-brand" href="#home" onClick={(event) => { event.preventDefault(); scrollTo('home') }}>PRIDE<span> — EVEN ROCKS CRACK</span></a><span>DAHLIA RAVIKOVITCH · A POETRY EXHIBITION</span><button onClick={() => scrollTo('home')}>BACK TO THE BEGINNING <ArrowUpIcon /></button></footer>

    <AnimatePresence>{readingMode && <motion.div className="reading-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} role="dialog" aria-modal="true" aria-label="Distraction-free poem reading">
      <button className="reading-close" onClick={() => setReadingMode(false)} aria-label="Close reading mode"><X size={20} /></button>
      <div className="reading-meta"><span>PRIDE</span><span>DAHLIA RAVIKOVITCH</span></div>
      <div className="reading-poem">{poemLines.map((line, index) => <motion.p key={line} initial={reduceMotion ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(index * 0.035, 0.6) }}>{highlightLine(line)}</motion.p>)}</div>
      <span className="reading-hint">PRESS ESC TO RETURN</span>
    </motion.div>}</AnimatePresence>
  </>
}

function ArrowUpIcon() {
  return <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 13V3M4 7l4-4 4 4" stroke="currentColor" strokeWidth="1.3" /></svg>
}

export default App