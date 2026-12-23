import { useEffect, useMemo, useState, type FormEvent } from 'react'
import {
  Activity, CalendarDays, ChartNoAxesCombined, CircleHelp, Dumbbell,
  Home, Languages, Menu, Moon, Plus, Settings, Sun, Target, Trash2,
  Trophy, UserRound, X, CheckCircle2, Clock3, Sparkles
} from 'lucide-react'
import { db, getProfile, saveProfile, type Profile, type Training } from './db'
import { cloudStatus } from './supabase'

type Tab = 'Inici' | 'Entrenament' | 'Calendari' | 'Progrés' | 'Biblioteca' | 'Coach' | 'Perfil'

const exercises = [
  { name: 'Mobilitat dinàmica', sport: 'General', area: 'Escalfament', detail: 'Moviments controlats de turmells, malucs, espatlles i tronc.' },
  { name: 'Equilibri a una cama', sport: 'General', area: 'Control corporal', detail: 'Mantén una postura estable i canvia de cama. Fes-ho prop d’un suport.' },
  { name: 'Desplaçaments laterals', sport: 'Esports d’equip', area: 'Agilitat', detail: 'Desplaça’t lateralment amb passos curts i controlats.' },
  { name: 'Conducció de pilota', sport: 'Hoquei patins', area: 'Tècnica', detail: 'Practica el control de la pilota a velocitat còmoda i amb espai lliure.' },
  { name: 'Passades a una paret', sport: 'Hoquei patins', area: 'Tècnica', detail: 'Treballa la precisió i el control de la recepció amb intensitat moderada.' },
  { name: 'Canvis de direcció', sport: 'General', area: 'Coordinació', detail: 'Canvia de direcció de manera progressiva, mantenint el control.' },
  { name: 'Tornada a la calma', sport: 'General', area: 'Recuperació', detail: 'Camina suaument i fes respiracions tranquil·les. Evita forçar estiraments.' }
]

const emptyTraining = (): Training => ({
  title: '', sport: 'Hoquei patins', date: new Date().toISOString().slice(0, 10),
  duration: 45, notes: '', completed: false
})

