import React, { useEffect, useState } from 'react';
import { getScores } from '../utils/storage';

const LandingPage = ({ onStart }) => {
    const [bestScores, setBestScores] = useState({ Easy: 0, Medium: 0, Hard: 0 });

    useEffect(() => {
        setBestScores(getScores());
    }, []);

    return (
        <div style={{
            width: '100vw',
            height: '100vh',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            background: 'radial-gradient(circle at center, #1a1a2e 0%, #000000 100%)',
            color: 'white',
            fontFamily: "'Orbitron', sans-serif",
            textAlign: 'center',
            zIndex: 100,
            position: 'absolute',
            top: 0,
            left: 0
        }}>

            <h1 style={{
                fontSize: '5rem',
                marginBottom: '1rem',
                textShadow: '0 0 20px #0ff, 0 0 40px #00f',
                letterSpacing: '5px',
                animation: 'pulse 3s infinite alternate'
            }}>
                SPACE SHOOTER 3D
            </h1>

            <p style={{
                fontSize: '1.5rem',
                marginBottom: '2rem',
                color: '#aaa',
                maxWidth: '600px',
                lineHeight: '1.5'
            }}>
                Pilot your ship through the asteroid field. <br />
                WASD to Move | SPACE to Shoot
            </p>

            <div style={{ display: 'flex', gap: '20px', marginBottom: '3rem' }}>
                {['Easy', 'Medium', 'Hard'].map((diff) => (
                    <button
                        key={diff}
                        onClick={() => onStart(diff)}
                        style={{
                            padding: '15px 40px',
                            fontSize: '1.5rem',
                            background: 'transparent',
                            border: '2px solid #0ff',
                            color: '#0ff',
                            borderRadius: '30px',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease',
                            boxShadow: '0 0 10px rgba(0, 255, 255, 0.3)',
                            textTransform: 'uppercase',
                            fontWeight: 'bold'
                        }}
                        onMouseOver={(e) => {
                            e.target.style.background = '#0ff';
                            e.target.style.color = '#000';
                            e.target.style.boxShadow = '0 0 20px rgba(0, 255, 255, 0.8)';
                        }}
                        onMouseOut={(e) => {
                            e.target.style.background = 'transparent';
                            e.target.style.color = '#0ff';
                            e.target.style.boxShadow = '0 0 10px rgba(0, 255, 255, 0.3)';
                        }}
                    >
                        {diff}
                    </button>
                ))}
            </div>

            <div style={{
                background: 'rgba(0, 255, 255, 0.1)',
                padding: '20px',
                borderRadius: '15px',
                border: '1px solid rgba(0, 255, 255, 0.3)',
                minWidth: '400px',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px'
            }}>
                <h3 style={{ margin: '0 0 10px 0', color: '#0ff', textShadow: '0 0 5px #0ff' }}>MISSION RECORDS</h3>

                <div style={{ display: 'flex', justifyContent: 'space-around', width: '100%' }}>
                    {Object.entries(bestScores).map(([level, score]) => (
                        <div key={level} style={{ textAlign: 'center' }}>
                            <div style={{ fontSize: '0.9rem', color: '#aaa' }}>{level}</div>
                            <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#fff' }}>{score}</div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default LandingPage;
