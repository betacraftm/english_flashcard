import React, { useState } from 'react';
import { useProgress } from './hooks/useProgress';
import Dashboard from './components/Dashboard';
import StudySession from './components/StudySession';
import { decks } from './data/decks';

function App() {
  const { progress, updateCardRating, toggleBookmark, updateStudyTime } = useProgress();
  
  const [currentView, setCurrentView] = useState('dashboard'); // 'dashboard' or 'study'
  const [activeDeck, setActiveDeck] = useState(null);

  const handleSelectDeck = (deck) => {
    setActiveDeck(deck);
    setCurrentView('study');
  };

  const handleSelectBookmarks = () => {
    // Create a virtual deck for bookmarks
    const bookmarkedCards = [];
    decks.forEach(deck => {
      deck.cards.forEach(card => {
        if (progress.bookmarks.includes(card.id)) {
          bookmarkedCards.push(card);
        }
      });
    });

    setActiveDeck({
      id: 'bookmarks',
      title: 'My Bookmarks',
      description: 'Your saved flashcards.',
      cards: bookmarkedCards
    });
    setCurrentView('study');
  };

  const handleBackToDashboard = () => {
    setCurrentView('dashboard');
    setActiveDeck(null);
  };

  return (
    <div className="App">
      {currentView === 'dashboard' && (
        <Dashboard 
          progress={progress} 
          onSelectDeck={handleSelectDeck}
          onSelectBookmarks={handleSelectBookmarks}
        />
      )}
      
      {currentView === 'study' && activeDeck && (
        <StudySession 
          deck={activeDeck} 
          progress={progress}
          updateCardRating={updateCardRating}
          toggleBookmark={toggleBookmark}
          updateStudyTime={updateStudyTime}
          onBack={handleBackToDashboard}
        />
      )}
    </div>
  );
}

export default App;