export default function App() {
  const [profile, setProfile] = useState<Profile>(getProfile)
  const [tab, setTab] = useState<Tab>('Inici')
  const [trainings, setTrainings] = useState<Training[]>([])
  const [form, setForm] = useState(false)
  const [draft, setDraft] = useState<Training>(emptyTraining())
  const [notice, setNotice] = useState('')
  const [coachQuestion, setCoachQuestion] = useState('')
  const [coachAnswer, setCoachAnswer] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    document.documentElement.dataset.theme = profile.theme
    document.documentElement.lang = profile.language
    saveProfile(profile)
  }, [profile])

  useEffect(() => {
    db.trainings.orderBy('date').reverse().toArray().then(setTrainings)
  }, [])

  const completed = useMemo(() => trainings.filter(t => t.completed).length, [trainings])
  const minutes = useMemo(() => trainings.filter(t => t.completed).reduce((sum, t) => sum + t.duration, 0), [trainings])
  const today = new Date().toISOString().slice(0, 10)

  async function refreshTrainings() {
    setTrainings(await db.trainings.orderBy('date').reverse().toArray())
  }

  async function addTraining(event: FormEvent) {
    event.preventDefault()
    if (!draft.title.trim()) return
    await db.trainings.add(draft)
    setDraft(emptyTraining())
    setForm(false)
    setNotice('Entrenament desat en aquest dispositiu.')
    await refreshTrainings()
  }

  async function toggleTraining(item: Training) {
    if (!item.id) return
    await db.trainings.update(item.id, { completed: !item.completed })
    await refreshTrainings()
  }

  async function deleteTraining(id?: number) {
    if (!id) return
    await db.trainings.delete(id)
    await refreshTrainings()
  }

  function askCoach(event: FormEvent) {
    event.preventDefault()
    const q = coachQuestion.toLowerCase()
    let answer = 'Et puc ajudar a organitzar una sessió equilibrada: escalfament suau, part tècnica o principal, pauses i tornada a la calma. Ajusta sempre la sessió al teu nivell i atura’t si notes dolor, mareig o malestar.'
    if (q.includes('hoquei') || q.includes('patins')) {
      answer = 'Per a hoquei patins, pots estructurar una sessió amb mobilitat, control i conducció de pilota, passades, desplaçaments i una tornada a la calma. Prioritza la tècnica i el control abans d’augmentar la dificultat.'
    } else if (q.includes('descans') || q.includes('recuper')) {
      answer = 'La recuperació forma part de l’entrenament. Alterna dies de càrrega amb dies suaus o de descans, dorm prou i escolta les sensacions del cos. No cal entrenar intensament cada dia.'
    } else if (q.includes('pla') || q.includes('setmana')) {
      answer = 'Per planificar la setmana, reparteix les sessions, deixa espai per recuperar-te i evita acumular moltes sessions intenses seguides. Puc ajudar-te a ordenar les activitats que introdueixis al calendari.'
    }
    setCoachAnswer(answer)
  }

  const nav: { name: Tab; icon: typeof Home }[] = [
    { name: 'Inici', icon: Home }, { name: 'Entrenament', icon: Dumbbell },
    { name: 'Calendari', icon: CalendarDays }, { name: 'Progrés', icon: ChartNoAxesCombined },
    { name: 'Biblioteca', icon: Activity }, { name: 'Coach', icon: Sparkles },
    { name: 'Perfil', icon: UserRound }
  ]

  const isCa = profile.language === 'ca'
  const t = (ca: string, en: string) => isCa ? ca : en

  return (
    <div className="app-shell">
      <header className="topbar">
        <button className="icon-button mobile-menu" aria-label="Obrir menú" onClick={() => setMenuOpen(!menuOpen)}><Menu /></button>
        <div className="brand-mark"><Activity size={21}/></div>
        <div className="brand-copy"><strong>SportAI</strong><span>{t('ENTRENADOR ESPORTIU','SPORTS COACH')}</span></div>
        <div className="topbar-right"><span className="online-dot"/> <span className="tiny-label">{t('Mode local','Local mode')}</span></div>
      </header>

      <div className="layout">
        <aside className={`sidebar ${menuOpen ? 'sidebar-open' : ''}`}>
          <div className="sidebar-heading">{t('ESPAI PERSONAL','PERSONAL SPACE')}</div>
          {nav.map(({ name, icon: Icon }) => (
            <button key={name} className={`nav-link ${tab === name ? 'active' : ''}`} onClick={() => { setTab(name); setMenuOpen(false) }}>
              <Icon size={18}/><span>{name === 'Inici' ? t('Inici','Home') : name === 'Entrenament' ? t('Entrenament','Training') : name === 'Calendari' ? t('Calendari','Calendar') : name === 'Progrés' ? t('Progrés','Progress') : name === 'Biblioteca' ? t('Biblioteca','Library') : name === 'Coach' ? 'SportAI Coach' : t('Perfil','Profile')}</span>
            </button>
          ))}
          <div className="sidebar-bottom"><div className="cloud-note"><span className="online-dot"/><span>{cloudStatus}</span></div><p>SPORTAI · v1.0</p></div>
        </aside>

        <main className="main-content">
          {notice && <div className="notice"><CheckCircle2 size={17}/>{notice}<button onClick={() => setNotice('')} aria-label="Tancar"><X size={15}/></button></div>}
          {tab === 'Inici' && <section>
            <div className="welcome-row"><div><p className="eyebrow">{t('TAULER PRINCIPAL','MAIN DASHBOARD')}</p><h1>{t('Hola','Hello')}{profile.name ? `, ${profile.name}` : ''}.</h1><p className="subheading">{t('Planifica, entrena i segueix la teva evolució.','Plan, train and track your progress.')}</p></div><div className="date-chip"><CalendarDays size={16}/>{new Date().toLocaleDateString(isCa ? 'ca-ES' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}</div></div>
            <div className="hero-card"><div className="hero-content"><span className="hero-tag"><Sparkles size={14}/> SPORTAI PERFORMANCE</span><h2>{t('El progrés comença amb un bon pla.','Progress starts with a good plan.')}</h2><p>{t('Organitza les sessions al teu ritme i registra els teus entrenaments.','Organise sessions at your pace and record your training.')}</p><button className="primary-button" onClick={() => { setTab('Entrenament'); setForm(true) }}><Plus size={17}/>{t('Crear entrenament','Create training')}</button></div><div className="hero-orbit"><div className="orbit-ring"/><div className="orbit-core"><Activity size={45}/></div><span className="orbit-dot dot-one"/><span className="orbit-dot dot-two"/></div></div>
            <div className="stats-grid"><Stat icon={Dumbbell} label={t('Sessions completades','Completed sessions')} value={String(completed).padStart(2,'0')} hint={t('Total registrat','Total recorded')}/><Stat icon={Clock3} label={t('Minuts entrenats','Training minutes')} value={String(minutes)} hint={t('Sessions completades','Completed sessions')}/><Stat icon={Target} label={t('Esport principal','Main sport')} value={profile.sport || '—'} hint={t('Al teu perfil','In your profile')}/></div>
            <div className="section-heading"><div><p className="eyebrow">{t('ACTIVITAT','ACTIVITY')}</p><h2>{t('Propers entrenaments','Upcoming training')}</h2></div><button className="text-button" onClick={() => setTab('Calendari')}>{t('Veure calendari','View calendar')} →</button></div>
            <TrainingList items={trainings.filter(x => !x.completed).slice(0,3)} onToggle={toggleTraining} onDelete={deleteTraining} empty={t('Encara no tens entrenaments. Crea la primera sessió.','No training sessions yet. Create your first session.')}/>
          </section>}

          {tab === 'Entrenament' && <section><PageTitle eyebrow={t('PLANIFICACIÓ ESPORTIVA','SPORTS PLANNING')} title={t('Entrenament','Training')} subtitle={t('Crea i gestiona les teves sessions.','Create and manage your sessions.')}/><div className="toolbar"><button className="primary-button" onClick={() => setForm(!form)}><Plus size={17}/>{t('Nova sessió','New session')}</button></div>{form && <form className="panel training-form" onSubmit={addTraining}><label>{t('Nom de la sessió','Session name')}<input required value={draft.title} onChange={e => setDraft({...draft,title:e.target.value})} placeholder={t('Ex. Tècnica i control','E.g. Technique and control')}/></label><div className="form-grid"><label>{t('Esport','Sport')}<input value={draft.sport} onChange={e => setDraft({...draft,sport:e.target.value})}/></label><label>{t('Data','Date')}<input type="date" value={draft.date} onChange={e => setDraft({...draft,date:e.target.value})}/></label><label>{t('Durada (minuts)','Duration (minutes)')}<input type="number" min="5" max="240" value={draft.duration} onChange={e => setDraft({...draft,duration:Number(e.target.value)})}/></label></div><label>{t('Notes','Notes')}<textarea value={draft.notes} onChange={e => setDraft({...draft,notes:e.target.value})} placeholder={t('Objectiu, contingut o observacions...','Goal, content or notes...')}/></label><div className="form-actions"><button type="button" className="secondary-button" onClick={() => setForm(false)}>{t('Cancel·lar','Cancel')}</button><button className="primary-button">{t('Desar sessió','Save session')}</button></div></form>}<TrainingList items={trainings} onToggle={toggleTraining} onDelete={deleteTraining} empty={t('No hi ha sessions. Crea la primera amb el botó superior.','No sessions yet. Create the first one above.')}/></section>}

          {tab === 'Calendari' && <section><PageTitle eyebrow={t('ORGANITZACIÓ','ORGANISATION')} title={t('Calendari','Calendar')} subtitle={t('Consulta les sessions ordenades per data.','View sessions ordered by date.')}/><div className="calendar-list">{trainings.length ? trainings.map(item => <div className="calendar-item" key={item.id}><div className="calendar-date"><strong>{new Date(`${item.date}T12:00:00`).getDate()}</strong><span>{new Date(`${item.date}T12:00:00`).toLocaleDateString(isCa ? 'ca-ES' : 'en-GB',{month:'short'})}</span></div><div className="calendar-info"><strong>{item.title}</strong><span>{item.sport} · {item.duration} min</span></div><span className={`status-pill ${item.completed ? 'done' : ''}`}>{item.completed ? t('Feta','Done') : t('Planificada','Planned')}</span></div>) : <EmptyState text={t('Quan creïs entrenaments, apareixeran aquí.','Your training sessions will appear here.')}/>}</div><p className="helper-text">{t('Les sessions es desen al dispositiu. La sincronització amb calendaris externs encara no està connectada.','Sessions are saved on this device. External calendar sync is not connected yet.')}</p></section>}

          {tab === 'Progrés' && <section><PageTitle eyebrow={t('SEGUIMENT','TRACKING')} title={t('El teu progrés','Your progress')} subtitle={t('Un resum basat en les sessions que has registrat.','A summary based on the sessions you have recorded.')}/><div className="stats-grid"><Stat icon={Trophy} label={t('Sessions completades','Completed sessions')} value={String(completed)} hint={t('Historial','History')}/><Stat icon={Clock3} label={t('Temps acumulat','Total time')} value={`${Math.floor(minutes/60)}h ${minutes%60}m`} hint={t('Temps registrat','Recorded time')}/><Stat icon={Activity} label={t('Sessions totals','Total sessions')} value={String(trainings.length)} hint={t('Planificades i fetes','Planned and completed')}/></div><div className="panel"><h3>{t('Historial recent','Recent history')}</h3><TrainingList items={trainings.slice(0,6)} onToggle={toggleTraining} onDelete={deleteTraining} empty={t('Encara no hi ha dades per mostrar.','There is no data to display yet.')}/></div><p className="helper-text">{t('Les estadístiques són descriptives i no constitueixen una avaluació mèdica o de rendiment professional.','Statistics are descriptive and are not a medical or professional performance assessment.')}</p></section>}

          {tab === 'Biblioteca' && <section><PageTitle eyebrow={t('RECURSOS','RESOURCES')} title={t('Biblioteca d’exercicis','Exercise library')} subtitle={t('Idees generals per estructurar sessions amb control i seguretat.','General ideas for structuring sessions with control and safety.')}/><div className="exercise-grid">{exercises.map(ex => <article className="exercise-card" key={ex.name}><div className="exercise-icon"><Activity/></div><span className="eyebrow">{ex.area.toUpperCase()}</span><h3>{ex.name}</h3><p>{ex.detail}</p><span className="exercise-sport">{ex.sport}</span></article>)}</div><p className="helper-text">{t('Aquesta biblioteca inicial conté descripcions textuals. Els vídeos i les imatges demostratives s’afegiran en una fase posterior.','This starter library contains text descriptions. Demonstration videos and images can be added in a later phase.')}</p></section>}

          {tab === 'Coach' && <section><PageTitle eyebrow="SPORTAI INTELLIGENCE" title="SportAI Coach" subtitle={t('Assistent esportiu local amb orientacions generals.','Local sports assistant with general guidance.')}/><div className="coach-panel"><div className="coach-avatar"><Sparkles size={25}/></div><div><strong>SportAI Coach</strong><p>{t('Motor local de demostració. No és una IA externa connectada.','Local demonstration engine. No external AI is connected.')}</p></div></div><form className="panel coach-form" onSubmit={askCoach}><label>{t('Què vols planificar o consultar?','What would you like to plan or ask?')}<textarea required value={coachQuestion} onChange={e => setCoachQuestion(e.target.value)} placeholder={t('Ex. Ajuda’m a estructurar una sessió de tècnica...','E.g. Help me structure a technique session...')}/></label><button className="primary-button"><Sparkles size={17}/>{t('Consultar coach','Ask coach')}</button>{coachAnswer && <div className="coach-answer"><strong>{t('Resposta del motor local','Local engine response')}</strong><p>{coachAnswer}</p></div>}</form><p className="helper-text">{t('La connexió amb un proveïdor d’IA extern és opcional i requereix configurar un servei compatible.','Connecting an external AI provider is optional and requires configuring a compatible service.')}</p></section>}

          {tab === 'Perfil' && <section><PageTitle eyebrow={t('CONFIGURACIÓ PERSONAL','PERSONAL SETTINGS')} title={t('El meu perfil','My profile')} subtitle={t('Personalitza SportAI. Les dades del perfil es desen en aquest navegador.','Customise SportAI. Profile data is saved in this browser.')}/><form className="panel profile-form" onSubmit={e => {e.preventDefault(); saveProfile(profile); setNotice(t('Perfil desat correctament.','Profile saved successfully.'))}}><label>{t('Nom o àlies','Name or nickname')}<input maxLength={40} value={profile.name} onChange={e => setProfile({...profile,name:e.target.value})} placeholder={t('Com et vols dir a SportAI?','How should SportAI address you?')}/></label><label>{t('Esport principal','Main sport')}<select value={profile.sport} onChange={e => setProfile({...profile,sport:e.target.value})}>{['Hoquei patins','Futbol','Bàsquet','Handbol','Ciclisme','Running','Natació','Tennis','Altres'].map(s => <option key={s}>{s}</option>)}</select></label><label>{t('Idioma / Language','Language / Idioma')}<select value={profile.language} onChange={e => setProfile({...profile,language:e.target.value as Profile['language']})}><option value="ca">Català</option><option value="en">English</option></select></label><div className="theme-picker"><span>{t('Aparença','Appearance')}</span><button type="button" className={profile.theme === 'dark' ? 'theme-choice selected' : 'theme-choice'} onClick={() => setProfile({...profile,theme:'dark'})}><Moon size={16}/>{t('Fosc','Dark')}</button><button type="button" className={profile.theme === 'light' ? 'theme-choice selected' : 'theme-choice'} onClick={() => setProfile({...profile,theme:'light'})}><Sun size={16}/>{t('Clar','Light')}</button></div><button className="primary-button"><CheckCircle2 size={17}/>{t('Desar perfil','Save profile')}</button></form><div className="panel integration-panel"><h3>{t('Connexions i serveis','Connections and services')}</h3><p>{cloudStatus}</p><p>{t('Per activar comptes i sincronització, consulta CONFIGURACIO.md.','To activate accounts and sync, see CONFIGURACIO.md.')}</p></div></section>}
        </main>
      </div>
      <footer className="mobile-nav">{nav.map(({name,icon:Icon}) => <button key={name} className={tab===name?'selected':''} onClick={() => setTab(name)} aria-label={name}><Icon size={19}/><span>{name}</span></button>)}</footer>
    </div>
  )
}

