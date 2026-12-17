import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Float, Environment } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function Book({
    position,
    rotation,
    color,
    title,
    scale = 1
}) {
    const group = useRef();

    useFrame((state) => {
        if (!group.current) return;

        group.current.rotation.y =
            rotation[1] + Math.sin(state.clock.elapsedTime * 0.5 + position[0]) * 0.06;
    });

    return (
        <group
            ref={group}
            position={position}
            rotation={rotation}
            scale={scale}
        >

            {/* Pages */}
            <mesh position={[0, 0, 0]}>
                <boxGeometry args={[1.35, 0.12, 1.9]} />
                <meshStandardMaterial color="#EDE5D4" roughness={0.9} />
            </mesh>

            {/* Front Cover */}
            <mesh position={[0, -0.075, 0]}>
                <boxGeometry args={[1.42, 0.045, 2]} />
                <meshStandardMaterial
                    color={color}
                    roughness={0.65}
                />
            </mesh>

            {/* Back Cover */}
            <mesh position={[0, 0.075, 0]}>
                <boxGeometry args={[1.42, 0.045, 2]} />
                <meshStandardMaterial
                    color={color}
                    roughness={0.65}
                />
            </mesh>

            {/* Spine */}
            <mesh position={[-0.72, 0, 0]}>
                <boxGeometry args={[0.08, 0.18, 2]} />
                <meshStandardMaterial
                    color={color}
                    roughness={0.6}
                />
            </mesh>

            {/* Decorative gold line */}
            <mesh position={[0, -0.101, 0]}>
                <boxGeometry args={[1.05, 0.004, 0.012]} />
                <meshStandardMaterial
                    color="#D6B77A"
                    metalness={0.5}
                    roughness={0.4}
                />
            </mesh>

        </group>
    );
}


function BookCollection() {

    const collection = useRef();

    useFrame((state) => {

        if (!collection.current) return;

        collection.current.rotation.y =
            THREE.MathUtils.lerp(
                collection.current.rotation.y,
                state.pointer.x * 0.16,
                0.035
            );

        collection.current.rotation.x =
            THREE.MathUtils.lerp(
                collection.current.rotation.x,
                -state.pointer.y * 0.08,
                0.035
            );

    });

    return (

        <group ref={collection}>

            {/* Main book */}
            <Float
                speed={1.2}
                rotationIntensity={0.12}
                floatIntensity={0.35}
            >
                <Book
                    position={[0, 0, 0]}
                    rotation={[0.15, -0.2, -0.12]}
                    color="#17283F"
                    scale={1.15}
                />
            </Float>


            {/* Left book */}
            <Float
                speed={1.5}
                rotationIntensity={0.15}
                floatIntensity={0.5}
            >
                <Book
                    position={[-1.25, -0.65, -0.5]}
                    rotation={[0.1, 0.3, 0.25]}
                    color="#B96F50"
                    scale={0.85}
                />
            </Float>


            {/* Right book */}
            <Float
                speed={1.1}
                rotationIntensity={0.15}
                floatIntensity={0.45}
            >
                <Book
                    position={[1.15, -0.45, -0.3]}
                    rotation={[-0.1, -0.35, -0.2]}
                    color="#D6B77A"
                    scale={0.9}
                />
            </Float>

        </group>

    );
}


function BookScene() {

    return (

        <div className="book-scene">

            <Canvas
                camera={{
                    position: [0, 0, 6],
                    fov: 42
                }}
                dpr={[1, 1.5]}
                gl={{
                    antialias: true,
                    alpha: true
                }}
            >

                <ambientLight intensity={1.4} />

                <directionalLight
                    position={[4, 5, 5]}
                    intensity={2.5}
                />

                <pointLight
                    position={[-4, 2, 3]}
                    intensity={1.5}
                    color="#D6B77A"
                />

                <BookCollection />

                <ContactShadows
                    position={[0, -2, 0]}
                    opacity={0.3}
                    scale={7}
                    blur={2.5}
                    far={4}
                />

                <Environment preset="studio" />

            </Canvas>

        </div>

    );

}

export default BookScene;