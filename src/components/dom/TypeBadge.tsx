import { usePokemonColor } from '../../hooks/usePokemonColor'

export const TypeBadge = ({ type }: { type: string }) => {
    const color = usePokemonColor(type)

    return (
        <span
            className="px-4 py-1 rounded-full text-sm font-bold text-white uppercase tracking-wider shadow-sm"
            style={{ backgroundColor: color }}
        >
            {type}
        </span>
    )
}
