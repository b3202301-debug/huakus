import React, { useState } from 'react';
import { AppImage } from '../components/AppImage';
import { BottomNav } from '../components/BottomNav';
import { useApp } from '../context/AppContext';
import { OUTFIT_CATALOG } from '../data/initialData';
import { MascotKey } from '../types';

const MASCOT_ORDER: MascotKey[] = ['deer', 'magpie', 'monkey'];

export const MascotCollection: React.FC = () => {
  const {
    state,
    navigate,
    setActiveMascot,
    feedMascot,
    cheerMascot,
    equipMascotOutfit,
    showToast,
  } = useApp();

  const [wardrobeOpen, setWardrobeOpen] = useState(false);
  const [scannerOpen, setScannerOpen] = useState(false);

  const current = state.mascots[state.activeMascot];
  const progressPct = Math.min(100, Math.round((current.exp / current.maxExp) * 100));

  return (
    <div className="min-h-screen w-full max-w-md lg:max-w-3xl mx-auto bg-light-surface flex flex-col justify-between pb-24 lg:pb-10">
      {/* Top Contextual Header */}
      <header className="bg-light-primary-container text-light-on-primary px-page-margin md:px-6 py-gutter-lg flex items-center justify-between rounded-b-xl lg:rounded-b-none">
        <button
          type="button"
          onClick={() => navigate('home')}
          aria-label="返回"
          className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-lowest text-light-primary border-2 border-b-4 border-light-outline-variant shadow-sm active:border-b-2 active:translate-y-0.5 transition-transform duration-state-change"
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            arrow_back
          </span>
        </button>

        <h1 className="font-title text-title-lg text-light-on-primary">陽明山神獸圖鑑</h1>

        <button
          type="button"
          onClick={() => setScannerOpen(true)}
          aria-label="掃描校內夥伴"
          className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-lowest text-light-primary border-2 border-b-4 border-light-outline-variant shadow-sm active:border-b-2 active:translate-y-0.5 transition-transform duration-state-change"
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            qr_code_scanner
          </span>
        </button>
      </header>

      {/* Mascot Showcase */}
      <main className="flex-1 px-page-margin md:px-6 py-gutter-lg flex flex-col justify-between gap-gutter-lg">
        <article className="rounded-xl bg-light-surface-container-lowest text-light-on-surface p-gutter-lg shadow-md border-2 border-light-outline-variant flex flex-col items-center gap-gutter-md">
          <div className="relative w-full rounded-lg overflow-hidden bg-light-surface-container-low">
            <AppImage
              src={current.img}
              alt={current.name}
              className="w-full h-64 md:h-72 object-cover"
              fallbackLabel={current.name}
            />
            {current.equippedOutfit && (
              <div className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container border border-light-on-secondary-container/30 font-label text-label-sm shadow-sm">
                穿搭中：{current.equippedOutfit}
              </div>
            )}
          </div>

          <div className="w-full flex items-center justify-between gap-2">
            <div className="flex items-center gap-gutter-sm">
              <span
                role="status"
                className="inline-flex items-center justify-center px-gutter-md py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container border border-light-on-secondary-container/20"
              >
                <span className="font-label text-label-sm tabular-nums">
                  Lv.{current.level}
                </span>
              </span>
              <h2 className="font-headline text-headline-lg-mobile text-light-on-surface">
                {current.name}
              </h2>
            </div>

            <span className="font-mono text-mono-md text-light-primary tabular-nums whitespace-nowrap">
              EXP {current.exp} / {current.maxExp}
            </span>
          </div>

          {/* EXP Progress Bar */}
          <div className="w-full h-3 rounded-full bg-light-surface-container-highest overflow-hidden">
            <div
              className="h-full rounded-full bg-light-primary transition-all duration-surface-enter"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          <p className="w-full font-body text-body-sm text-light-on-surface-variant">
            {current.title} · {current.moodQuote}
          </p>

          {/* Care Action Row */}
          <div className="w-full grid grid-cols-3 gap-gutter-sm pt-gutter-xs">
            <button
              type="button"
              onClick={() => feedMascot(current.key)}
              className="flex flex-col items-center justify-center gap-gutter-xs py-gutter-md rounded-xl bg-light-secondary-container text-light-on-secondary-container border-2 border-b-4 border-light-on-secondary-container hover:opacity-95 active:border-b-2 active:translate-y-0.5 transition-transform duration-state-change"
            >
              <span
                className="material-symbols-outlined material-symbols-filled text-title-lg"
                aria-hidden="true"
              >
                restaurant
              </span>
              <span className="font-label text-label-md whitespace-nowrap">投餵宵夜</span>
            </button>

            <button
              type="button"
              onClick={() => cheerMascot(current.key)}
              className="flex flex-col items-center justify-center gap-gutter-xs py-gutter-md rounded-xl bg-light-surface-container text-light-primary border-2 border-b-4 border-light-primary hover:bg-light-surface-container-high active:border-b-2 active:translate-y-0.5 transition-transform duration-state-change"
            >
              <span
                className="material-symbols-outlined material-symbols-filled text-title-lg"
                aria-hidden="true"
              >
                diversity_1
              </span>
              <span className="font-label text-label-md whitespace-nowrap">幫他打氣</span>
            </button>

            <button
              type="button"
              onClick={() => setWardrobeOpen(true)}
              className="flex flex-col items-center justify-center gap-gutter-xs py-gutter-md rounded-xl bg-light-surface-container text-light-primary border-2 border-b-4 border-light-primary hover:bg-light-surface-container-high active:border-b-2 active:translate-y-0.5 transition-transform duration-state-change"
            >
              <span
                className="material-symbols-outlined material-symbols-filled text-title-lg"
                aria-hidden="true"
              >
                checkroom
              </span>
              <span className="font-label text-label-md whitespace-nowrap">換潮裝</span>
            </button>
          </div>
        </article>

        {/* Bottom Mascot Switcher */}
        <section
          aria-label="切換華岡異獸"
          className="flex items-center justify-center gap-gutter-lg pb-gutter-sm"
        >
          {MASCOT_ORDER.map((mKey) => {
            const m = state.mascots[mKey];
            const active = state.activeMascot === mKey;
            return (
              <button
                key={mKey}
                type="button"
                onClick={() => setActiveMascot(mKey)}
                aria-label={`選擇${m.name}`}
                className={`w-16 h-16 rounded-full overflow-hidden bg-light-surface-container-lowest hover:scale-105 transition-transform duration-state-change ${
                  active
                    ? 'border-4 border-light-primary shadow-md'
                    : 'border-2 border-light-outline-variant shadow-sm'
                }`}
              >
                <AppImage src={m.img} alt={m.name} className="w-full h-full object-cover" />
              </button>
            );
          })}
        </section>
      </main>

      {/* Outfit Wardrobe Modal */}
      {wardrobeOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="華岡潮裝衣櫃"
          className="fixed inset-0 z-50 bg-light-on-surface/60 flex items-end md:items-center justify-center p-page-margin"
        >
          <div className="w-full max-w-md rounded-xl bg-light-surface-container-lowest text-light-on-surface p-gutter-xl border-2 border-light-primary shadow-2xl flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between">
              <h2 className="font-title text-title-lg text-light-on-surface">
                為「{current.name}」換潮裝
              </h2>
              <button
                type="button"
                onClick={() => setWardrobeOpen(false)}
                aria-label="關閉衣櫃"
                className="w-9 h-9 rounded-full bg-light-surface-container text-light-on-surface flex items-center justify-center"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-gutter-sm">
              {OUTFIT_CATALOG.map((item) => {
                const equipped = current.equippedOutfit === item.name;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      equipMascotOutfit(current.key, equipped ? null : item.name);
                      setWardrobeOpen(false);
                    }}
                    className={`p-gutter-md rounded-xl border-2 text-left flex flex-col gap-1 transition-colors ${
                      equipped
                        ? 'bg-light-secondary-container text-light-on-secondary-container border-b-4 border-light-on-secondary-container'
                        : 'bg-light-surface-container-low text-light-on-surface border-light-outline-variant hover:border-light-primary'
                    }`}
                  >
                    <div className="flex items-center gap-1.5">
                      <span
                        className="material-symbols-outlined material-symbols-filled text-title-md"
                        aria-hidden="true"
                      >
                        {item.icon}
                      </span>
                      <span className="font-label text-label-md">{item.name}</span>
                    </div>
                    <span className="font-body text-body-sm opacity-80">{item.desc}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* QR Partner Scan Modal */}
      {scannerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="校內夥伴掃描連線"
          className="fixed inset-0 z-50 bg-light-on-surface/60 flex items-center justify-center p-page-margin"
        >
          <div className="w-full max-w-md rounded-xl bg-light-surface-container-lowest text-light-on-surface p-gutter-xl border-2 border-light-primary shadow-2xl flex flex-col items-center text-center gap-gutter-md">
            <div className="w-20 h-20 rounded-2xl bg-light-primary-container text-light-secondary-container flex items-center justify-center border-2 border-light-secondary-container">
              <span className="material-symbols-outlined text-5xl" aria-hidden="true">
                qr_code_2
              </span>
            </div>
            <h2 className="font-title text-title-lg text-light-on-surface">
              面對面掃描華岡夥伴
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              在曉峰圖書館或大恩館遇見一起讀書的同學，掃描即可雙雙獲得神獸好感度加成！
            </p>
            <div className="w-full grid grid-cols-2 gap-gutter-sm">
              <button
                type="button"
                onClick={() => setScannerOpen(false)}
                className="py-gutter-sm rounded-full bg-light-surface-container text-light-on-surface border-2 border-light-outline-variant font-label text-label-md"
              >
                關閉
              </button>
              <button
                type="button"
                onClick={() => {
                  cheerMascot(current.key);
                  setScannerOpen(false);
                  showToast('已與身旁的文化同學完成掃描連線！神獸 EXP +20');
                }}
                className="py-gutter-sm rounded-full bg-light-primary text-light-on-primary border-2 border-b-4 border-light-on-surface font-label text-label-md"
              >
                模擬掃描成功
              </button>
            </div>
          </div>
        </div>
      )}

      <BottomNav />
    </div>
  );
};
