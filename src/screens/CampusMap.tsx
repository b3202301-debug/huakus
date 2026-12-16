import React, { useState } from 'react';
import { AppImage } from '../components/AppImage';
import { BottomNav } from '../components/BottomNav';
import { useApp } from '../context/AppContext';
import { STITCH_IMAGES } from '../data/initialData';
import { SeatSpot } from '../types';

export const CampusMap: React.FC = () => {
  const { state, checkInLandmark, reportSeatSpot, showToast } = useApp();
  const [selectedLandmarkId, setSelectedLandmarkId] = useState<string>(
    state.landmarks[0]?.id ?? 'daen'
  );
  const [radarOpen, setRadarOpen] = useState(false);
  const [reportingSpotId, setReportingSpotId] = useState<string>('xf-4f');
  const [reportingStatus, setReportingStatus] = useState<SeatSpot['statusLevel']>('available');
  const [showReportForm, setShowReportForm] = useState(false);

  const unlockedCount = state.landmarks.filter((l) => l.unlocked).length;
  const totalLandmarks = state.landmarks.length;
  const progressPct = Math.round((unlockedCount / totalLandmarks) * 100);
  const selectedLandmark =
    state.landmarks.find((l) => l.id === selectedLandmarkId) ?? state.landmarks[0];

  const handleReportSubmit = () => {
    reportSeatSpot(reportingSpotId, reportingStatus);
    setShowReportForm(false);
  };

  return (
    <div className="min-h-screen w-full max-w-md lg:max-w-3xl mx-auto bg-light-surface flex flex-col justify-between pb-24 lg:pb-10">
      <div>
        {/* Top Progress Header */}
        <header className="bg-light-primary-container text-light-on-primary px-page-margin md:px-6 py-gutter-lg flex items-center justify-between gap-gutter-md rounded-b-xl lg:rounded-b-none">
          <div className="flex items-center gap-gutter-sm">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-secondary-container text-light-on-secondary-container">
              <span
                className="material-symbols-outlined material-symbols-filled text-title-lg"
                aria-hidden="true"
              >
                star
              </span>
            </span>
            <h1 className="font-title text-title-lg text-light-on-primary">華岡跑圖</h1>
          </div>

          <div className="flex items-center gap-gutter-sm">
            <div className="w-24 h-2.5 rounded-full bg-light-on-primary/20 overflow-hidden">
              <div
                className="h-full rounded-full bg-light-secondary-container transition-all duration-surface-enter"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <span className="font-mono text-mono-md text-light-on-primary tabular-nums">
              {unlockedCount} / {totalLandmarks}
            </span>
          </div>
        </header>

        {/* Isometric Campus Map Area */}
        <main className="flex-1 flex flex-col gap-gutter-md p-page-margin md:px-6">
          <div className="relative rounded-xl overflow-hidden shadow-md border-2 border-light-outline-variant bg-light-surface-container">
            <AppImage
              src={STITCH_IMAGES.campusMapIsometric}
              alt="中國文化大學華岡校園等距插畫地圖"
              className="w-full h-96 md:h-[420px] object-cover"
              fallbackIcon="map"
              fallbackLabel="文化大學華岡校園地圖"
            />

            {/* Interactive Landmark Pins on Map */}
            {state.landmarks.map((lm) => {
              const isSelected = lm.id === selectedLandmark.id;
              return (
                <button
                  key={lm.id}
                  type="button"
                  onClick={() => setSelectedLandmarkId(lm.id)}
                  aria-label={`選擇地標 ${lm.name}`}
                  style={{ top: `${lm.topPercent}%`, left: `${lm.leftPercent}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full border-2 flex items-center justify-center shadow-md transition-transform duration-state-change ${
                    isSelected
                      ? 'scale-125 bg-light-secondary-container text-light-on-secondary-container border-light-on-secondary-container z-20'
                      : lm.unlocked
                        ? 'bg-light-primary text-light-on-primary border-white z-10 hover:scale-110'
                        : 'bg-light-surface-container-lowest/90 text-light-on-surface-variant border-light-outline z-10 hover:scale-110'
                  }`}
                >
                  <span
                    className={`material-symbols-outlined text-body-md ${
                      lm.unlocked || isSelected ? 'material-symbols-filled' : ''
                    }`}
                    aria-hidden="true"
                  >
                    {lm.unlocked ? 'location_on' : 'flag'}
                  </span>
                </button>
              );
            })}

            {/* Seat Radar Quick Trigger */}
            <button
              type="button"
              onClick={() => setRadarOpen(true)}
              className="absolute top-4 right-4 z-20 inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs min-h-[40px] rounded-full bg-light-secondary-container text-light-on-secondary-container border-2 border-b-4 border-light-on-secondary-container shadow-md active:border-b-2 active:translate-y-0.5 transition-transform duration-state-change"
            >
              <span
                className="material-symbols-outlined material-symbols-filled text-body-md"
                aria-hidden="true"
              >
                radar
              </span>
              <span className="font-label text-label-sm whitespace-nowrap">空位雷達</span>
            </button>

            {/* Landmark Pin Overlay */}
            <div className="absolute inset-x-4 bottom-4 z-20 rounded-xl bg-light-surface-container-lowest/95 p-gutter-md shadow-lg border-2 border-light-primary flex items-center justify-between gap-gutter-md">
              <div className="flex items-center gap-gutter-md min-w-0">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-secondary-container text-light-on-secondary-container shrink-0">
                  <span
                    className="material-symbols-outlined material-symbols-filled text-title-lg"
                    aria-hidden="true"
                  >
                    location_on
                  </span>
                </span>
                <div className="flex flex-col gap-gutter-xs min-w-0">
                  <h2 className="font-title text-title-md text-light-on-surface truncate">
                    {selectedLandmark.name}
                  </h2>
                  <p className="font-body text-body-sm text-light-on-surface-variant truncate">
                    {selectedLandmark.subtitle}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => checkInLandmark(selectedLandmark.id)}
                className={`px-gutter-lg py-gutter-sm min-h-[40px] rounded-full border-2 border-b-4 shrink-0 active:border-b-2 active:translate-y-0.5 transition-transform duration-state-change whitespace-nowrap ${
                  selectedLandmark.unlocked
                    ? 'bg-light-secondary-container text-light-on-secondary-container border-light-on-secondary-container'
                    : 'bg-light-primary text-light-on-primary border-light-on-surface hover:bg-light-primary-container'
                }`}
              >
                <span className="font-label text-label-md">
                  {selectedLandmark.unlocked ? '已打卡' : '簽到打卡'}
                </span>
              </button>
            </div>
          </div>

          {/* Exploration Rewards Card */}
          <article className="rounded-xl bg-light-surface-container-lowest text-light-on-surface p-gutter-lg shadow-sm border-2 border-light-outline-variant flex flex-col gap-gutter-md">
            <header className="flex items-center justify-between">
              <h3 className="font-title text-title-md text-light-on-surface">跑圖戰利品</h3>
              <span className="font-label text-label-sm text-light-primary">
                點地標打卡可解鎖更多
              </span>
            </header>

            <div className="grid grid-cols-3 gap-gutter-md">
              <button
                type="button"
                onClick={() => showToast('抗風寶石：在仇人坡強風下完成專注即可獲得！')}
                className="flex flex-col items-center gap-gutter-xs p-gutter-sm rounded-lg bg-light-surface-container-low border border-light-outline-variant hover:border-light-primary transition-colors"
              >
                <span
                  className="material-symbols-outlined material-symbols-filled text-headline-md text-light-primary"
                  aria-hidden="true"
                >
                  diamond
                </span>
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  抗風寶石
                </span>
              </button>

              <button
                type="button"
                onClick={() => showToast('大恩傳說章：在大恩館完成簽到打卡解鎖！')}
                className="flex flex-col items-center gap-gutter-xs p-gutter-sm rounded-lg bg-light-surface-container-low border border-light-outline-variant hover:border-light-primary transition-colors"
              >
                <span
                  className="material-symbols-outlined material-symbols-filled text-headline-md text-light-secondary"
                  aria-hidden="true"
                >
                  workspace_premium
                </span>
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  大恩傳說章
                </span>
              </button>

              <button
                type="button"
                onClick={() => showToast('華岡防風T：解鎖 3 個校內建築地標即可穿搭！')}
                className="flex flex-col items-center gap-gutter-xs p-gutter-sm rounded-lg bg-light-surface-container-low border border-light-outline-variant hover:border-light-primary transition-colors"
              >
                <span
                  className="material-symbols-outlined material-symbols-filled text-headline-md text-light-tertiary"
                  aria-hidden="true"
                >
                  checkroom
                </span>
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  華岡防風T
                </span>
              </button>
            </div>
          </article>
        </main>
      </div>

      {/* Seat Radar Modal */}
      {radarOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="曉峰＆大典空位雷達"
          className="fixed inset-0 z-40 bg-light-on-surface/60 flex items-center justify-center p-page-margin"
        >
          <div className="w-full max-w-md rounded-xl bg-light-surface-container-lowest text-light-on-surface p-gutter-xl border-2 border-light-primary shadow-2xl flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between">
              <h2 className="font-title text-title-lg text-light-on-surface">
                曉峰＆大典空位雷達
              </h2>
              <button
                type="button"
                onClick={() => {
                  setRadarOpen(false);
                  setShowReportForm(false);
                }}
                aria-label="關閉空位雷達"
                className="w-9 h-9 rounded-full bg-light-surface-container text-light-on-surface flex items-center justify-center"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <div className="flex flex-col gap-gutter-sm">
              {state.seatSpots.map((spot) => (
                <div
                  key={spot.id}
                  className="p-gutter-md rounded-xl bg-light-surface-container-low border border-light-outline-variant flex items-center justify-between gap-2"
                >
                  <div className="flex flex-col">
                    <span className="font-label text-label-md text-light-on-surface">
                      {spot.name}
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      {spot.updatedAt}
                    </span>
                  </div>
                  <span
                    className={`font-label text-label-sm whitespace-nowrap ${
                      spot.statusLevel === 'full'
                        ? 'text-light-error'
                        : spot.statusLevel === 'available'
                          ? 'text-success'
                          : 'text-light-primary'
                    }`}
                  >
                    {spot.statusText}
                  </span>
                </div>
              ))}
            </div>

            {showReportForm ? (
              <div className="p-gutter-md rounded-xl bg-light-surface-container border border-light-outline-variant flex flex-col gap-gutter-sm">
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    選擇自習區域
                  </span>
                  <select
                    value={reportingSpotId}
                    onChange={(e) => setReportingSpotId(e.target.value)}
                    className="rounded-lg border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md text-light-on-surface"
                  >
                    {state.seatSpots.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </label>

                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: 'available', label: '空位充足' },
                      { id: 'limited', label: '剩餘 3 位' },
                      { id: 'full', label: '爆滿開肝中' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setReportingStatus(opt.id)}
                      className={`py-2 px-2 rounded-lg font-label text-label-sm border ${
                        reportingStatus === opt.id
                          ? 'bg-light-secondary-container text-light-on-secondary-container border-light-on-secondary-container'
                          : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleReportSubmit}
                  className="w-full py-gutter-sm rounded-full bg-light-primary text-light-on-primary border-2 border-b-4 border-light-on-surface font-label text-label-md"
                >
                  送出最新空位狀況 (+15 EXP)
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setShowReportForm(true)}
                className="w-full py-gutter-md rounded-full bg-light-primary text-light-on-primary border-2 border-b-4 border-light-on-surface active:border-b-2 active:translate-y-0.5 transition-transform duration-state-change"
              >
                <span className="font-label text-label-lg">回報我這裡有位</span>
              </button>
            )}
          </div>
        </div>
      )}

      <BottomNav />
    </div>
  );
};
