import { OrbitControls, Stage, Environment, Float } from '@react-three/drei'
import { Suspense } from 'react'
import { Pokemon } from './Pokemon'
import { Placeholder } from './Placeholder'

export const Experience = () => {
    return (
        <>
            <OrbitControls
                makeDefault
                autoRotate
                autoRotateSpeed={0.8}
                minPolarAngle={0}
                maxPolarAngle={Math.PI / 1.9}
                enableZoom={true}
                enablePan={false}
            />

            {/* Dramatic Lighting Setup */}
            <ambientLight intensity={0.5} color="#4a4a4a" />
            <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={2} castShadow shadow-bias={-0.0001} color="#ffffff" />
            <pointLight position={[-10, -10, -10]} intensity={1} color="#00f3ff" />
            <pointLight position={[10, -10, 10]} intensity={1} color="#ff00ff" />

            <Float speed={2} rotationIntensity={0.2} floatIntensity={0.2} floatingRange={[-0.1, 0.1]} position={[0, 1.0, 0]}>
                <Stage intensity={0.5} environment="city" shadows={false} adjustCamera={3.5}>
                    <Suspense fallback={<Placeholder />}>
                        <Pokemon />
                    </Suspense>
                </Stage>
            </Float>

            <Environment preset="city" blur={0.8} background={false} />
        </>
    )
}
