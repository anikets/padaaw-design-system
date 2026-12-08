// Stand-in for react/jsx-runtime in the Claude design system bundle.
// The bundle reads React from window.React (React 18 UMD), which has no
// jsx-runtime, so jsx() and jsxs() are rebuilt over createElement.
import React from 'react';

export const Fragment = React.Fragment;

export function jsx(type, props, key) {
  return React.createElement(type, key === undefined ? props : { ...props, key });
}

export const jsxs = jsx;
