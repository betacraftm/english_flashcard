/**
 * Calculates the next review time and updated interval based on Brainscape 1-5 rating.
 * 1: Hard / Don't know (Review again in 1 minute)
 * 2: Review in 10 minutes
 * 3: Review in 1 day
 * 4: Review in 3 days
 * 5: Mastered / Know perfectly (Review in 10 days)
 * 
 * In a real session, '1' and '2' might just be put back into the current queue.
 * For this simple app, we just assign a nextReview timestamp.
 */

export function calculateNextReview(rating, currentInterval = 0) {
  const now = Date.now();
  let nextIntervalMinutes;

  switch (rating) {
    case 1:
      nextIntervalMinutes = 1; // 1 min
      break;
    case 2:
      nextIntervalMinutes = 10; // 10 mins
      break;
    case 3:
      nextIntervalMinutes = 24 * 60; // 1 day
      break;
    case 4:
      nextIntervalMinutes = 3 * 24 * 60; // 3 days
      break;
    case 5:
      nextIntervalMinutes = 10 * 24 * 60; // 10 days
      break;
    default:
      nextIntervalMinutes = 1;
  }

  // Calculate next review timestamp
  const nextReview = now + nextIntervalMinutes * 60 * 1000;
  
  return { nextReview, interval: nextIntervalMinutes };
}

// Select due cards for a session
export function getDueCards(allCards, progressData, limit = 20) {
  const now = Date.now();
  const dueCards = [];
  const newCards = [];

  allCards.forEach(card => {
    const cardProgress = progressData[card.id];
    if (!cardProgress) {
      newCards.push(card);
    } else if (cardProgress.nextReview <= now) {
      dueCards.push(card);
    }
  });

  // Shuffle arrays to avoid always same order
  const shuffle = (array) => array.sort(() => Math.random() - 0.5);

  // Return a mix: prioritize due cards, fill with new cards. 
  let sessionCards = [...shuffle(dueCards), ...shuffle(newCards)];
  if (limit > 0) {
    sessionCards = sessionCards.slice(0, limit);
  }
  
  // If no cards are due or new, just pick some random ones to allow practice
  if (sessionCards.length === 0) {
    sessionCards = shuffle([...allCards]);
    if (limit > 0) {
      sessionCards = sessionCards.slice(0, Math.min(10, limit));
    }
  }

  return sessionCards;
}
