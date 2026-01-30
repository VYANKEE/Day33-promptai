import React, { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';

const Typewriter = ({ text, speed = 5 }) => {
  const [displayedText, setDisplayedText] = useState('');

  useEffect(() => {
    setDisplayedText(''); // Reset text when prop changes
    let i = 0;
    const timer = setInterval(() => {
      if (i < text.length - 1) {
        setDisplayedText((prev) => prev + text.charAt(i));
        i++;
      } else {
        setDisplayedText(text); // Ensure full text is shown at end
        clearInterval(timer);
      }
    }, speed);

    return () => clearInterval(timer);
  }, [text, speed]);

  return <ReactMarkdown>{displayedText}</ReactMarkdown>;
};

export default Typewriter;