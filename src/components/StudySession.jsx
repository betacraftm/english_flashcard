import React, { useState, useEffect } from 'react';
import { getDueCards } from '../utils/srsLogic';

export default function StudySession({ deck, progress, updateCardRating, toggleBookmark, updateStudyTime, onBack }) {
  const [sessionCards, setSessionCards] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [sessionStartTime, setSessionStartTime] = useState(null);
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    // Initialize session
    setSessionStartTime(Date.now());
    
    // If it's the "Bookmarks" virtual deck
    let cardsToStudy;
    if (deck.id === 'bookmarks') {
      cardsToStudy = deck.cards;
    } else {
      cardsToStudy = getDueCards(deck.cards, progress.cards);
    }
    
    setSessionCards(cardsToStudy);
  }, [deck, progress.cards]);

  const handleFinishSession = () => {
    if (sessionStartTime) {
      const timeSpentSecs = Math.floor((Date.now() - sessionStartTime) / 1000);
      updateStudyTime(deck.id, timeSpentSecs);
    }
    onBack();
  };

  const handleRate = (rating) => {
    const currentCard = sessionCards[currentIndex];
    updateCardRating(deck.id, currentCard.id, rating);
    
    if (currentIndex < sessionCards.length - 1) {
      setIsFlipped(false);
      setTimeout(() => {
        setCurrentIndex(prev => prev + 1);
      }, 150); // Small delay for smooth transition
    } else {
      setIsCompleted(true);
    }
  };

  if (sessionCards.length === 0) {
    return (
      <div className="completion-screen glass">
        <h2>No cards due!</h2>
        <p>You've caught up with your reviews for this deck.</p>
        <button className="btn" style={{ marginTop: '2rem' }} onClick={onBack}>Back to Dashboard</button>
      </div>
    );
  }

  if (isCompleted) {
    return (
      <div className="completion-screen glass">
        <div className="trophy-icon">🏆</div>
        <h2>Session Complete!</h2>
        <p>Great job! You reviewed {sessionCards.length} cards.</p>
        <button className="btn" style={{ marginTop: '2rem' }} onClick={handleFinishSession}>
          Continue
        </button>
      </div>
    );
  }

  const currentCard = sessionCards[currentIndex];
  const isBookmarked = progress.bookmarks.includes(currentCard.id);
  const sessionProgress = Math.round((currentIndex / sessionCards.length) * 100);

  return (
    <div>
      <div className="nav-bar">
        <button className="btn" onClick={handleFinishSession}>← End Session</button>
        <h2 style={{ margin: 0, fontSize: '1.2rem' }}>{deck.title}</h2>
        <span>{currentIndex + 1} / {sessionCards.length}</span>
      </div>

      <div className="progress-container">
        <div className="progress-bar" style={{ width: `${sessionProgress}%` }}></div>
      </div>

      <div className="card-scene">
        <div className={`card-object ${isFlipped ? 'is-flipped' : ''}`} onClick={() => !isFlipped && setIsFlipped(true)}>
          <button 
            className={`bookmark-icon ${isBookmarked ? 'active' : ''}`} 
            onClick={(e) => {
              e.stopPropagation();
              toggleBookmark(currentCard.id);
            }}
            title={isBookmarked ? "Remove Bookmark" : "Add Bookmark"}
          >
            {isBookmarked ? '★' : '☆'}
          </button>
          
          <div className="card-face card-face-front">
            {currentCard.front}
            {!isFlipped && (
              <span style={{ fontSize: '1rem', opacity: 0.7, marginTop: '2rem', fontWeight: 400 }}>
                Tap to reveal
              </span>
            )}
          </div>
          
          <div className="card-face card-face-back">
            {currentCard.back}
          </div>
        </div>
      </div>

      {isFlipped && (
        <div className="rating-controls">
          <div className="rate-container">
            <button className="rate-btn rate-1" onClick={() => handleRate(1)}>1</button>
            <span className="rate-label">Hard</span>
          </div>
          <div className="rate-container">
            <button className="rate-btn rate-2" onClick={() => handleRate(2)}>2</button>
          </div>
          <div className="rate-container">
            <button className="rate-btn rate-3" onClick={() => handleRate(3)}>3</button>
            <span className="rate-label">Good</span>
          </div>
          <div className="rate-container">
            <button className="rate-btn rate-4" onClick={() => handleRate(4)}>4</button>
          </div>
          <div className="rate-container">
            <button className="rate-btn rate-5" onClick={() => handleRate(5)}>5</button>
            <span className="rate-label">Perfect</span>
          </div>
        </div>
      )}
    </div>
  );
}
