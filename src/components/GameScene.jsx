import React, { useState, useRef, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Environment, Stars, useTexture } from '@react-three/drei';
import * as THREE from 'three';
import Spaceship from './Spaceship';
import Bullet from './Bullet';
import Asteroid from './Asteroid';
import Explosion from './Explosion';

import { playLaserSound, playExplosionSound, playMassiveExplosionSound } from '../utils/audio';

const GameScene = ({ setGameOver, setScore, gameOver, difficulty }) => {
    const [bullets, setBullets] = useState([]);
    const [asteroids, setAsteroids] = useState([]);
    const [explosions, setExplosions] = useState([]);

    const shipRef = useRef();
    const asteroidSpawnTimer = useRef(0);

    const getDifficultyParams = () => {
        switch (difficulty) {
            case 'Hard': return { spawnRate: 0.6, speed: 8 };
            case 'Medium': return { spawnRate: 1.0, speed: 5 };
            case 'Easy': default: return { spawnRate: 1.5, speed: 3 };
        }
    };
    const { spawnRate, speed } = getDifficultyParams();

    const bgTexture = useTexture('textures/spacebackground.jpg');
    const { scene } = useThree();
    useEffect(() => {
        scene.background = bgTexture;
    }, [bgTexture, scene]);

    const handleShoot = (position) => {
        if (gameOver) return;
        playLaserSound();
        const id = Date.now() + Math.random();
        // Offset bullet start position slightly forward
        const spawnPos = [position.x, 0, position.z - 1.5];
        setBullets((prev) => [...prev, { id, position: spawnPos }]);
    };

    const removeBullet = (id) => {
        setBullets((prev) => prev.filter((b) => b.id !== id));
    };

    const removeAsteroid = (id) => {
        setAsteroids((prev) => prev.filter((a) => a.id !== id));
    };

    const removeExplosion = (id) => {
        setExplosions((prev) => prev.filter((e) => e.id !== id));
    };

    const spawnExplosion = (position, size = 1) => {
        const id = Date.now() + Math.random();
        setExplosions(prev => [...prev, { id, position, size }]);
    };

    useFrame((state, delta) => {
        if (gameOver) return;

        // Spawn Asteroids
        asteroidSpawnTimer.current += delta;
        if (asteroidSpawnTimer.current > spawnRate) { // Use difficulty spawn rate
            const id = Date.now() + Math.random();
            // Random X between -25 and 25, Start at Z = -40 (far away)
            const x = (Math.random() - 0.5) * 50;
            setAsteroids((prev) => [...prev, { id, position: [x, 0, -50], speed }]); // Pass speed
            asteroidSpawnTimer.current = 0;
        }

        // Collision Detection
        // Note: This is checking internal state arrays. 
        // Ideally we track actual mesh positions, but for simple movement logic, 
        // relying on the React state update cycle for coarse collision is okay 
        // OR we iterate through the children of the scene.
        // However, since Bullets and Asteroids move in their own useFrame, 
        // their CURRENT position in the scene graph is what matters.
        // Accessing their REAL position is tricky without refs for everyone.
        //
        // Hybrid approach: 
        // - Spaceship has `shipRef.current.position`
        // - Bullets: simple linear movement, we can estimate pos or use scene traversal?
        // Let's use simple distance checks based on expected logic or traverse the scene objects if labeled.

        // Simplification for reliability:
        // We will do a simple raycast or scene traversal for collisions in this frame loop.

        const sceneObjects = scene.children;
        const bulletsIds = [];
        const asteroidsIds = [];

        // We need to identify meshes. Let's tag them in their components if possible, 
        // or just assume standard collisions based on React keys is hard without a physics engine.
        //
        // Alternative: purely math-based collision if movement is deterministic?
        // No, asteroid rotation is random.
        //
        // Best React-Three-Fiber way without physics engine:
        // Check distances between entities. We need access to their latest positions.
        // Since we don't have refs to every single asteroid/bullet in this list easily without a Ref array...

        // Let's use a global store or refs map.
        // But for simplicity in this artifact, let's look at scene traversal.

        let currentAsteroids = [];
        let currentBullets = [];

        // Traverse scene to find our game objects
        scene.traverse((obj) => {
            if (obj.isMesh) {
                // We can check geometry or other props
                if (obj.geometry.type === 'SphereGeometry' && obj.material.map && obj.material.map.name !== '') {
                    // Likely asteroid (it has a texture map) - wait, texture might not have name.
                    // Let's rely on UserData.
                }
            }
        });

        // Better Approach:
        // Update state objects with their *presumed* positions in useFrame here? No.
        //
        // Let's use a simpler heuristic:
        // Calculate collisions between ship and asteroid list (using their logical positions?). 
        // Without refs, we don't know the exact current Z of an asteroid spawned 2 seconds ago unless we calculate it: 
        // Z = StartZ + Speed * TimeAlive.

        // REFACTOR: To create a reliable collision system without a physics engine, 
        // we should manage positions in this parent component or use a Physics library (Cananical/Rapier).
        // Given the constraints and the prompt for "React/Three.js" (not explicitly Physics),
        // I will implement a MutableRef-based Entity Manager pattern.
    });

    // Revised Collision Logic using a Ref for Entity tracking
    // We will pass a "register" function to children? 
    // Or simpler: The children are just visual representations of State.
    // We move the logic for updating position INTO the parent (GameScene).

    return (
        <>
            <ambientLight intensity={0.5} />
            <directionalLight position={[10, 10, 5]} intensity={1} />

            <Spaceship ref={shipRef} onShoot={handleShoot} />

            {bullets.map((b) => (
                <Bullet key={b.id} {...b} onRemove={removeBullet} />
            ))}

            {asteroids.map((a) => (
                <Asteroid key={a.id} {...a} onRemove={removeAsteroid} />
            ))}

            {explosions.map((e) => (
                <Explosion key={e.id} id={e.id} position={e.position} onComplete={removeExplosion} size={e.size} />
            ))}

            <CollisionManager
                asteroids={asteroids}
                bullets={bullets}
                shipRef={shipRef}
                setAsteroids={setAsteroids}
                setBullets={setBullets}
                setScore={setScore}
                setGameOver={setGameOver}
                spawnExplosion={spawnExplosion}
            />
        </>
    );
};

