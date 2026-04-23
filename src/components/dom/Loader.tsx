import { useProgress } from '@react-three/drei'

export const Loader = () => {
    const { progress } = useProgress()
    return (
        <div className={`absolute top-0 left-0 w-full h-full flex items-center justify-center bg-gray-900 z-50 transition-opacity duration-500 ${progress === 100 ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
            <div className="text-white text-2xl font-bold">
                Loading {progress.toFixed(0)}%
            </div>
        </div>
    )
}
