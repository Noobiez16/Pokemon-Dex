import { Canvas } from '@react-three/fiber'
import { Experience } from './canvas/Experience'
import { Sidebar } from './dom/Sidebar'
import { PokemonDetails } from './dom/PokemonDetails'
import { useStore } from '../store/useStore'
import { useEffect, useState } from 'react'
import { getPokemon } from '../utils/api'
import { usePokemonColor } from '../hooks/usePokemonColor'

export const Layout = () => {
    const { nextPokemon, prevPokemon, currentId } = useStore()
    const [type, setType] = useState<string | null>(null)

    useEffect(() => {
        getPokemon(currentId).then((data) => {
            if (data && data.types && data.types.length > 0) {
                setType(data.types[0].type.name)
            }
        })
    }, [currentId])

    const color = usePokemonColor(type || 'normal')

    return (
        <div className="flex w-full h-screen bg-obsidian overflow-hidden relative selection:bg-neon-cyan selection:text-obsidian transition-colors duration-1000" style={{
            background: `radial-gradient(circle at 50% 50%, ${color}20 0%, #1e1e1e 100%)`
        }}>
            {/* Background Gradients - Dynamic Aura */}
            <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full blur-[120px] pointer-events-none transition-colors duration-1000" style={{ backgroundColor: `${color}40` }} />
            <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full blur-[120px] pointer-events-none transition-colors duration-1000" style={{ backgroundColor: `${color}40` }} />

            {/* Left Sidebar - Pokedex List */}
            <Sidebar />

            {/* Right Main Content */}
            <main className="flex-1 flex items-center justify-center p-8 relative z-10">
                {/* 3D Card Container - Spatial Design */}
                <div className="w-full max-w-6xl h-[85vh] bg-white/5 backdrop-blur-2xl rounded-[2rem] border border-white/10 shadow-2xl flex flex-col overflow-hidden relative ring-1 ring-white/5 group transition-all duration-500" style={{
                    boxShadow: `0 0 50px -10px ${color}40`
                }}>

                    {/* Top: 3D View */}
                    <div className="flex-1 relative bg-gradient-to-b from-transparent to-black/40">
                        <Canvas shadows camera={{ position: [0, 0, 5], fov: 30 }} frameloop="demand">
                            <Experience />
                        </Canvas>

                        {/* Navigation Buttons Overlay */}
                        <div className="absolute inset-0 pointer-events-none flex items-center justify-between px-8">
                            <button
                                onClick={prevPokemon}
                                className="pointer-events-auto bg-black/40 backdrop-blur-md border border-white/10 text-white p-4 rounded-full hover:bg-white/10 transition-all duration-300 disabled:opacity-0 transform hover:scale-110 group/btn"
                                disabled={currentId === 1}
                            >
                                <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2.5" className="transition-colors" style={{ stroke: color }}>
                                    <path d="M15 19l-7-7 7-7" />
                                </svg>
                            </button>
                            <button
                                onClick={nextPokemon}
                                className="pointer-events-auto bg-black/40 backdrop-blur-md border border-white/10 text-white p-4 rounded-full hover:bg-white/10 transition-all duration-300 disabled:opacity-0 transform hover:scale-110 group/btn"
                                disabled={currentId === 1025}
                            >
                                <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2.5" className="transition-colors" style={{ stroke: color }}>
                                    <path d="M9 5l7 7-7 7" />
                                </svg>
                            </button>
                        </div>
                    </div>

                    {/* Bottom: Details & Stats */}
                    <div className="h-[40%] bg-black/60 backdrop-blur-xl border-t border-white/10 p-6 overflow-hidden relative z-20">
                        <PokemonDetails />
                    </div>
                </div>
            </main>
        </div>
    )
}
