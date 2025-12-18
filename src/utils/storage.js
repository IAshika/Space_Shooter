export const getScores = () => {
    try {
        const stored = localStorage.getItem('spaceShooterBestScores');
        return stored ? JSON.parse(stored) : { Easy: 0, Medium: 0, Hard: 0 };
    } catch (e) {
        console.error("Failed to load scores", e);
        return { Easy: 0, Medium: 0, Hard: 0 };
    }
};

export const saveScore = (score, difficulty) => {
    try {
        const scores = getScores();
        const currentBest = scores[difficulty] || 0;

        if (score > currentBest) {
            scores[difficulty] = Number(score);
            localStorage.setItem('spaceShooterBestScores', JSON.stringify(scores));
        }
        return scores;
    } catch (e) {
        console.error("Failed to save score", e);
        return {};
    }
};
