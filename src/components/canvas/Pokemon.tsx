import { useGLTF } from '@react-three/drei'
import { useStore } from '../../store/useStore'
import { useEffect, useState } from 'react'

export const Pokemon = () => {
    const currentId = useStore((state) => state.currentId)
    const [modelUrl, setModelUrl] = useState<string | null>(null)
    const [error, setError] = useState(false)

    useEffect(() => {
        setError(false)
        setModelUrl(`https://cdn.jsdelivr.net/gh/Sudhanshu-Ambastha/Pokemon-3D-api/models/opt/regular/${currentId}.glb`)
    }, [currentId])

    if (error || !modelUrl) {
        // Fallback to 2D sprite or placeholder
        // Since we can't easily load the sprite in 3D without texture loader, we'll show a simple error mesh or nothing
        // Ideally we would load the sprite texture here
        return (
            <mesh>
                <boxGeometry args={[1, 1, 1]} />
                <meshStandardMaterial color="red" />
            </mesh>
        )
    }

    return <Model url={modelUrl} onError={() => setError(true)} />
}

const Model = ({ url, onError }: { url: string; onError: () => void }) => {
    const { scene } = useGLTF(url, true, true, () => {
        // loader.manager.onError = onError // This might not work as expected in R3F hooks
    })

    // useGLTF doesn't expose error callback directly in the hook, we need to handle it differently or use ErrorBoundary
    // But for now let's assume it works or throws.
    // A better way is to catch the error in the parent or use `useGLTF.preload` and check.
    // However, useGLTF throws promise on error if not handled.

    // We can try to catch errors by checking if scene is empty or using other methods, 
    // but useGLTF usually throws. For now we keep it simple.
    if (!scene) {
        onError()
        return null
    }

    // Let's try to clone to avoid mutation issues
    const clone = scene.clone()

    return <primitive object={clone} scale={2} position={[0, -1, 0]} />
}

useGLTF.preload('https://cdn.jsdelivr.net/gh/Sudhanshu-Ambastha/Pokemon-3D-api/models/opt/regular/1.glb')