// Separate component to handle collision logic by hooking into the scene graph
const CollisionManager = ({ asteroids, bullets, shipRef, setAsteroids, setBullets, setScore, setGameOver, spawnExplosion }) => {
    useFrame(({ scene }) => {
        if (!shipRef.current) return;

        const shipPos = shipRef.current.position;
        const shipRadius = 1.5;

        // Find all Asteroid Meshes and Bullet Meshes in the scene
        // We rely on their naming or userData to ID them.
        // Let's Update the specific components to add userData!

        // Actually, since we control the props, let's assume we can't easily query scene efficiently every frame without tagging.
        // Let's iterate over scene children and check userData.

        const asteroidMeshes = [];
        const bulletMeshes = [];

        scene.traverse((obj) => {
            if (obj.userData.type === 'asteroid') asteroidMeshes.push(obj);
            if (obj.userData.type === 'bullet') bulletMeshes.push(obj);
        });

        // Check Player vs Asteroids
        for (const asteroid of asteroidMeshes) {
            if (asteroid.position.distanceTo(shipPos) < (shipRadius + 1)) {
                setGameOver(true);
                spawnExplosion(shipPos.clone(), 3); // Size 3 (Massive)
                playMassiveExplosionSound();
            }
        }

        // Check Bullets vs Asteroids
        const bulletsToRemove = new Set();
        const asteroidsToRemove = new Set();

        for (const bullet of bulletMeshes) {
            for (const asteroid of asteroidMeshes) {
                if (bullet.position.distanceTo(asteroid.position) < 1.5) { // 1 radius + 0.2 radius approx
                    // Hit!
                    bulletsToRemove.add(bullet.userData.id);
                    asteroidsToRemove.add(asteroid.userData.id);
                    spawnExplosion(asteroid.position.clone());
                    playExplosionSound();
                    // Don't setScore inside loop multiple times for same frame?
                    // It's ok, useFrame runs once.
                }
            }
        }

        if (bulletsToRemove.size > 0) {
            setBullets(prev => prev.filter(b => !bulletsToRemove.has(b.id)));
        }
        if (asteroidsToRemove.size > 0) {
            setAsteroids(prev => prev.filter(a => !asteroidsToRemove.has(a.id)));
            setScore(prev => prev + (asteroidsToRemove.size * 100));
        }
    });
    return null;
}

export default GameScene;
