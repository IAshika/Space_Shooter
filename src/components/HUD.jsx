import React from 'react';

const HUD = ({ score, gameOver, onRestart }) => {
    return (
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
            {/* Score Display */}
            {!gameOver && (
                <div style={{
                    position: 'absolute',
                    top: '20px',
                    left: '20px',
                    color: 'white',
                    zIndex: 10,
                    fontFamily: 'Arial, sans-serif',
                    fontSize: '1.5rem',
                    userSelect: 'none',
                    textShadow: '0 0 5px black'
                }}>
                    Score: {score}
                </div>
            )}

            {/* Controls Info */}
            <div style={{
                position: 'absolute',
                bottom: '20px',
                left: '20px',
                color: 'rgba(255, 255, 255, 0.7)',
                zIndex: 5,
                fontFamily: 'Arial, sans-serif',
                fontSize: '0.8rem',
                userSelect: 'none',
                textShadow: '0 0 3px black'
            }}>
                Controls: WASD / Arrows to Move | SPACE to Shoot
            </div>

            {/* Game Over Screen */}
            {gameOver && (
                <div style={{
                    position: 'absolute',
                    top: '0',
                    left: '0',
                    width: '100%',
                    height: '100%',
                    backgroundColor: 'rgba(0, 0, 0, 0.7)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    color: 'white',
                    zIndex: 20,
                    pointerEvents: 'auto'
                }}>
                    <h1 style={{ fontSize: '4rem', margin: '0 0 20px 0', textShadow: '0 0 10px red' }}>GAME OVER</h1>
                    <p style={{ fontSize: '2rem', margin: '0 0 30px 0' }}>Final Score: {score}</p>
                    <button
                        onClick={onRestart}
                        style={{
                            padding: '15px 40px',
                            fontSize: '1.5rem',
                            cursor: 'pointer',
                            background: 'white',
                            color: 'black',
                            border: 'none',
                            borderRadius: '30px',
                            fontWeight: 'bold',
                            boxShadow: '0 0 10px white',
                            transition: 'transform 0.1s'
                        }}
                        onMouseDown={(e) => e.target.style.transform = 'scale(0.95)'}
                        onMouseUp={(e) => e.target.style.transform = 'scale(1)'}
                    >
                        RESTART MISSION
                    </button>
                </div>
            )}
        </div>
    );
};

export default HUD;
