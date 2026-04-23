import axios from 'axios'

const BASE_URL = 'https://pokeapi.co/api/v2'

export interface PokemonData {
    id: number
    name: string
    types: { type: { name: string } }[]
    stats: { base_stat: number; stat: { name: string } }[]
    sprites: { front_default: string }
}

export const getPokemon = async (id: number): Promise<PokemonData> => {
    const response = await axios.get(`${BASE_URL}/pokemon/${id}`)
    return response.data
}

export const getPokemonList = async (limit: number = 151, offset: number = 0): Promise<{ name: string; url: string }[]> => {
    const response = await axios.get(`${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`)
    return response.data.results
}
