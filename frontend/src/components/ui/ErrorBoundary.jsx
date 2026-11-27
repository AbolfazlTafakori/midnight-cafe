/**
 * React ErrorBoundary — Displays diagnostic error stack and Retry button instead of a blank screen
 */

import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    this.setState({ errorInfo });
    if (typeof console !== 'undefined') {
      console.error('[Midnight Cafe ErrorBoundary]', error, errorInfo);
    }
  }

  handleRetry = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
    if (typeof window !== 'undefined') {
      window.location.reload();
    }
  };

  render() {
    if (this.state.hasError) {
      const errorMsg = this.state.error?.message || String(this.state.error || 'خطای ناشناخته');
      const stack = this.state.error?.stack || this.state.errorInfo?.componentStack || '';

      return (
        <div
          dir="rtl"
          className="min-h-[100dvh] w-full bg-[#090D16] text-slate-100 flex items-center justify-center p-4 sm:p-6 font-vazir"
        >
          <div className="max-w-2xl w-full rounded-2xl border-2 border-rose-500/60 bg-[#121826] p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-3">
              <h1 className="text-lg font-black text-rose-400">
                خطای غیرمنتظره در اجرای رابط کاربری
              </h1>
              <button
                type="button"
                onClick={this.handleRetry}
                className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs transition cursor-pointer"
              >
                تلاش مجدد
              </button>
            </div>

            <div className="rounded-xl bg-rose-950/40 border border-rose-500/30 p-3 text-sm font-bold text-rose-200 break-words">
              {errorMsg}
            </div>

            {stack && (
              <pre
                dir="ltr"
                className="max-h-64 overflow-auto rounded-xl bg-black/50 border border-white/10 p-3 text-[11px] leading-relaxed text-slate-300 font-mono text-left"
              >
                {stack}
              </pre>
            )}
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
