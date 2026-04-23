import { useStore } from '../../store/useStore'
import { useEffect, useState, useMemo } from 'react'
import { getPokemonList } from '../../utils/api'

const generations = [
  { id: 1, name: 'I', limit: 151, offset: 0 },
  { id: 2, name: 'II', limit: 100, offset: 151 },
  { id: 3, name: 'III', limit: 135, offset: 251 },
  { id: 4, name: 'IV', limit: 107, offset: 386 },
  { id: 5, name: 'V', limit: 156, offset: 493 },
  { id: 6, name: 'VI', limit: 72, offset: 649 },
  { id: 7, name: 'VII', limit: 88, offset: 721 },
  { id: 8, name: 'VIII', limit: 96, offset: 809 },
  { id: 9, name: 'IX', limit: 120, offset: 905 },
]

export const Sidebar = () => {
  const { currentId, setPokemonId, currentGeneration, setGeneration } = useStore()
  const [pokemonList, setPokemonList] = useState<{ name: string; url: string }[]>([])
  const [search, setSearch] = useState('')

  useEffect(() => {
    const gen = generations.find(g => g.id === currentGeneration) || generations[0]
    getPokemonList(gen.limit, gen.offset).then(setPokemonList)
  }, [currentGeneration])

  const filteredList = useMemo(() => {
    return pokemonList.filter(p => p.name.toLowerCase().includes(search.toLowerCase()))
  }, [pokemonList, search])

  return (
    <aside className="w-80 h-full bg-black/20 backdrop-blur-xl border-r border-white/5 flex flex-col relative z-20">
      {/* Header & Search */}
      <div className="p-6 pb-4 bg-gradient-to-b from-black/40 to-transparent z-10">
        <div className="mb-4">
          <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2 mb-4">
            <span className="text-neon-cyan">Pokédex</span>
            <span className="text-white/40 font-mono text-sm px-2 py-0.5 rounded-full border border-white/10">GEN {generations.find(g => g.id === currentGeneration)?.name}</span>
          </h2>

          {/* Generation Selector */}
          <div className="flex gap-2 overflow-x-auto pb-2 custom-scrollbar mb-2">
            {generations.map((gen) => (
              <button
                key={gen.id}
                onClick={() => setGeneration(gen.id)}
                className={`px-3 py-1 rounded-full text-xs font-mono font-bold transition-all whitespace-nowrap border ${currentGeneration === gen.id
                  ? 'bg-neon-cyan/20 border-neon-cyan text-neon-cyan shadow-[0_0_10px_rgba(0,243,255,0.2)]'
                  : 'bg-white/5 border-white/10 text-white/40 hover:bg-white/10 hover:text-white/80'
                  }`}
              >
                {gen.name}
              </button>
            ))}
          </div>
        </div>

        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <svg className="h-4 w-4 text-white/40 group-focus-within:text-neon-cyan transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <input
            type="text"
            placeholder="Search Pokemon..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-lg py-2 pl-10 pr-4 text-sm text-white placeholder-white/30 focus:outline-none focus:border-neon-cyan/50 focus:bg-white/10 transition-all"
          />
        </div>
      </div>

      {/* Pokemon List */}
      <div className="flex-1 overflow-y-auto px-3 pb-3 space-y-1 custom-scrollbar snap-y snap-mandatory">
        {filteredList.map((pokemon) => {
          const id = parseInt(pokemon.url.split('/').filter(Boolean).pop() || '0')

          return (
            <button
              key={id}
              onClick={() => setPokemonId(id)}
              className={`w-full group flex items-center px-3 py-2 rounded-lg transition-all duration-200 text-left border snap-start ${currentId === id
                ? 'bg-white/10 border-neon-cyan/30 shadow-[0_0_10px_rgba(0,243,255,0.1)]'
                : 'bg-transparent border-transparent text-white/60 hover:bg-white/5 hover:text-white'
                }`}
            >
              <span className={`text-xs font-mono font-bold mr-3 w-8 ${currentId === id ? 'text-neon-cyan' : 'text-white/20 group-hover:text-white/40'}`}>
                #{String(id).padStart(3, '0')}
              </span>
              <span className={`text-sm font-medium capitalize truncate ${currentId === id ? 'text-white' : ''}`}>
                {pokemon.name}
              </span>
              {currentId === id && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-neon-cyan shadow-[0_0_5px_rgba(0,243,255,0.8)]" />
              )}
            </button>
          )
        })}
      </div>
    </aside>
  )
}