function PageTitle({eyebrow,title,subtitle}:{eyebrow:string;title:string;subtitle:string}) {
  return <div className="page-title"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="subheading">{subtitle}</p></div>
}

function Stat({icon:Icon,label,value,hint}:{icon:typeof Home;label:string;value:string;hint:string}) {
  return <div className="stat-card"><div className="stat-top"><span>{label}</span><Icon size={18}/></div><strong>{value}</strong><small>{hint}</small></div>
}

function EmptyState({text}:{text:string}) {
  return <div className="empty-state"><CircleHelp size={25}/><p>{text}</p></div>
}

function TrainingList({items,onToggle,onDelete,empty}:{items:Training[];onToggle:(t:Training)=>void;onDelete:(id?:number)=>void;empty:string}) {
  if (!items.length) return <EmptyState text={empty}/>
  return <div className="training-list">{items.map(item => <article className="training-row" key={item.id}><button className={`check-button ${item.completed?'checked':''}`} onClick={() => onToggle(item)} aria-label="Canviar estat"><CheckCircle2 size={18}/></button><div className="training-info"><strong>{item.title}</strong><span>{item.sport} · {item.date} · {item.duration} min</span>{item.notes && <small>{item.notes}</small>}</div><span className={`status-pill ${item.completed?'done':''}`}>{item.completed?'Feta':'Pendent'}</span><button className="delete-button" onClick={() => onDelete(item.id)} aria-label="Eliminar"><Trash2 size={16}/></button></article>)}</div>
}