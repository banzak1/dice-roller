import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Dice } from './Dice';
import React from 'react';

describe('Dice Component', () => {
  it('renders correctly with given value', () => {
    render(<Dice value={5} isRolling={false} onRoll={() => {}} />);
    expect(screen.getByText('5')).toBeInTheDocument();
  });

  it('renders rolling animation when isRolling is true', () => {
    render(<Dice value={5} isRolling={true} onRoll={() => {}} />);
    // When rolling, multiple '?' faces are rendered
    const faces = screen.getAllByText('?');
    expect(faces.length).toBeGreaterThan(0);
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
