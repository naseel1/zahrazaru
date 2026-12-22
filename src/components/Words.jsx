import React from 'react';

// Splits text into masked words so each can slide up on scroll (see motion.js, data-split).
export default function Words({ text, as: Tag = 'span', className = '', split = true }) {
  const words = text.split(' ');
  return (
    <Tag className={className} data-split={split ? '' : undefined} aria-label={text}>
      {words.map((w, i) => (
        <React.Fragment key={i}>
          <span className="wmask" aria-hidden="true"><span className="w">{w}</span></span>
          {i < words.length - 1 ? ' ' : ''}
        </React.Fragment>
      ))}
    </Tag>
  );
}
