import { useStore } from '../../store/useStore'
import { StatsCard } from './StatsCard'
import { TypeBadge } from './TypeBadge'
import { useEffect, useState } from 'react'
import { getPokemon, PokemonData } from '../../utils/api'
import { usePokemonColor } from '../../hooks/usePokemonColor'

export const PokemonDetails = () => {
    const { currentId, setIsLoading } = useStore()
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
        <div className="flex flex-col h-full justify-between text-white relative">
            <div className="flex justify-between items-start mb-4">
                <div>
                    <h1 className="text-4xl font-bold drop-shadow-[0_0_15px_rgba(255,255,255,0.3)] capitalize mb-2 tracking-tight" style={{ fontFamily: 'Inter, sans-serif' }}>
                        {pokemon.name}
                    </h1>
                    <div className="flex gap-2">
                        {pokemon.types.map((t) => (
                            <TypeBadge key={t.type.name} type={t.type.name} />
                        ))}
                    </div>
                </div>
                <div className="text-6xl font-bold opacity-5 tracking-tighter font-mono absolute right-0 top-[-10px] pointer-events-none select-none">
                    #{String(pokemon.id).padStart(3, '0')}
                </div>
            </div>

            <div className="mt-1 flex-1 overflow-hidden">
                <StatsCard stats={pokemon.stats} color={color} />
            </div>
        </div>
    )
}
