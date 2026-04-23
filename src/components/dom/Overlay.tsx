import { useStore } from '../../store/useStore'
import { StatsCard } from './StatsCard'
import { TypeBadge } from './TypeBadge'
import { useEffect, useState } from 'react'
import { getPokemon, PokemonData } from '../../utils/api'
import { usePokemonColor } from '../../hooks/usePokemonColor'


export const Overlay = () => {
    const { currentId, nextPokemon, prevPokemon, setIsLoading } = useStore()
    const [pokemon, setPokemon] = useState<PokemonData | null>(null)
    const color = usePokemonColor(pokemon?.types[0].type.name)

    useEffect(() => {
        const fetchData = async () => {
            setIsLoading(true)
            try {
                const data = await getPokemon(currentId)
                setPokemon(data)
            } catch (error) {
                console.error('Failed to fetch pokemon', error)
            } finally {
                setIsLoading(false)
            }
        }
        fetchData()
    }, [currentId, setIsLoading])

    if (!pokemon) return null

    return (
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none flex flex-col justify-between p-8 z-10">
            <header className="flex justify-between items-start">
                <div>
                    <h1 className="text-6xl font-bold text-white drop-shadow-lg capitalize" style={{ fontFamily: 'Inter, sans-serif' }}>
                        {pokemon.name}
                    </h1>
                    <div className="flex gap-2 mt-4">
                        {pokemon.types.map((t) => (
                            <TypeBadge key={t.type.name} type={t.type.name} />
                        ))}
                    </div>
                </div>
                <div className="text-white text-4xl font-bold opacity-50">
                    #{String(pokemon.id).padStart(3, '0')}
                </div>
            </header>

            <div className="flex justify-between items-end pointer-events-auto">
                <div className="flex gap-4">
                    <button
                        onClick={prevPokemon}
                        className="bg-white/10 backdrop-blur-md border border-white/20 text-white p-4 rounded-full hover:bg-white/20 transition-all disabled:opacity-50"
                        disabled={currentId === 1}
                    >
                        <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>
                    <button
                        onClick={nextPokemon}
                        className="bg-white/10 backdrop-blur-md border border-white/20 text-white p-4 rounded-full hover:bg-white/20 transition-all disabled:opacity-50"
                        disabled={currentId === 1025}
                    >
                        <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                </div>

                <StatsCard stats={pokemon.stats} color={color} />
            </div>
        </div>
    )
}
