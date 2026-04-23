import { create } from 'zustand'

interface PokemonState {
    currentId: number
    currentGeneration: number
    isLoading: boolean
    setIsLoading: (loading: boolean) => void
    nextPokemon: () => void
    prevPokemon: () => void
    setPokemonId: (id: number) => void
    setGeneration: (gen: number) => void
}

export const useStore = create<PokemonState>((set) => ({
    currentId: 1,
    currentGeneration: 1,
    isLoading: false,
    setIsLoading: (loading) => set({ isLoading: loading }),
    nextPokemon: () => set((state) => ({ currentId: Math.min(state.currentId + 1, 1025) })),
    prevPokemon: () => set((state) => ({ currentId: Math.max(state.currentId - 1, 1) })),
    setPokemonId: (id) => set({ currentId: Math.max(1, Math.min(id, 1025)) }),
    setGeneration: (gen) => set({ currentGeneration: gen }),
}))
