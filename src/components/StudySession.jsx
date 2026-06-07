import React, { useState, useEffect, useCallback } from 'react';
import { getDueCards } from '../utils/srsLogic';

export default function StudySession({ deck, progress, studyMode = 'quick', updateCardRating, toggleBookmark, updateStudyTime, onBack }) {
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
      const limit = studyMode === 'continuous' ? 0 : 10;
      cardsToStudy = getDueCards(deck.cards, progress.cards, limit);
    }
    
    setSessionCards(cardsToStudy);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deck, studyMode]);

  const handleFinishSession = () => {
    if (sessionStartTime) {
      const timeSpentSecs = Math.floor((Date.now() - sessionStartTime) / 1000);
      updateStudyTime(deck.id, timeSpentSecs);
    }
    onBack();
  };

  const handleStudyMore = () => {
    let cardsToStudy;
    if (deck.id === 'bookmarks') {
      cardsToStudy = deck.cards;
    } else {
      const limit = studyMode === 'continuous' ? 0 : 10;
      cardsToStudy = getDueCards(deck.cards, progress.cards, limit);
    }
    
    setSessionCards(cardsToStudy);
    setCurrentIndex(0);
    setIsFlipped(false);
    setIsCompleted(false);
    setSessionStartTime(Date.now());
  };

  const handleRate = useCallback((rating) => {
    if (isCompleted || sessionCards.length === 0) return;

    const currentCard = sessionCards[currentIndex];
    updateCardRating(deck.id, currentCard.id, rating);
    
    if (studyMode === 'continuous') {
      // Continuous logic: re-insert card if rating < 4
      let newSessionCards = [...sessionCards];
      
      if (rating <= 2) {
        // Insert soon (e.g. 3 cards away)
        const insertPos = Math.min(currentIndex + 3, newSessionCards.length);
        newSessionCards.splice(insertPos, 0, currentCard);
      } else if (rating === 3) {
        // Insert further away (e.g. 6 cards away)
        const insertPos = Math.min(currentIndex + 6, newSessionCards.length);
        newSessionCards.splice(insertPos, 0, currentCard);
      }
      // If 4 or 5, do not re-insert.
      
      setSessionCards(newSessionCards);
      
      if (currentIndex < newSessionCards.length - 1) {
        setIsFlipped(false);
        setTimeout(() => {
          setCurrentIndex(prev => prev + 1);
        }, 150);
      } else {
        setIsCompleted(true);
      }
    } else {
      // Quick Review logic
      if (currentIndex < sessionCards.length - 1) {
        setIsFlipped(false);
        setTimeout(() => {
          setCurrentIndex(prev => prev + 1);
        }, 150);
      } else {
        setIsCompleted(true);
      }
    }
  }, [currentIndex, sessionCards, isCompleted, studyMode, deck.id, updateCardRating]);

  // Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Don't trigger if user is focused on an input (though we don't have inputs here)
      if (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA') return;

      if (!isFlipped && (e.code === 'Space' || e.code === 'Enter')) {
        e.preventDefault();
        setIsFlipped(true);
      } else if (isFlipped) {
        if (e.key >= '1' && e.key <= '5') {
          e.preventDefault();
          const rating = parseInt(e.key, 10);
          handleRate(rating);
        } else if (e.code === 'Space' || e.code === 'Enter') {
          // Optional: Map Space to 'Good' (3) or 'Perfect' (5) if you want standard Anki-like behavior
          // For now, only 1-5 keys
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isFlipped, handleRate]);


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
        <p>Great job! You reviewed {currentIndex + 1} cards.</p>
        <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <button className="btn" onClick={handleStudyMore}>
            Học tiếp
          </button>
          <button className="btn" style={{ background: 'var(--card-border)' }} onClick={handleFinishSession}>
            Về màn hình chính
          </button>
        </div>
      </div>
    );
  }

  const currentCard = sessionCards[currentIndex];
  // Guard against undefined card during transitions
  if (!currentCard) return null;

  const isBookmarked = progress.bookmarks.includes(currentCard.id);
  const sessionProgress = Math.round((currentIndex / sessionCards.length) * 100);

  return (
    <div>
      <div className="nav-bar">
        <button className="btn" onClick={handleFinishSession}>← End Session</button>
        <div style={{ textAlign: 'center' }}>
          <h2 style={{ margin: 0, fontSize: '1.2rem' }}>{deck.title}</h2>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            {studyMode === 'continuous' ? 'Continuous Mode' : 'Quick Review'}
          </span>
        </div>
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
              <div style={{ fontSize: '1rem', opacity: 0.7, marginTop: '2rem', fontWeight: 400, display: 'flex', flexDirection: 'column', gap: '0.5rem', alignItems: 'center' }}>
                <span>Tap or press <strong>Space</strong> to reveal</span>
              </div>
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
      
      {isFlipped && (
        <div style={{ textAlign: 'center', marginTop: '1.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Press keys <strong>1 - 5</strong> to rate
        </div>
      )}
    </div>
  );
}
