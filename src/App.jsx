import React, { useState } from 'react';
import { useProgress } from './hooks/useProgress';
import Dashboard from './components/Dashboard';
import StudySession from './components/StudySession';
import { decks as vocabDecks } from './data/decks';
import { grammarDecks } from './data/grammarDecks';
import { phrasesDecks } from './data/phrasesDecks';
import { verbsDecks } from './data/verbsDecks';

const allDecks = [...vocabDecks, ...grammarDecks, ...phrasesDecks, ...verbsDecks];

function App() {
  const { progress, updateCardRating, toggleBookmark, updateStudyTime } = useProgress();
  
  const [currentView, setCurrentView] = useState('dashboard'); // 'dashboard' or 'study'
  const [activeDeck, setActiveDeck] = useState(null);
  const [studyMode, setStudyMode] = useState('quick'); // 'quick' or 'continuous'

  const handleSelectDeck = (deck, mode = 'quick') => {
    setActiveDeck(deck);
    setStudyMode(mode);
    setCurrentView('study');
  };

  const handleSelectBookmarks = () => {
    // Create a virtual deck for bookmarks
    const bookmarkedCards = [];
    allDecks.forEach(deck => {
      deck.cards.forEach(card => {
        if (progress.bookmarks.includes(card.id)) {
          bookmarkedCards.push(card);
        }
      });
    });

    setActiveDeck({
      id: 'bookmarks',
      title: 'My Bookmarks',
      description: 'Your saved flashcards across all categories.',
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
          allData={{ vocabDecks, grammarDecks, phrasesDecks, verbsDecks, allDecks }}
        />
      )}
      
      {currentView === 'study' && activeDeck && (
        <StudySession 
          deck={activeDeck} 
          progress={progress}
          studyMode={studyMode}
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
