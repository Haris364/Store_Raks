import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { LanguageProvider } from '../../../context/LanguageContext';
import { OrderProvider, useOrder } from '../../../context/OrderContext';
import { createDefaultConfig, PRODUCTS } from '../../../data/products';
import { OrderDrawer } from '../OrderDrawer';

function SeedOrder() {
  const { addItem, setDrawerOpen } = useOrder();
  return (
    <button
      onClick={() => {
        addItem(createDefaultConfig(PRODUCTS[0]));
        setDrawerOpen(true);
      }}
    >
      Seed order
    </button>
  );
}

function renderDrawer() {
  return render(
    <MemoryRouter>
      <LanguageProvider>
        <OrderProvider>
          <SeedOrder />
          <OrderDrawer />
        </OrderProvider>
      </LanguageProvider>
    </MemoryRouter>
  );
}

describe('OrderDrawer', () => {
  const openMock = vi.fn();

  beforeEach(() => {
    openMock.mockReset().mockReturnValue({});
    window.open = openMock as unknown as typeof window.open;
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: vi.fn().mockResolvedValue(undefined) },
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('requires valid customer details before opening WhatsApp and never claims submission', () => {
    renderDrawer();
    fireEvent.click(screen.getByText('Seed order'));

    expect(screen.getByRole('dialog')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Send Order on WhatsApp/i }));
    expect(openMock).not.toHaveBeenCalled();
    expect(screen.getByText(/Please enter your name, phone number, and city/i)).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/Full Name/i), { target: { value: 'Ahmed Khan' } });
    fireEvent.change(screen.getByLabelText(/Phone \/ WhatsApp Number/i), {
      target: { value: '03001234567' },
    });
    fireEvent.change(screen.getByLabelText(/City/i), { target: { value: 'Lahore' } });

    fireEvent.click(screen.getByRole('button', { name: /Send Order on WhatsApp/i }));
    expect(openMock).toHaveBeenCalledTimes(1);
    const url = String(openMock.mock.calls[0][0]);
    expect(decodeURIComponent(url)).toContain('0300 1234567');
    expect(
      screen.getByText(/Please review and press Send in WhatsApp/i)
    ).toBeInTheDocument();
    expect(screen.getByText(/No message is sent until you press Send/i)).toBeInTheDocument();
  });

  it('blocks duplicate WhatsApp dispatches within the cooldown window', () => {
    renderDrawer();
    fireEvent.click(screen.getByText('Seed order'));
    fireEvent.change(screen.getByLabelText(/Full Name/i), { target: { value: 'Ahmed Khan' } });
    fireEvent.change(screen.getByLabelText(/Phone \/ WhatsApp Number/i), {
      target: { value: '03001234567' },
    });
    fireEvent.change(screen.getByLabelText(/City/i), { target: { value: 'Lahore' } });

    const sendButton = screen.getByRole('button', { name: /Send Order on WhatsApp/i });
    fireEvent.click(sendButton);
    expect(sendButton).toBeDisabled();
    fireEvent.click(sendButton);
    expect(openMock).toHaveBeenCalledTimes(1);
  });

  it('closes on Escape and restores focus', () => {
    renderDrawer();
    const seed = screen.getByText('Seed order');
    seed.focus();
    fireEvent.click(seed);
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(seed).toHaveFocus();
  });
});
