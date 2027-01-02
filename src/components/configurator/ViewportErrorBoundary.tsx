import React from 'react';
import { useLanguage } from '../../context/LanguageContext';

interface Props {
  children: React.ReactNode;
}

interface State {
  hasError: boolean;
}

/**
 * Catches WebGL / Three.js render errors and presents a bilingual fallback
 * so the rest of the configurator remains usable.
 */
export class ViewportErrorBoundary extends React.Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    if (import.meta.env.DEV) {
      console.error('3D viewport error:', error);
    }
  }

  render() {
    if (this.state.hasError) {
      return <ViewportErrorFallback />;
    }
    return this.props.children;
  }
}

export const ViewportErrorFallback: React.FC = () => {
  const { lang, t } = useLanguage();
  return (
    <div
      role="alert"
      className="flex h-full min-h-[340px] flex-col items-center justify-center rounded-xl border border-steel-200 bg-steel-100 p-8 text-center"
    >
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-navy font-bold text-safety">
        3D
      </div>
      <h3 className="text-lg font-bold text-navy">
        {lang === 'ur' ? '3D ویو لوڈ نہیں ہو سکا' : '3D Preview Could Not Load'}
      </h3>
      <p className="mt-2 max-w-md text-sm text-steel-600">
        {lang === 'ur'
          ? '3D ڈسپلے میں تکنیکی مسئلہ آیا ہے۔ آپ پھر بھی سائز اور تفصیلات منتخب کر کے واٹس ایپ پر کوٹیشن بھیج سکتے ہیں۔'
          : 'A technical issue occurred while rendering the 3D view. You can still configure dimensions and send your quotation on WhatsApp.'}
      </p>
      <p className="mt-3 text-xs text-steel-500">{t.configurator.webglFallbackDesc}</p>
    </div>
  );
};
