import React, { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';
import { NoiseType } from '../types';

const NOISE_OPTIONS: Array<{ id: NoiseType; label: string; icon: string }> = [
  { id: 'wind', label: '陽明山微風', icon: 'air' },
  { id: 'library', label: '曉峰翻書聲', icon: 'menu_book' },
  { id: 'rain', label: '後山細雨', icon: 'water_drop' },
  { id: 'cafe', label: '美食街咖啡', icon: 'local_cafe' },
];

export const FocusTimer: React.FC = () => {
  const { state, navigate, completeFocusSession, setNoise, toggleNoisePlayback, showToast } =
    useApp();

  const [preset, setPreset] = useState<'25' | '60' | 'custom'>('25');
  const [customMinutes, setCustomMinutes] = useState<number>(45);
  const [totalSeconds, setTotalSeconds] = useState<number>(25 * 60);
  const [secondsLeft, setSecondsLeft] = useState<number>(25 * 60);
  const [running, setRunning] = useState<boolean>(false);
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);
  const [customPickerOpen, setCustomPickerOpen] = useState<boolean>(false);
  const [draftNoise, setDraftNoise] = useState<NoiseType>(state.selectedNoise);
  const [completedReward, setCompletedReward] = useState<number | null>(null);

  const isSurvivalMode = state.timerSubjectLabel.includes('抱佛腳') || state.timerSubjectLabel.includes('求生');

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          setRunning(false);
          const mins = Math.round(totalSeconds / 60);
          const earned = completeFocusSession(mins, isSurvivalMode);
          setCompletedReward(earned);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, totalSeconds, completeFocusSession, isSurvivalMode]);

  const handleSelectPreset = (nextPreset: '25' | '60' | 'custom', mins: number) => {
    setRunning(false);
    setPreset(nextPreset);
    setTotalSeconds(mins * 60);
    setSecondsLeft(mins * 60);
    setCompletedReward(null);
    if (nextPreset === 'custom') {
      setCustomPickerOpen(true);
    } else {
      setCustomPickerOpen(false);
    }
  };

  const handleReset = () => {
    setRunning(false);
    setSecondsLeft(totalSeconds);
  };

  const handleFinishEarlyDemo = () => {
    setRunning(false);
    const mins = Math.max(5, Math.round((totalSeconds - secondsLeft) / 60) || Math.round(totalSeconds / 60));
    const earned = completeFocusSession(mins, isSurvivalMode);
    setSecondsLeft(0);
    setCompletedReward(earned);
  };

  const m = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const s = String(secondsLeft % 60).padStart(2, '0');

  const currentMinutes = Math.round(totalSeconds / 60);
  const previewExp = Math.max(20, currentMinutes * 2) * 2;
  const progressRatio = totalSeconds > 0 ? (totalSeconds - secondsLeft) / totalSeconds : 0;
  const radius = 122;
  const circumference = 2 * Math.PI * radius;
  const strokeOffset = circumference * (1 - progressRatio);

  const statusText =
    completedReward !== null
      ? '達陣！歐趴能量滿滿'
      : running
        ? '專注衝刺中！手機放旁邊'
        : '穩住！先別滑 IG';

  return (
    <div className="min-h-screen w-full max-w-md lg:max-w-3xl mx-auto bg-dark-surface text-dark-on-background flex flex-col justify-between px-page-margin md:px-6 py-gutter-lg rounded-none lg:rounded-3xl lg:my-4 lg:min-h-[calc(100vh-2rem)]">
      {/* Top Contextual Header */}
      <header className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => navigate('home')}
          aria-label="返回首頁"
          className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-lowest text-light-primary border-2 border-b-4 border-light-outline-variant shadow-sm active:border-b-2 active:translate-y-0.5 transition-transform duration-state-change shrink-0"
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            arrow_back
          </span>
        </button>

        <span
          role="status"
          className="inline-flex items-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded-full bg-light-secondary-container text-light-on-secondary-container border-2 border-light-on-secondary-container/20 shadow-sm whitespace-nowrap"
        >
          <span
            className="material-symbols-outlined material-symbols-filled text-body-md"
            aria-hidden="true"
          >
            bolt
          </span>
          <span className="font-label text-label-md">{statusText}</span>
        </span>

        <button
          type="button"
          onClick={() => {
            setDraftNoise(state.selectedNoise);
            setDrawerOpen(true);
          }}
          aria-label="切換白噪音音效"
          className={`relative inline-flex items-center justify-center w-11 h-11 rounded-full border-2 border-b-4 shadow-sm active:border-b-2 active:translate-y-0.5 transition-transform duration-state-change shrink-0 ${
            state.noisePlaying
              ? 'bg-light-secondary-container text-light-on-secondary-container border-light-on-secondary-container'
              : 'bg-light-surface-container-lowest text-light-primary border-light-outline-variant'
          }`}
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            headphones
          </span>
        </button>
      </header>

      {/* Center Timer Dial */}
      <main className="flex flex-col items-center justify-center gap-gutter-xl py-gutter-xl">
        <div className="relative w-64 h-64 rounded-full bg-dark-primary-container/40 border-4 border-dark-secondary flex flex-col items-center justify-center gap-gutter-md shadow-xl">
          <svg
            className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none"
            viewBox="0 0 256 256"
            aria-hidden="true"
          >
            <circle
              cx="128"
              cy="128"
              r={radius}
              fill="none"
              stroke="rgba(255,202,69,0.18)"
              strokeWidth="6"
            />
            <circle
              cx="128"
              cy="128"
              r={radius}
              fill="none"
              stroke="#FFCA45"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeOffset}
              className="transition-all duration-300"
            />
          </svg>

          <span className="font-label text-label-md text-dark-secondary z-10 text-center px-4 truncate max-w-[210px]">
            {state.timerSubjectLabel}
          </span>
          <div className="font-mono text-mono-lg-mobile text-dark-on-surface tabular-nums z-10">
            {m}:{s}
          </div>
          <div className="flex items-center gap-3 z-10">
            <button
              type="button"
              onClick={() => {
                if (secondsLeft === 0) {
                  setSecondsLeft(totalSeconds);
                  setCompletedReward(null);
                }
                setRunning((prev) => !prev);
              }}
              aria-label={running ? '暫停計時' : '開始計時'}
              className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-light-secondary-container text-light-on-secondary-container border-2 border-b-4 border-light-on-secondary-container shadow-lg hover:scale-105 active:border-b-2 active:translate-y-0.5 transition-transform duration-state-change"
            >
              <span
                className="material-symbols-outlined material-symbols-filled text-headline-lg-mobile"
                aria-hidden="true"
              >
                {running ? 'pause' : 'play_arrow'}
              </span>
            </button>
          </div>
        </div>

        {/* Quick secondary timer actions */}
        <div className="flex items-center gap-gutter-sm">
          {secondsLeft < totalSeconds && (
            <button
              type="button"
              onClick={handleReset}
              className="px-gutter-md py-gutter-xs rounded-full bg-dark-surface-container-high text-dark-on-surface-variant border border-dark-outline-variant font-label text-label-sm hover:text-dark-on-surface transition-colors"
            >
              重置計時
            </button>
          )}
          {running && (
            <button
              type="button"
              onClick={handleFinishEarlyDemo}
              className="px-gutter-md py-gutter-xs rounded-full bg-dark-primary-container text-dark-on-primary-container border border-dark-primary/40 font-label text-label-sm hover:opacity-90 transition-opacity"
            >
              提前交卷領獎勵
            </button>
          )}
          {state.noisePlaying && (
            <button
              type="button"
              onClick={() => {
                toggleNoisePlayback();
                showToast('已關閉白噪音');
              }}
              className="px-gutter-md py-gutter-xs rounded-full bg-dark-surface-container-high text-dark-secondary border border-dark-secondary/40 font-label text-label-sm"
            >
              白噪音播放中 · 點擊靜音
            </button>
          )}
        </div>

        {/* Duration Preset Tabs */}
        <div className="w-full max-w-md">
          <div
            role="tablist"
            aria-label="專注時長選擇"
            className="flex items-center gap-gutter-sm p-gutter-xs rounded-full bg-dark-surface-container-high border-2 border-dark-outline-variant"
          >
            <button
              role="tab"
              type="button"
              aria-selected={preset === '25'}
              onClick={() => handleSelectPreset('25', 25)}
              className={`flex-1 py-gutter-sm px-gutter-md rounded-full transition-colors duration-state-change whitespace-nowrap ${
                preset === '25'
                  ? 'bg-light-secondary-container text-light-on-secondary-container shadow-sm'
                  : 'text-dark-on-surface-variant hover:text-dark-on-surface'
              }`}
            >
              <span className="font-label text-label-md">25分 速刷</span>
            </button>
            <button
              role="tab"
              type="button"
              aria-selected={preset === '60'}
              onClick={() => handleSelectPreset('60', 60)}
              className={`flex-1 py-gutter-sm px-gutter-md rounded-full transition-colors duration-state-change whitespace-nowrap ${
                preset === '60'
                  ? 'bg-light-secondary-container text-light-on-secondary-container shadow-sm'
                  : 'text-dark-on-surface-variant hover:text-dark-on-surface'
              }`}
            >
              <span className="font-label text-label-md">60分 肝爆</span>
            </button>
            <button
              role="tab"
              type="button"
              aria-selected={preset === 'custom'}
              onClick={() => handleSelectPreset('custom', customMinutes)}
              className={`flex-1 py-gutter-sm px-gutter-md rounded-full transition-colors duration-state-change whitespace-nowrap ${
                preset === 'custom'
                  ? 'bg-light-secondary-container text-light-on-secondary-container shadow-sm'
                  : 'text-dark-on-surface-variant hover:text-dark-on-surface'
              }`}
            >
              <span className="font-label text-label-md">
                {preset === 'custom' ? `自訂 ${customMinutes}分` : '自訂'}
              </span>
            </button>
          </div>

          {customPickerOpen && (
            <div className="mt-3 p-gutter-md rounded-xl bg-dark-surface-container-high border border-dark-outline-variant flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-sm text-dark-on-surface-variant">
                  自訂專注時長
                </span>
                <span className="font-mono text-mono-md text-dark-secondary tabular-nums">
                  {customMinutes} 分鐘
                </span>
              </div>
              <input
                type="range"
                min={10}
                max={120}
                step={5}
                value={customMinutes}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setCustomMinutes(val);
                  setTotalSeconds(val * 60);
                  setSecondsLeft(val * 60);
                }}
                aria-label="調整自訂專注分鐘數"
                className="w-full accent-brand-gold"
              />
            </div>
          )}
        </div>
      </main>

      {/* Bottom Reward Preview Card */}
      <footer className="pb-gutter-sm">
        <article className="rounded-xl bg-light-surface-container-lowest text-light-on-surface p-gutter-lg border-2 border-light-outline-variant flex items-center justify-between gap-gutter-md shadow-md">
          <div className="flex items-center gap-gutter-md">
            <div className="w-12 h-12 rounded-full bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center shrink-0">
              <span
                className="material-symbols-outlined material-symbols-filled text-headline-md"
                aria-hidden="true"
              >
                auto_awesome
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface-variant">
                完賽戰利品 (含強風 2x)
              </span>
              <span className="font-title text-title-lg text-light-primary tabular-nums">
                +{previewExp} 華岡經驗值
              </span>
            </div>
          </div>
          <span className="font-label text-label-sm text-light-on-surface-variant whitespace-nowrap">
            撐完直接領
          </span>
        </article>
      </footer>

      {/* White Noise Drawer */}
      {drawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="陽明山抗風白噪音"
          className="fixed inset-0 z-40 bg-light-on-surface/60 flex items-end justify-center p-page-margin"
        >
          <div className="w-full max-w-md rounded-xl bg-light-surface-container-lowest text-light-on-surface p-gutter-xl border-2 border-light-primary shadow-2xl flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between">
              <h2 className="font-title text-title-lg text-light-on-surface">
                陽明山抗風白噪音
              </h2>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="關閉白噪音選單"
                className="w-9 h-9 rounded-full bg-light-surface-container text-light-on-surface flex items-center justify-center"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-gutter-sm">
              {NOISE_OPTIONS.map((opt) => {
                const selected = draftNoise === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setDraftNoise(opt.id)}
                    className={`p-gutter-md rounded-xl border-2 flex items-center gap-gutter-sm transition-colors duration-state-change ${
                      selected
                        ? 'bg-light-secondary-container text-light-on-secondary-container border-b-4 border-light-on-secondary-container'
                        : 'bg-light-surface-container text-light-on-surface border-light-outline-variant hover:bg-light-surface-container-high'
                    }`}
                  >
                    <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                      {opt.icon}
                    </span>
                    <span className="font-label text-label-md whitespace-nowrap">
                      {opt.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex gap-2">
              {state.noisePlaying && (
                <button
                  type="button"
                  onClick={() => {
                    setNoise(draftNoise, false);
                    setDrawerOpen(false);
                    showToast('已關閉背景白噪音');
                  }}
                  className="px-4 py-gutter-md rounded-full bg-light-surface-container text-light-on-surface border-2 border-light-outline-variant font-label text-label-md whitespace-nowrap"
                >
                  靜音
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  setNoise(draftNoise, true);
                  setDrawerOpen(false);
                  const label = NOISE_OPTIONS.find((o) => o.id === draftNoise)?.label ?? '';
                  showToast(`正在播放：${label}`);
                }}
                className="flex-1 py-gutter-md rounded-full bg-light-primary text-light-on-primary border-2 border-b-4 border-light-on-surface active:border-b-2 active:translate-y-0.5 transition-transform duration-state-change font-label text-label-lg"
              >
                套用音效
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Session Completed Celebration Modal */}
      {completedReward !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="專注完賽獎勵"
          className="fixed inset-0 z-50 bg-light-on-surface/70 flex items-center justify-center p-page-margin"
        >
          <div className="w-full max-w-md rounded-xl bg-light-surface-container-lowest text-light-on-surface p-gutter-xl border-2 border-light-primary shadow-2xl flex flex-col items-center text-center gap-gutter-md">
            <div className="w-16 h-16 rounded-full bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center">
              <span
                className="material-symbols-outlined material-symbols-filled text-4xl"
                aria-hidden="true"
              >
                workspace_premium
              </span>
            </div>
            <h2 className="font-headline text-headline-lg-mobile text-light-primary">
              這波直接穩了！
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              成功完成 {currentMinutes} 分鐘專注，獲得 +{completedReward} 華岡經驗值與 1 枚美食街宵夜集點！
            </p>
            <div className="w-full grid grid-cols-2 gap-gutter-sm pt-2">
              <button
                type="button"
                onClick={() => {
                  setCompletedReward(null);
                  setSecondsLeft(totalSeconds);
                }}
                className="py-gutter-sm rounded-full bg-light-surface-container text-light-on-surface border-2 border-light-outline-variant font-label text-label-md"
              >
                再刷一場
              </button>
              <button
                type="button"
                onClick={() => navigate('home')}
                className="py-gutter-sm rounded-full bg-light-primary text-light-on-primary border-2 border-b-4 border-light-on-surface font-label text-label-md"
              >
                回首頁領獎
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
