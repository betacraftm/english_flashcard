import React from 'react';
import { decks } from '../data/decks';

export default function Dashboard({ progress, onSelectDeck, onSelectBookmarks }) {
  
  const formatTime = (seconds) => {
    if (!seconds) return '0m';
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return m > 0 ? `${m}m ${s}s` : `${s}s`;
  };

  const getDeckStats = (deck) => {
    let masteredCount = 0;
    deck.cards.forEach(card => {
      const p = progress.cards[card.id];
      if (p && p.rating >= 4) {
        masteredCount++;
      }
    });
    
    const total = deck.cards.length;
    const percentage = Math.round((masteredCount / total) * 100);
    const timeSpent = progress.deckProgress[deck.id]?.timeSpent || 0;
    
    return { percentage, timeSpent };
  };

  // Calculate overall progress
  let totalMastered = 0;
  let totalCardsCount = 0;
  decks.forEach(d => {
    totalCardsCount += d.cards.length;
    d.cards.forEach(c => {
      if (progress.cards[c.id]?.rating >= 4) totalMastered++;
    });
  });
  const overallPercentage = Math.round((totalMastered / totalCardsCount) * 100) || 0;

  return (
    <div>
      <h1>English Flashcards</h1>
      
      <div className="glass glass-panel" style={{ marginBottom: '2rem' }}>
        <h2>Overall Progress</h2>
        <div className="progress-container">
          <div className="progress-bar" style={{ width: `${overallPercentage}%` }}></div>
        </div>
        <div className="deck-stats">
          <span>{overallPercentage}% Mastered ({totalMastered}/{totalCardsCount})</span>
          <span>Total Study Time: {formatTime(progress.timeSpent)}</span>
        </div>
        
        <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem' }}>
          <button className="btn" onClick={onSelectBookmarks}>
            Study Bookmarks ({progress.bookmarks.length})
          </button>
        </div>
      </div>

      <h2>Available Decks</h2>
      <div className="decks-grid">
        {decks.map(deck => {
          const stats = getDeckStats(deck);
          
          return (
            <div key={deck.id} className="glass deck-card" onClick={() => onSelectDeck(deck)}>
              <h3 className="deck-title">{deck.title}</h3>
              <p className="deck-desc">{deck.description}</p>
              
              <div className="progress-container" style={{ height: '4px', marginTop: 'auto' }}>
                <div className="progress-bar" style={{ width: `${stats.percentage}%` }}></div>
              </div>
              <div className="deck-stats">
                <span>{stats.percentage}%</span>
                <span>{formatTime(stats.timeSpent)}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
