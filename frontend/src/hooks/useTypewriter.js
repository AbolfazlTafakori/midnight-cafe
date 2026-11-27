/**
 * Typewriter Hook with Character Talking Sync for Midnight Cafe
 */

import { useState, useEffect } from 'react';

export function useTypewriter(text = '', speed = 24, onCharacterTyped) {
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    let index = 0;
    setDisplayedText('');
    setIsTyping(true);

    if (!text) {
      setIsTyping(false);
      return;
    }

    const timer = setInterval(() => {
      index++;
      setDisplayedText(text.slice(0, index));
      if (onCharacterTyped) onCharacterTyped(text[index - 1]);

      if (index >= text.length) {
        clearInterval(timer);
        setIsTyping(false);
      }
    }, speed);

    return () => clearInterval(timer);
  }, [text, speed, onCharacterTyped]);

  return { displayedText, isTyping };
}
