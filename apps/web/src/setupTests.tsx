import '@testing-library/jest-dom';
import { vi } from 'vitest';
import React from 'react';

// Silence act warning for React 19 testing
// @ts-ignore
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

// Mock framer-motion to avoid Invalid Hook Call due to multiple React instances
vi.mock('framer-motion', () => {
  return {
    motion: {
      div: React.forwardRef(({ children, whileHover, whileTap, ...props }: any, ref) => (
        <div ref={ref} {...props}>
          {children}
        </div>
      )),
    },
    AnimatePresence: ({ children }: any) => <>{children}</>,
  };
});

