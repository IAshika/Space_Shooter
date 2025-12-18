import React, { useRef, useImperativeHandle, forwardRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';

const Spaceship = forwardRef(({ onShoot }, ref) => {
    const localRef = useRef();
    const texture = useTexture('textures/spaceship.png');

    // Expose the mesh to the parent
    useImperativeHandle(ref, () => localRef.current);

    // Controls state
    const keys = useRef({});

    // Handle key events
    React.useEffect(() => {
        const handleKeyDown = (e) => {
            keys.current[e.code] = true;
            if (e.code === 'Space') {
                if (localRef.current) {
                    onShoot(localRef.current.position.clone());
                }
            }
        };
        const handleKeyUp = (e) => (keys.current[e.code] = false);

        window.addEventListener('keydown', handleKeyDown);
        window.addEventListener('keyup', handleKeyUp);
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            window.removeEventListener('keyup', handleKeyUp);
        };
    }, [onShoot]);

    useFrame((state, delta) => {
        if (!localRef.current) return;

        const speed = 15 * delta;

        // Movement logic (X and Z axis for top-down view)
        if (keys.current['ArrowUp'] || keys.current['KeyW']) localRef.current.position.z -= speed;
        if (keys.current['ArrowDown'] || keys.current['KeyS']) localRef.current.position.z += speed;
        if (keys.current['ArrowLeft'] || keys.current['KeyA']) localRef.current.position.x -= speed;
        if (keys.current['ArrowRight'] || keys.current['KeyD']) localRef.current.position.x += speed;

        // Boundaries
        localRef.current.position.x = THREE.MathUtils.clamp(localRef.current.position.x, -25, 25);
        localRef.current.position.z = THREE.MathUtils.clamp(localRef.current.position.z, -10, 10);

        // Banking effect
        localRef.current.rotation.z = (keys.current['ArrowRight'] || keys.current['KeyD'] ? -0.5 : 0) + (keys.current['ArrowLeft'] || keys.current['KeyA'] ? 0.5 : 0);
    });

    return (
        <mesh ref={localRef} position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[3, 3]} />
            <meshStandardMaterial map={texture} transparent />
        </mesh>
    );
});

export default Spaceship;
