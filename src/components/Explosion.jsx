import React, { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';

const Explosion = ({ id, position, onComplete, size = 1 }) => {
    const particles = useRef([]);
    const particleColors = ['#ff4d4d', '#ff9f43', '#feca57', '#ffffff']; 

    if (particles.current.length === 0) {
        const count = 20 * size; 
        for (let i = 0; i < count; i++) {
            const color = particleColors[Math.floor(Math.random() * particleColors.length)];
            particles.current.push({
                dir: [Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5],
                speed: (Math.random() * 8 + 4) * size, 
                pos: [0, 0, 0],
                color: color,
                scale: (Math.random() * 0.3 + 0.1) * size 
            });
        }
    }

    const groupRef = useRef();
    const timer = useRef(0);

    useFrame((state, delta) => {
        timer.current += delta;
        if (timer.current > 0.4 * size) { // Longer duration for bigger
            onComplete(id);
            return;
        }

        if (groupRef.current) {
            groupRef.current.children.forEach((child, i) => {
                const data = particles.current[i];
                child.position.x += data.dir[0] * data.speed * delta;
                child.position.y += data.dir[1] * data.speed * delta;
                child.position.z += data.dir[2] * data.speed * delta;
                child.scale.multiplyScalar(0.85); // Faster shrink
            });
        }
    });

    return (
        <group ref={groupRef} position={position}>
            {particles.current.map((p, i) => (
                <mesh key={i} scale={[p.scale, p.scale, p.scale]}>
                    <boxGeometry args={[1, 1, 1]} />
                    <meshBasicMaterial color={p.color} />
                </mesh>
            ))}
        </group>
    );
};

export default Explosion;
