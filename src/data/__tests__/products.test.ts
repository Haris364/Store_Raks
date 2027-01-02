import { describe, expect, it } from 'vitest';
import {
  calculatePriceEstimate,
  computeUniformShelfPositions,
  createDefaultConfig,
  MIN_SHELF_CLEARANCE_MM,
  normalizeShelfPositions,
  PRODUCTS,
  SHELF_EDGE_MARGIN_MM,
  validateConfiguration,
} from '../products';

describe('product catalogue integrity', () => {
  it('keeps all 14 quotation-only products with verified defaults', () => {
    expect(PRODUCTS).toHaveLength(14);
    expect(new Set(PRODUCTS.map((p) => p.id)).size).toBe(14);
    for (const product of PRODUCTS) {
      expect(product.verifiedUnitPricePkr).toBeNull();
      const config = createDefaultConfig(product);
      const errors = validateConfiguration(config, product).filter(
        (issue) => issue.severity === 'error'
      );
      expect(errors, `${product.id} default config should be valid`).toEqual([]);
      expect(calculatePriceEstimate(config, product).hasVerifiedPrice).toBe(false);
      expect(calculatePriceEstimate(config, product).labelEn).toBe('Price available on quotation.');
    }
  });
});

describe('computeUniformShelfPositions', () => {
  it('returns ascending positions within margins with safe clearance', () => {
    const positions = computeUniformShelfPositions(2400, 5);
    expect(positions).toHaveLength(5);
    expect(positions).toEqual([...positions].sort((a, b) => a - b));
    for (const pos of positions) {
      expect(pos).toBeGreaterThanOrEqual(SHELF_EDGE_MARGIN_MM);
      expect(pos).toBeLessThanOrEqual(2400 - SHELF_EDGE_MARGIN_MM);
    }
    for (let i = 1; i < positions.length; i++) {
      expect(positions[i] - positions[i - 1]).toBeGreaterThanOrEqual(MIN_SHELF_CLEARANCE_MM);
    }
  });

  it('clamps shelf count on extreme short heights instead of overlapping shelves', () => {
    const positions = computeUniformShelfPositions(1200, 10);
    expect(positions.length).toBeLessThan(10);
    expect(positions.length).toBeGreaterThan(0);
    for (let i = 1; i < positions.length; i++) {
      expect(positions[i] - positions[i - 1]).toBeGreaterThanOrEqual(MIN_SHELF_CLEARANCE_MM);
    }
  });

  it('handles degenerate heights safely', () => {
    expect(computeUniformShelfPositions(0, 3)).toHaveLength(1);
    expect(computeUniformShelfPositions(Number.NaN, 3)).toHaveLength(1);
  });
});

describe('normalizeShelfPositions', () => {
  it('sorts, clamps to height margins, and enforces minimum clearance', () => {
    const result = normalizeShelfPositions([2100, 100, 550, 600, -50, 99999], 2400, 6);
    expect(result).toEqual([...result].sort((a, b) => a - b));
    expect(result[0]).toBeGreaterThanOrEqual(SHELF_EDGE_MARGIN_MM);
    expect(result[result.length - 1]).toBeLessThanOrEqual(2400 - SHELF_EDGE_MARGIN_MM);
    for (let i = 1; i < result.length; i++) {
      expect(result[i] - result[i - 1]).toBeGreaterThanOrEqual(MIN_SHELF_CLEARANCE_MM);
    }
  });

  it('ignores non-finite entries', () => {
    expect(normalizeShelfPositions([Number.NaN, Number.POSITIVE_INFINITY, 300], 2000, 4)).toEqual([
      300,
    ]);
  });
});

describe('validateConfiguration', () => {
  const product = PRODUCTS.find((p) => p.id === 'pallet-rack')!;

  it('reports bilingual errors for out-of-range dimensions and quantity', () => {
    const config = { ...createDefaultConfig(product), heightMm: 50, quantity: 999 };
    const errors = validateConfiguration(config, product).filter(
      (issue) => issue.severity === 'error'
    );
    expect(errors.length).toBeGreaterThanOrEqual(2);
    for (const error of errors) {
      expect(error.messageEn.length).toBeGreaterThan(5);
      expect(error.messageUr.length).toBeGreaterThan(5);
    }
  });

  it('rejects unordered, too-close, and out-of-margin shelf elevations', () => {
    const base = createDefaultConfig(product);
    const unordered = validateConfiguration(
      { ...base, shelfCount: 4, shelfPositionsMm: [1500, 900, 2100, 2700] },
      product
    );
    expect(unordered.some((i) => i.messageEn.includes('ascending'))).toBe(true);

    const tooClose = validateConfiguration(
      { ...base, shelfCount: 4, shelfPositionsMm: [200, 230, 900, 1500] },
      product
    );
    expect(tooClose.some((i) => i.messageEn.includes('150 mm apart'))).toBe(true);

    const outOfMargin = validateConfiguration(
      { ...base, shelfCount: 4, shelfPositionsMm: [20, 600, 1200, 3590] },
      product
    );
    expect(outOfMargin.some((i) => i.messageEn.includes('100 mm from the floor'))).toBe(true);
  });

  it('rejects infinite shelf values and mismatched shelf count', () => {
    const base = createDefaultConfig(product);
    const nonFinite = validateConfiguration(
      { ...base, shelfPositionsMm: [Number.NaN, 900, 1500] },
      product
    );
    expect(nonFinite.some((i) => i.messageEn.includes('valid numbers'))).toBe(true);

    const mismatch = validateConfiguration(
      { ...base, shelfPositionsMm: [200, 900] },
      product
    );
    expect(mismatch.some((i) => i.messageEn.includes('does not match'))).toBe(true);
  });

  it('adds engineering advisory warnings without inventing load ratings', () => {
    const base = createDefaultConfig(product);
    const warning = validateConfiguration(
      {
        ...base,
        heightMm: 6000,
        depthMm: 800,
        basePlate: 'standard-footplate',
        uprightProfile: 'slotted-angle',
        widthMm: 3000,
      },
      product
    ).filter((i) => i.severity === 'warning');
    expect(warning.length).toBeGreaterThanOrEqual(2);
  });
});
