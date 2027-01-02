import React from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { LanguageProvider, useLanguage } from '../LanguageContext';

function Probe() {
  const { lang, isRtl, toggleLang, t } = useLanguage();
  return (
    <div>
      <span data-testid="lang">{lang}</span>
      <span data-testid="rtl">{String(isRtl)}</span>
      <span data-testid="home">{t.nav.home}</span>
      <button onClick={toggleLang}>Switch</button>
    </div>
  );
}

describe('LanguageContext', () => {
  it('switches between English and Urdu, updates html lang/dir, and persists preference', () => {
    localStorage.setItem('rss_order_items_v2', JSON.stringify([{ id: 'keep-me' }]));
    localStorage.setItem('rss_active_config_v2', JSON.stringify({ heightMm: 2400 }));

    render(
      <LanguageProvider>
        <Probe />
      </LanguageProvider>
    );

    expect(screen.getByTestId('lang')).toHaveTextContent('en');
    expect(document.documentElement.dir).toBe('ltr');
    expect(screen.getByTestId('home')).toHaveTextContent('Home');

    fireEvent.click(screen.getByText('Switch'));

    expect(screen.getByTestId('lang')).toHaveTextContent('ur');
    expect(screen.getByTestId('rtl')).toHaveTextContent('true');
    expect(document.documentElement.lang).toBe('ur');
    expect(document.documentElement.dir).toBe('rtl');
    expect(screen.getByTestId('home')).toHaveTextContent('ہوم');
    expect(localStorage.getItem('rss_lang_v2')).toBe('ur');

    // Language switching never resets configurator/order state
    expect(localStorage.getItem('rss_order_items_v2')).toContain('keep-me');
    expect(localStorage.getItem('rss_active_config_v2')).toContain('2400');

    act(() => {
      document.documentElement.dir = 'ltr';
      document.documentElement.lang = 'en';
    });
  });
});
