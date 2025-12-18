import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

const Bullet = ({ id, position, onRemove }) => {
    const ref = useRef();

    useFrame((state, delta) => {
        if (ref.current) {
            ref.current.position.z -= 25 * delta; 

            if (ref.current.position.z < -20) {
                onRemove(id);
            }
        }
    });

    return (
        <mesh ref={ref} position={position} userData={{ type: 'bullet', id }}>
            <sphereGeometry args={[0.2, 8, 8]} />
            <meshStandardMaterial color="yellow" emissive="orange" emissiveIntensity={2} />
        </mesh>
    );
};

export default Bullet;
