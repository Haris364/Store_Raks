import React from 'react';
import { act, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { createDefaultConfig, PRODUCTS } from '../../data/products';
import { OrderProvider, useOrder } from '../OrderContext';

function Probe() {
  const { items, totalUnits, customer, storageWarning, addItem, updateCustomer, updateQuantity } =
    useOrder();
  return (
    <div>
      <span data-testid="count">{items.length}</span>
      <span data-testid="units">{totalUnits}</span>
      <span data-testid="first-qty">{items[0]?.config.quantity ?? 0}</span>
      <span data-testid="customer-name">{customer.name}</span>
      <span data-testid="warning">{storageWarning ?? 'none'}</span>
      <button onClick={() => addItem(createDefaultConfig(PRODUCTS[0]))}>Add pallet</button>
      <button onClick={() => updateQuantity(items[0].id, 999)}>Set huge qty</button>
      <button onClick={() => updateCustomer({ name: 'A'.repeat(300) })}>Set long name</button>
    </div>
  );
}

describe('OrderContext persistence and safety', () => {
  it('merges identical configurations and caps quantity at 500', async () => {
    render(
      <OrderProvider>
        <Probe />
      </OrderProvider>
    );
    await act(async () => {
      screen.getByText('Add pallet').click();
      screen.getByText('Add pallet').click();
    });
    expect(screen.getByTestId('count')).toHaveTextContent('1');
    expect(screen.getByTestId('units')).toHaveTextContent('2');

    await act(async () => {
      screen.getByText('Set huge qty').click();
    });
    expect(screen.getByTestId('first-qty')).toHaveTextContent('500');

    const stored = JSON.parse(localStorage.getItem('rss_order_items_v2') || '[]');
    expect(stored).toHaveLength(1);
    expect(stored[0].config.quantity).toBe(500);
  });

  it('clamps customer field lengths before persisting', async () => {
    render(
      <OrderProvider>
        <Probe />
      </OrderProvider>
    );
    await act(async () => {
      screen.getByText('Set long name').click();
    });
    const stored = JSON.parse(localStorage.getItem('rss_customer_v2') || '{}');
    expect(stored.name.length).toBe(100);
  });

  it('recovers gracefully from corrupt localStorage data', () => {
    localStorage.setItem('rss_order_items_v2', '{"not":"an array"}');
    localStorage.setItem('rss_customer_v2', 'bad json');
    render(
      <OrderProvider>
        <Probe />
      </OrderProvider>
    );
    expect(screen.getByTestId('count')).toHaveTextContent('0');
    expect(screen.getByTestId('warning')).toHaveTextContent('corrupt');
  });
});
