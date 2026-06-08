import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Dice } from './Dice';
import React from 'react';

describe('Dice Component', () => {
  it('renders correctly with given value', () => {
    render(<Dice value={5} isRolling={false} onRoll={() => {}} />);
    expect(screen.getByText('5')).toBeInTheDocument();
  });

  it('renders all faces of the dice correctly', () => {
    render(<Dice value={5} isRolling={true} onRoll={() => {}} />);
    // When rolling or resting, all faces from 1 to 6 are in the DOM
    expect(screen.getByText('1')).toBeInTheDocument();
    expect(screen.getByText('6')).toBeInTheDocument();
  });

  it('calls onRoll when clicked', () => {
    const onRollMock = vi.fn();
    render(<Dice value={3} isRolling={false} onRoll={onRollMock} />);
    
    const diceContainer = screen.getByRole('button');
    fireEvent.click(diceContainer);
    
    expect(onRollMock).toHaveBeenCalledTimes(1);
  });

  it('calls onRoll when Enter key is pressed', () => {
    const onRollMock = vi.fn();
    render(<Dice value={3} isRolling={false} onRoll={onRollMock} />);
    
    const diceContainer = screen.getByRole('button');
    fireEvent.keyDown(diceContainer, { key: 'Enter', code: 'Enter', charCode: 13 });
    
    expect(onRollMock).toHaveBeenCalledTimes(1);
  });

  it('calls onRoll when Space key is pressed', () => {
    const onRollMock = vi.fn();
    render(<Dice value={3} isRolling={false} onRoll={onRollMock} />);
    
    const diceContainer = screen.getByRole('button');
    fireEvent.keyDown(diceContainer, { key: ' ', code: 'Space', charCode: 32 });
    
    expect(onRollMock).toHaveBeenCalledTimes(1);
  });

  it('does not call onRoll for other keys', () => {
    const onRollMock = vi.fn();
    render(<Dice value={3} isRolling={false} onRoll={onRollMock} />);
    
    const diceContainer = screen.getByRole('button');
    fireEvent.keyDown(diceContainer, { key: 'Escape', code: 'Escape', charCode: 27 });
    
    expect(onRollMock).not.toHaveBeenCalled();
  });
});
