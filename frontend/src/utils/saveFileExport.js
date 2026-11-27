/**
 * Cross-Platform Save Backup Export Helper (Web, Electron Desktop & Capacitor Android)
 */

export async function exportSaveJson(data, filename = 'midnight-cafe-save.json') {
  const jsonStr = JSON.stringify(data, null, 2);
  const isCapacitorNative =
    typeof window !== 'undefined' && window.Capacitor?.isNativePlatform?.() === true;

  // On Android / mobile WebView, try native Share Sheet (file or text) first because <a download="blob:"> may be ignored
  if (isCapacitorNative && typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      const file = typeof File !== 'undefined'
        ? new File([jsonStr], filename, { type: 'application/json' })
        : null;
      if (file && navigator.canShare?.({ files: [file] })) {
        await navigator.share({
          title: 'پشتیبان کافه نیمه‌شب',
          files: [file]
        });
        return { method: 'share', jsonStr };
      }
      await navigator.share({
        title: 'پشتیبان کافه نیمه‌شب',
        text: jsonStr
      });
      return { method: 'share', jsonStr };
    } catch (shareErr) {
      // If user dismissed share dialog or WebView blocked file share, fall through to clipboard + inline box
      if (shareErr?.name === 'AbortError') {
        return { method: 'inline', jsonStr };
      }
    }
  }

  // Standard Desktop Browser & Electron Download (<a download>)
  if (!isCapacitorNative && typeof document !== 'undefined' && typeof URL?.createObjectURL === 'function') {
    const blob = new Blob([jsonStr], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    return { method: 'download', jsonStr };
  }

  // Copy to clipboard + expose inline JSON drawer as guaranteed fallback
  let copied = false;
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(jsonStr);
      copied = true;
    } catch {
      copied = false;
    }
  }

  return { method: copied ? 'clipboard' : 'inline', jsonStr };
}
