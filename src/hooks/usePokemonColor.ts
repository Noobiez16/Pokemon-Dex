import { TYPE_COLORS } from '../utils/constants'

export const usePokemonColor = (type?: string) => {
    return type ? TYPE_COLORS[type.toLowerCase()] || '#A8A77A' : '#A8A77A'
}
