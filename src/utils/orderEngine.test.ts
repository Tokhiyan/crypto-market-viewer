import { describe, expect, it } from 'vitest';

import { shouldExecuteOrder } from './orderEngine.ts';

describe('shouldExecuteOrder', () => {
  it('executes when price crosses from above', () => {
    expect(shouldExecuteOrder(105, 95, 100)).toBe(true);
  });

  it('does NOT execute when price stays above', () => {
    expect(shouldExecuteOrder(105, 102, 100)).toBe(false);
  });

  it('does NOT execute when price is already below', () => {
    expect(shouldExecuteOrder(95, 90, 100)).toBe(false);
  });

  it('executes on sharp drop (gap between polls)', () => {
    expect(shouldExecuteOrder(110, 90, 100)).toBe(true);
  });
});
