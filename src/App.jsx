import { Canvas } from '@react-three/fiber'
import { Suspense, useState, useEffect } from 'react' // Removed useEffect as it was not used in original view for anything other than bg
import GameScene from './components/GameScene'
import HUD from './components/HUD'
import LandingPage from './components/LandingPage'
import { saveScore } from './utils/storage'

function App() {
    const [gameOver, setGameOver] = useState(false);
    const [score, setScore] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [difficulty, setDifficulty] = useState('Easy');

    // Effect to save score when game over becomes true
    useEffect(() => {
        if (gameOver) {
            saveScore(score, difficulty);
        }
    }, [gameOver, score, difficulty]);

    const resetGame = () => {
        setGameOver(false);
        setScore(0);
        window.location.reload(); // Reloads app, will defaults to Landing Page if logic persists, which is fine for "Back to Menu" feel or we can simple SetIsPlaying(true)
    };

    const startGame = (diff) => {
        setDifficulty(diff);
        setIsPlaying(true);
    };

    if (!isPlaying) {
        return <LandingPage onStart={startGame} />;
    }

    return (
        <div style={{ width: '100vw', height: '100vh', position: 'relative', background: 'black' }}>
            <HUD score={score} gameOver={gameOver} onRestart={resetGame} />

            <Canvas camera={{ position: [0, 10, 0], fov: 60 }}>
                <Suspense fallback={null}>
                    <GameScene setGameOver={setGameOver} setScore={setScore} gameOver={gameOver} difficulty={difficulty} />
                </Suspense>
            </Canvas>
        </div>
    )
}

export default App