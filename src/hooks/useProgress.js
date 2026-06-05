import { useState, useEffect } from 'react';
import { calculateNextReview } from '../utils/srsLogic';

const STORAGE_KEY = 'english_flashcards_data';

export function useProgress() {
  const [progress, setProgress] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
    return {
      cards: {}, // { "card-id": { rating: 5, nextReview: timestamp, interval: 10 } }
      bookmarks: [], // array of card IDs
      timeSpent: 0, // total time spent studying in seconds
      deckProgress: {} // { "deck-id": { timeSpent: 0, masteredCount: 0 } }
    };
  });

  // Save to local storage whenever progress changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }, [progress]);

  const updateCardRating = (deckId, cardId, rating) => {
    const { nextReview, interval } = calculateNextReview(rating);
    
    setProgress(prev => {
      const newState = { ...prev };
      
      // Update card stats
      newState.cards = {
        ...prev.cards,
        [cardId]: { rating, nextReview, interval }
      };

      // Update deck stats
      if (!newState.deckProgress[deckId]) {
        newState.deckProgress[deckId] = { timeSpent: 0, masteredCount: 0 };
      }
      
      return newState;
    });
  };

  const toggleBookmark = (cardId) => {
    setProgress(prev => {
      const bookmarks = prev.bookmarks.includes(cardId)
        ? prev.bookmarks.filter(id => id !== cardId)
        : [...prev.bookmarks, cardId];
      return { ...prev, bookmarks };
    });
  };

  const updateStudyTime = (deckId, seconds) => {
    setProgress(prev => {
      const newState = { ...prev };
      newState.timeSpent += seconds;
      
      if (!newState.deckProgress[deckId]) {
        newState.deckProgress[deckId] = { timeSpent: 0, masteredCount: 0 };
      }
      newState.deckProgress[deckId].timeSpent += seconds;
      
      return newState;
    });
  };
  
  // Helper to calculate percentage of mastered cards (rating 4 or 5)
  const getDeckPercentage = (deckId, deckCardsCount) => {
    if (!deckCardsCount) return 0;
    
    let masteredCount = 0;
    // We would need access to which cards belong to this deck.
    // For simplicity, we can pass the deck's cards array.
    return masteredCount; // We will implement a better helper in the component
  };

  return {
    progress,
    updateCardRating,
    toggleBookmark,
    updateStudyTime
  };
}
