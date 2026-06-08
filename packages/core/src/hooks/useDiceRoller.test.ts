import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { useDiceRoller } from './useDiceRoller';
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';

describe('useDiceRoller', () => {
  // Silence act warning
  // @ts-ignore
  globalThis.IS_REACT_ACT_ENVIRONMENT = true;

  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.runOnlyPendingTimers();
    vi.useRealTimers();
  });

  function setupHook(props = {}) {
    const returnVal: any = {};
    function TestComponent() {
      Object.assign(returnVal, useDiceRoller(props));
      return null;
    }
    const container = document.createElement('div');
    const root = createRoot(container);
    act(() => {
      root.render(React.createElement(TestComponent));
    });
    return { result: returnVal, unmount: () => act(() => { root.unmount(); }) };
  }

  it('should initialize with value 6 and not rolling', () => {
    const { result } = setupHook();
    expect(result.value).toBe(6);
    expect(result.isRolling).toBe(false);
  });

  it('should set isRolling to true when rollDice is called', () => {
    const { result } = setupHook();
    
    act(() => {
      result.rollDice();
    });

    expect(result.isRolling).toBe(true);
  });

  it('should update value and set isRolling to false after delay', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.5); // translates to face 4
    const { result } = setupHook({ rollDelayMs: 1000 });
    
    act(() => {
      result.rollDice();
    });

    expect(result.isRolling).toBe(true);

    act(() => {
      vi.advanceTimersByTime(1000);
    });

    expect(result.isRolling).toBe(false);
    expect(result.value).toBe(4);
    vi.restoreAllMocks();
  });

  it('should not start a new roll if already rolling', () => {
    const { result } = setupHook({ rollDelayMs: 1000 });
    act(() => { result.rollDice(); });
    expect(result.isRolling).toBe(true);
    act(() => { result.rollDice(); }); // Try again
    act(() => { vi.advanceTimersByTime(1000); });
    expect(result.isRolling).toBe(false);
  });

  it('should cleanup timer on unmount', () => {
    const { result, unmount } = setupHook({ rollDelayMs: 1000 });
    act(() => { result.rollDice(); });
    expect(result.isRolling).toBe(true);
    unmount(); // Unmount the component before timer resolves
    act(() => { vi.advanceTimersByTime(1000); });
    // State is inaccessible, test ensures no unmounted component update error
  });

  it('should unmount safely when not rolling (timerRef is null)', () => {
    const { unmount } = setupHook({ rollDelayMs: 1000 });
    unmount(); // timerRef.current is null
  });
});

