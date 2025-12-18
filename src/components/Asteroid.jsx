import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';

const Asteroid = ({ id, position, onRemove, speed = 4 }) => {
    const ref = useRef();
    const texture = useTexture('textures/asteroids.png');
    const rotSpeed = useRef({
        x: Math.random() * 2 - 1,
        y: Math.random() * 2 - 1
    }).current;

    useFrame((state, delta) => {
        if (ref.current) {
            ref.current.position.z += speed * delta; 
            ref.current.rotation.x += rotSpeed.x * delta;
            ref.current.rotation.y += rotSpeed.y * delta;

            if (ref.current.position.z > 15) {
                onRemove(id);
            }
        }
    });

    return (
        <mesh ref={ref} position={position} userData={{ type: 'asteroid', id }}>
            <sphereGeometry args={[1, 16, 16]} />
            <meshStandardMaterial map={texture} />
        </mesh>
    );
};

export default Asteroid;
