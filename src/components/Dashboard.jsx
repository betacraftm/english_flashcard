import React, { useState } from 'react';

export default function Dashboard({ progress, onSelectDeck, onSelectBookmarks, allData }) {
  const [activeTab, setActiveTab] = useState('vocabulary');

  const tabs = [
    { id: 'vocabulary', label: 'Vocabulary' },
    { id: 'grammar', label: 'Grammar Bank' },
    { id: 'phrases', label: 'Words & Phrases' },
    { id: 'verbs', label: 'Verbs' },
  ];

  const getDecksForTab = () => {
    switch(activeTab) {
      case 'grammar': return allData.grammarDecks;
      case 'phrases': return allData.phrasesDecks;
      case 'verbs': return allData.verbsDecks;
      case 'vocabulary':
      default: return allData.vocabDecks;
    }
  };

  const currentDecks = getDecksForTab();
  
  const formatTime = (seconds) => {
    if (!seconds) return '0m';
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return m > 0 ? `${m}m ${s}s` : `${s}s`;
  };

  const getDeckStatsDetailed = (deck) => {
    const counts = { 0: 0, 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    deck.cards.forEach(card => {
      const p = progress.cards[card.id];
      if (p && p.rating) {
        counts[p.rating]++;
      } else {
        counts[0]++;
      }
    });
    
    const total = deck.cards.length;
    const timeSpent = progress.deckProgress[deck.id]?.timeSpent || 0;
    
    return { counts, total, timeSpent };
  };

  const renderMasteryBar = (counts, total) => {
    if (total === 0) return null;
    const w = (count) => `${(count / total) * 100}%`;
    return (
      <div className="mastery-bar">
        {counts[5] > 0 && <div className="bar-5" style={{ width: w(counts[5]) }} title={`Perfect: ${counts[5]}`}></div>}
        {counts[4] > 0 && <div className="bar-4" style={{ width: w(counts[4]) }} title={`Good: ${counts[4]}`}></div>}
        {counts[3] > 0 && <div className="bar-3" style={{ width: w(counts[3]) }} title={`Okay: ${counts[3]}`}></div>}
        {counts[2] > 0 && <div className="bar-2" style={{ width: w(counts[2]) }} title={`Hard: ${counts[2]}`}></div>}
        {counts[1] > 0 && <div className="bar-1" style={{ width: w(counts[1]) }} title={`Don't Know: ${counts[1]}`}></div>}
        {counts[0] > 0 && <div className="bar-0" style={{ width: w(counts[0]) }} title={`Unseen: ${counts[0]}`}></div>}
      </div>
    );
  };

  // Calculate overall progress across ALL decks
  const overallCounts = { 0: 0, 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  let totalCardsCount = 0;
  
  allData.allDecks.forEach(d => {
    totalCardsCount += d.cards.length;
    d.cards.forEach(c => {
      const p = progress.cards[c.id];
      if (p && p.rating) {
        overallCounts[p.rating]++;
      } else {
        overallCounts[0]++;
      }
    });
  });

  const overallMastered = overallCounts[4] + overallCounts[5];
  const overallPercentage = totalCardsCount > 0 ? Math.round((overallMastered / totalCardsCount) * 100) : 0;

  return (
    <div>
      <h1>English Flashcards</h1>
      
      <div className="glass glass-panel" style={{ marginBottom: '2rem' }}>
        <h2>Overall Progress</h2>
        {renderMasteryBar(overallCounts, totalCardsCount)}
        <div className="deck-stats" style={{ marginTop: '0.5rem' }}>
          <span>{overallPercentage}% Mastered ({overallMastered}/{totalCardsCount})</span>
          <span>Total Study Time: {formatTime(progress.timeSpent)}</span>
        </div>
        
        <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem' }}>
          <button className="btn" onClick={() => onSelectBookmarks('bookmarks', 'quick')}>
            Study Bookmarks ({progress.bookmarks.length})
          </button>
        </div>
      </div>

      <div className="glass glass-panel" style={{ marginBottom: '2rem' }}>
        <h2>Tài liệu kèm theo (Resources)</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', marginTop: '1rem' }}>
          <a href="https://studifor.com/books/english-file-beginner-students-book-4th-edition" target="_blank" rel="noreferrer" style={{ color: 'var(--accent-color)', textDecoration: 'none', fontWeight: 500 }}>
            📚 Key student book
          </a>
          <a href="https://youtube.com/playlist?list=PLIgUOuEqfSHFfYLPwzjuu7L3VZNDaNfQ2&si=P4HB7GByraZt9bdH" target="_blank" rel="noreferrer" style={{ color: 'var(--accent-color)', textDecoration: 'none', fontWeight: 500 }}>
            🎧 File nghe student book (YouTube)
          </a>
          <a href="https://www.me-english.ru/courses/audio/english-file-beginner-work-book-audio/" target="_blank" rel="noreferrer" style={{ color: 'var(--accent-color)', textDecoration: 'none', fontWeight: 500 }}>
            🎧 File nghe workbook
          </a>
        </div>
      </div>

      <div className="dashboard-tabs">
        {tabs.map(tab => (
          <button 
            key={tab.id}
            className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="decks-grid">
        {currentDecks.map(deck => {
          const stats = getDeckStatsDetailed(deck);
          const masteredCount = stats.counts[4] + stats.counts[5];
          const percentage = stats.total > 0 ? Math.round((masteredCount / stats.total) * 100) : 0;
          
          return (
            <div key={deck.id} className="glass deck-card">
              <h3 className="deck-title">{deck.title}</h3>
              <p className="deck-desc">{deck.description}</p>
              
              <div style={{ marginTop: 'auto' }}>
                {renderMasteryBar(stats.counts, stats.total)}
                <div className="deck-stats" style={{ marginTop: '0.5rem', marginBottom: '1rem' }}>
                  <span>{percentage}% Mastered</span>
                  <span>{formatTime(stats.timeSpent)}</span>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button className="btn" style={{ flex: 1, padding: '0.5rem' }} onClick={(e) => { e.stopPropagation(); onSelectDeck(deck, 'quick'); }}>
                    Quick Review
                  </button>
                  <button className="btn" style={{ flex: 1, padding: '0.5rem', background: 'var(--accent-hover)' }} onClick={(e) => { e.stopPropagation(); onSelectDeck(deck, 'continuous'); }}>
                    Continuous
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
