/**
 * SettingsModal — Barista Identity, 3-Channel Audio Mixer, Reduced Motion & Save Export/Import (V7.0)
 */

import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  CloudRain,
  Download,
  Moon,
  Music,
  RotateCcw,
  Sparkles,
  Sun,
  Upload,
  User,
  Volume2,
  VolumeX
} from 'lucide-react';
import Modal from '../ui/Modal';
import PrimaryButton from '../ui/PrimaryButton';
import { useGame } from '../../context/GameContext';
import { useSound } from '../../context/SoundContext';
import { useTheme } from '../../context/ThemeContext';
import { toPersianDigits } from '../../utils/format';
import { exportSaveJson } from '../../utils/saveFileExport';

export default function SettingsModal({ isOpen, onClose }) {
  const {
    playerProfile,
    updateBaristaName,
    exportSaveBackup,
    importSaveBackup,
    resetGame,
    addToast
  } = useGame();

  const {
    isMuted,
    isLoFiActive,
    sfxVolume,
    lofiVolume,
    ambienceVolume,
    toggleMute,
    toggleLoFi,
    setSfxVolume,
    setLofiVolume,
    setAmbienceVolume,
    playClick,
    playCoin
  } = useSound();

  const { isDark, toggleTheme, reducedMotion, toggleReducedMotion } = useTheme();

  const [nameInput, setNameInput] = useState(playerProfile?.baristaName || 'باریستای نیمه‌شب');
  const [isSavingName, setIsSavingName] = useState(false);
  const [nameSavedOk, setNameSavedOk] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [exportedJsonPreview, setExportedJsonPreview] = useState('');
  const [copiedJsonOk, setCopiedJsonOk] = useState(false);
  const [isImporting, setIsImporting] = useState(false);
  const [resetStage, setResetStage] = useState(0); // 0 idle, 1 first confirm, 2 final confirm
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setNameInput(playerProfile?.baristaName || 'باریستای نیمه‌شب');
      setNameSavedOk(false);
      setExportedJsonPreview('');
      setCopiedJsonOk(false);
      setResetStage(0);
    }
  }, [isOpen, playerProfile?.baristaName]);

  const handleSaveName = async (e) => {
    e.preventDefault();
    const trimmed = nameInput.trim();
    if (trimmed.length < 2 || trimmed.length > 24) {
      addToast('نام باریستا باید بین ۲ تا ۲۴ کاراکتر باشد.', 'danger');
      return;
    }
    setIsSavingName(true);
    try {
      await updateBaristaName(trimmed);
      playCoin();
      setNameSavedOk(true);
      setTimeout(() => setNameSavedOk(false), 2000);
    } catch (err) {
      addToast(err.message || 'خطا در ذخیره نام باریستا', 'danger');
    } finally {
      setIsSavingName(false);
    }
  };

  const handleExport = async () => {
    setIsExporting(true);
    try {
      playClick();
      const data = await exportSaveBackup();
      const result = await exportSaveJson(data, 'midnight-cafe-save.json');
      if (result.method === 'clipboard') {
        setExportedJsonPreview(result.jsonStr);
        setCopiedJsonOk(true);
        addToast('متن فایل پشتیبان در حافظه کپی شد.', 'success');
      } else if (result.method === 'inline') {
        setExportedJsonPreview(result.jsonStr);
        addToast('متن پشتیبان آماده کپی است.', 'info');
      }
    } catch (err) {
      addToast(err.message || 'خطا در ایجاد فایل پشتیبان', 'danger');
    } finally {
      setIsExporting(false);
    }
  };

  const handleCopyExportJson = async () => {
    if (!exportedJsonPreview) return;
    try {
      await navigator.clipboard?.writeText(exportedJsonPreview);
      setCopiedJsonOk(true);
      setTimeout(() => setCopiedJsonOk(false), 2000);
      addToast('متن ذخیره کپی شد.', 'success');
    } catch {
      addToast('برای کپی، متن داخل کادر را انتخاب کنید.', 'info');
    }
  };

  const handleImportFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsImporting(true);
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      await importSaveBackup(parsed);
      playCoin();
    } catch (err) {
      addToast(err.message || 'فایل پشتیبان نامعتبر است.', 'danger');
    } finally {
      setIsImporting(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const sliders = [
    {
      id: 'sfx',
      label: 'صدای افکت‌ها (SFX)',
      icon: Volume2,
      value: sfxVolume,
      onChange: (v) => setSfxVolume(v)
    },
    {
      id: 'lofi',
      label: 'موسیقی لو-فای (Lo-Fi Music)',
      icon: Music,
      value: lofiVolume,
      onChange: (v) => setLofiVolume(v)
    },
    {
      id: 'ambience',
      label: 'صدای محیطی کافه و باران (Weather Ambience)',
      icon: CloudRain,
      value: ambienceVolume,
      onChange: (v) => setAmbienceVolume(v)
    }
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="تنظیمات، پروفایل باریستا و پشتیبان ذخیره"
      subtitle="شخصی‌سازی نام کافه‌دار، تنظیم دقیق صداها، دسترسی‌پذیری و مدیریت فایل ذخیره"
      maxWidth="max-w-lg"
    >
      <div className="space-y-4 text-right">
        {/* 1. Barista Identity Name */}
        <form onSubmit={handleSaveName} className="p-3.5 rounded-2xl ui-panel-inner space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="barista-name-input"
              className="text-xs font-black text-[var(--text-primary)] flex items-center gap-1.5"
            >
              <User size={15} className="text-amber-400" />
              <span>نام باریستا و صاحب کیوسک</span>
            </label>
            <span className="text-[10px] font-bold text-[var(--text-muted)]">
              ۲ تا ۲۴ کاراکتر
            </span>
          </div>

          <div className="flex items-center gap-2">
            <input
              id="barista-name-input"
              type="text"
              maxLength={24}
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              placeholder="نام خود را وارد کنید..."
              className="flex-1 min-h-[42px] px-3 py-2 rounded-xl bg-[var(--surface)] border border-[var(--border-control)] text-xs sm:text-sm font-bold text-[var(--text-primary)] focus:outline-none focus:border-amber-500"
            />
            <PrimaryButton
              type="submit"
              disabled={isSavingName}
              className="!min-h-[42px] px-4 text-xs font-extrabold shrink-0"
            >
              {nameSavedOk ? (
                <>
                  <Check size={14} />
                  <span>ثبت شد</span>
                </>
              ) : (
                <span>{isSavingName ? 'در حال ثبت...' : 'ذخیره نام'}</span>
              )}
            </PrimaryButton>
          </div>
          <p className="text-[11px] text-[var(--text-muted)] leading-relaxed">
            نام شما در دفترچه خاطرات شبانه و سلام مهمان‌های صمیمی کنار پنجره کافه استفاده می‌شود.
          </p>
        </form>

        {/* 2. Independent 3-Channel Audio Mixer */}
        <div className="p-3.5 rounded-2xl ui-panel-inner space-y-3">
          <div className="flex items-center justify-between gap-2 pb-2 border-b border-[var(--border-divider)]">
            <span className="text-xs font-black text-[var(--text-primary)]">
              تنظیمات صدای سه‌گانه
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={toggleMute}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border cursor-pointer flex items-center gap-1 ${
                  isMuted
                    ? 'bg-rose-500/15 border-rose-500/40 text-rose-600 dark:text-rose-400'
                    : 'bg-emerald-500/15 border-emerald-500/40 text-emerald-700 dark:text-emerald-400'
                }`}
              >
                {isMuted ? <VolumeX size={12} /> : <Volume2 size={12} />}
                <span>{isMuted ? 'صدای کل قطع' : 'صدای کل وصل'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  playClick();
                  toggleLoFi();
                }}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border cursor-pointer flex items-center gap-1 ${
                  isLoFiActive
                    ? 'bg-amber-500/20 border-amber-500/45 text-amber-700 dark:text-amber-400'
                    : 'bg-[var(--surface)] border-[var(--border-control)] text-[var(--text-secondary)]'
                }`}
              >
                <Music size={12} />
                <span>{isLoFiActive ? 'لو-فای روشن' : 'لو-فای خاموش'}</span>
              </button>
            </div>
          </div>

          <div className="space-y-3">
            {sliders.map((slider) => {
              const IconComp = slider.icon;
              const pct = Math.round((slider.value || 0) * 100);
              return (
                <div key={slider.id} className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <label
                      htmlFor={`vol-slider-${slider.id}`}
                      className="inline-flex items-center gap-1.5 text-[var(--text-secondary)]"
                    >
                      <IconComp size={13} className="text-amber-400 shrink-0" />
                      <span>{slider.label}</span>
                    </label>
                    <span className="text-amber-600 dark:text-amber-400 tabular-nums font-black">
                      {toPersianDigits(pct)}٪
                    </span>
                  </div>
                  <input
                    id={`vol-slider-${slider.id}`}
                    type="range"
                    min="0"
                    max="100"
                    value={pct}
                    onChange={(e) => slider.onChange(Number(e.target.value) / 100)}
                    className="w-full accent-amber-500 cursor-pointer h-2 rounded-lg"
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* 3. Visual Theme & Reduced Motion Toggle */}
        <div className="p-3.5 rounded-2xl ui-panel-inner grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => {
              playClick();
              toggleTheme();
            }}
            className="p-2.5 rounded-xl border border-[var(--border-control)] bg-[var(--surface)] hover:border-amber-500/50 flex items-center justify-between gap-2 text-xs font-extrabold text-[var(--text-primary)] cursor-pointer transition"
          >
            <span className="inline-flex items-center gap-1.5">
              {isDark ? <Moon size={15} className="text-amber-400" /> : <Sun size={15} className="text-amber-500" />}
              <span>{isDark ? 'تم شبانه (تاریک)' : 'تم روزانه (روشن)'}</span>
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-[var(--accent-soft)] text-[var(--accent-strong)]">
              تغییر
            </span>
          </button>

          <button
            type="button"
            role="switch"
            aria-checked={reducedMotion}
            onClick={() => {
              playClick();
              toggleReducedMotion();
            }}
            className={`p-2.5 rounded-xl border flex items-center justify-between gap-2 text-xs font-extrabold cursor-pointer transition ${
              reducedMotion
                ? 'border-emerald-500/50 bg-emerald-500/12 text-emerald-700 dark:text-emerald-400'
                : 'border-[var(--border-control)] bg-[var(--surface)] text-[var(--text-primary)] hover:border-amber-500/50'
            }`}
          >
            <span className="inline-flex items-center gap-1.5">
              <Sparkles size={15} />
              <span>کاهش انیمیشن‌ها</span>
            </span>
            <span
              className={`text-[10px] px-2 py-0.5 rounded-full font-black ${
                reducedMotion
                  ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-400'
                  : 'bg-[var(--surface-elevated)] text-[var(--text-muted)]'
              }`}
            >
              {reducedMotion ? 'روشن' : 'خاموش'}
            </span>
          </button>
        </div>

        {/* 4. Save Backup Export, Safe Import & Double-Confirm Reset */}
        <div className="p-3.5 rounded-2xl ui-panel-inner space-y-2.5">
          <span className="text-xs font-black text-[var(--text-primary)] block">
            پشتیبان‌گیری و مدیریت فایل ذخیره
          </span>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <button
              type="button"
              disabled={isExporting}
              onClick={handleExport}
              className="ui-btn min-h-[42px] px-3 py-2 rounded-xl border border-[var(--border-control)] bg-[var(--surface)] hover:border-emerald-500/50 text-xs font-extrabold text-[var(--text-primary)] flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Download size={15} className="text-emerald-400" />
              <span>{isExporting ? 'در حال آماده‌سازی...' : 'خروجی پشتیبان (JSON)'}</span>
            </button>

            <button
              type="button"
              disabled={isImporting}
              onClick={() => {
                playClick();
                fileInputRef.current?.click();
              }}
              className="ui-btn min-h-[42px] px-3 py-2 rounded-xl border border-[var(--border-control)] bg-[var(--surface)] hover:border-sky-500/50 text-xs font-extrabold text-[var(--text-primary)] flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Upload size={15} className="text-sky-400" />
              <span>{isImporting ? 'در حال بازیابی...' : 'ورودی و بازیابی ذخیره'}</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json,application/json"
              onChange={handleImportFile}
              className="hidden"
            />
          </div>

          {exportedJsonPreview && (
            <div className="p-2.5 rounded-xl bg-[var(--surface)] border border-[var(--border-control)] space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold text-[var(--text-secondary)]">
                  متن پشتیبان JSON:
                </span>
                <button
                  type="button"
                  onClick={handleCopyExportJson}
                  className="px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-500/35 text-emerald-500 text-[11px] font-extrabold cursor-pointer"
                >
                  {copiedJsonOk ? 'کپی شد ✓' : 'کپی متن ذخیره'}
                </button>
              </div>
              <textarea
                readOnly
                dir="ltr"
                value={exportedJsonPreview}
                onFocus={(e) => e.target.select()}
                rows={4}
                className="w-full p-2 rounded-lg bg-black/20 text-[10px] font-mono text-[var(--text-secondary)] border border-[var(--border-divider)]"
              />
            </div>
          )}

          {/* Protected Double-Confirm Reset */}
          <div className="pt-2 border-t border-[var(--border-divider)]">
            {resetStage === 0 && (
              <button
                type="button"
                onClick={() => {
                  playClick();
                  setResetStage(1);
                }}
                className="w-full py-2 rounded-xl border border-rose-500/30 bg-rose-500/8 hover:bg-rose-500/15 text-rose-600 dark:text-rose-400 text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer transition"
              >
                <RotateCcw size={14} />
                <span>بازنشانی کامل پیشرفت کافه</span>
              </button>
            )}
            {resetStage === 1 && (
              <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/40 space-y-2 text-center">
                <p className="text-[11px] font-bold text-rose-400">
                  مرحله ۱ از ۲: تمام سکه‌ها، ستاره‌ها و خاطرات پاک خواهند شد. ادامه می‌دهید؟
                </p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setResetStage(0)}
                    className="flex-1 py-1.5 rounded-lg bg-[var(--surface)] border border-[var(--border-control)] text-xs font-bold text-[var(--text-secondary)] cursor-pointer"
                  >
                    انصراف
                  </button>
                  <button
                    type="button"
                    onClick={() => setResetStage(2)}
                    className="flex-1 py-1.5 rounded-lg bg-rose-500/80 text-white text-xs font-extrabold cursor-pointer"
                  >
                    بله، مرحله بعد
                  </button>
                </div>
              </div>
            )}
            {resetStage === 2 && (
              <div className="p-2.5 rounded-xl bg-rose-500/20 border-2 border-rose-500 space-y-2 text-center">
                <p className="text-[11px] font-black text-rose-400">
                  تأیید نهایی (۲ از ۲): بازی به شب اول برمی‌گردد! مطمئن هستید؟
                </p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setResetStage(0)}
                    className="flex-1 py-1.5 rounded-lg bg-[var(--surface)] border border-[var(--border-control)] text-xs font-bold text-[var(--text-secondary)] cursor-pointer"
                  >
                    لغو
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setResetStage(0);
                      onClose();
                      resetGame();
                    }}
                    className="flex-1 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-black cursor-pointer"
                  >
                    تأیید و پاک‌سازی قطعی
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </Modal>
  );
}
