import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import App from './App';
import React from 'react';
import * as core from '@dice-roller/core';

// Mock the core package
vi.mock('@dice-roller/core', () => ({
  useDiceRoller: vi.fn(),
}));

describe('App Component', () => {
  it('renders the dice and instructions', () => {
    vi.mocked(core.useDiceRoller).mockReturnValue({
      value: 2,
      isRolling: false,
      rollDice: vi.fn(),
    });

    render(<App />);
    expect(screen.getByText('2')).toBeInTheDocument();
    expect(screen.getByText(/Click on the dice or press Enter to roll it!/i)).toBeInTheDocument();
  });

  it('passes isRolling to Dice and calls rollDice on click', () => {
    const rollDiceMock = vi.fn();
    vi.mocked(core.useDiceRoller).mockReturnValue({
      value: 6,
      isRolling: true,
      rollDice: rollDiceMock,
    });

    render(<App />);
    const button = screen.getByRole('button');
    expect(button).toHaveAttribute('aria-disabled', 'true');

    fireEvent.click(button);
    expect(rollDiceMock).toHaveBeenCalledTimes(1);
  });
});
