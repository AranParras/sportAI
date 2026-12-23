import { useState } from 'react'

type Tab = 'Inici' | 'Entrenament' | 'Calendari' | 'Progrés' | 'Perfil'

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('Inici')

  const tabs: Tab[] = [
    'Inici',
    'Entrenament',
    'Calendari',
    'Progrés',
    'Perfil',
  ]

  return (
    <main className="min-h-screen bg-slate-950 text-white p-6">
      <header className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold text-blue-400">SportAI</h1>
        <p className="text-slate-400 mt-2">
          El teu centre d'entrenament intel·ligent
        </p>
      </header>

      <nav className="max-w-5xl mx-auto flex flex-wrap gap-2 mt-8">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-3 rounded-xl ${
              activeTab === tab
                ? 'bg-blue-600 text-white'
                : 'bg-slate-800 text-slate-300'
            }`}
          >
            {tab}
          </button>
        ))}
      </nav>

      <section className="max-w-5xl mx-auto mt-8 bg-slate-900 rounded-2xl p-6">
        <h2 className="text-2xl font-semibold">{activeTab}</h2>
        <p className="text-slate-400 mt-3">
          Benvingut a SportAI. Aquesta és la base de la teva aplicació.
        </p>
      </section>
    </main>
  )
}
