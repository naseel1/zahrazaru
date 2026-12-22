import React from 'react';
import { IMG } from '../data/imgMeta.js';
import { GENERATED } from '../data/generated.js';

export default function Img({ name, alt, className = '', eager = false, style, ...rest }) {
  const [w, h] = IMG[name] || [800, 800];
  return (
    <img
      src={GENERATED[name] ? `${import.meta.env.BASE_URL}images/${GENERATED[name]}/${name}.webp` : `${import.meta.env.BASE_URL}img/${name}.webp`}
      alt={alt}
      width={w}
      height={h}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      draggable="false"
      className={className}
      style={style}
      {...rest}
    />
  );
}
