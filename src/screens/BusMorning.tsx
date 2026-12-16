import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

export const BusMorning: React.FC = () => {
  const { state, navigate, refreshBusRoutes, toggleMorningChallenge, showToast } = useApp();
  const [trackedBusId, setTrackedBusId] = useState<string | null>(null);

  return (
    <div className="min-h-screen w-full max-w-md lg:max-w-3xl mx-auto bg-light-surface flex flex-col justify-between pb-gutter-xl">
      <div>
        {/* Top Contextual Header */}
        <header className="bg-light-primary-container text-light-on-primary px-page-margin md:px-6 pt-gutter-lg pb-gutter-xl rounded-b-xl flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between">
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

            <h1 className="font-title text-title-lg text-light-on-primary">公車＆早八</h1>

            <button
              type="button"
              onClick={refreshBusRoutes}
              aria-label="重新整理公車時刻"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-lowest text-light-primary border-2 border-b-4 border-light-outline-variant shadow-sm active:border-b-2 active:translate-y-0.5 transition-transform duration-state-change"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                refresh
              </span>
            </button>
          </div>

          <div className="rounded-xl bg-light-surface-container-lowest/15 p-gutter-md flex items-center justify-between gap-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              <span
                className="material-symbols-outlined material-symbols-filled text-headline-md text-light-secondary-container"
                aria-hidden="true"
              >
                directions_bus
              </span>
              <div className="flex flex-col">
                <span className="font-title text-title-md text-light-on-primary">
                  文化大學下山＆上山快報
                </span>
                <span className="font-body text-body-sm text-light-on-primary-container">
                  校門口目前微風有霧 · 建議提早 10 分鐘排紅5
                </span>
              </div>
            </div>
          </div>
        </header>

        <main className="px-page-margin md:px-6 pt-gutter-lg flex flex-col gap-gutter-md">
          {/* Early 8 AM Challenge Card */}
          <article className="rounded-xl bg-light-secondary-container text-light-on-secondary-container p-gutter-lg border-2 border-b-4 border-light-on-secondary-container shadow-md flex items-center justify-between gap-gutter-md">
            <div className="flex items-center gap-gutter-md">
              <div className="w-12 h-12 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
                <span
                  className="material-symbols-outlined material-symbols-filled text-headline-md"
                  aria-hidden="true"
                >
                  wb_twilight
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-title text-title-md">08:00 仇人坡早八存活挑戰</h2>
                <p className="font-body text-body-sm text-light-on-secondary-container/80">
                  8 點前完成 15 分鐘開卷直接領雙倍 EXP
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={toggleMorningChallenge}
              className={`px-gutter-md py-gutter-sm rounded-full font-label text-label-sm border-2 border-b-4 shrink-0 whitespace-nowrap active:border-b-2 active:translate-y-0.5 transition-transform duration-state-change ${
                state.morningChallengeJoined
                  ? 'bg-light-surface-container-lowest text-light-primary border-light-primary'
                  : 'bg-light-primary text-light-on-primary border-light-on-surface'
              }`}
            >
              {state.morningChallengeJoined ? '已預約鬧鐘' : '加入挑戰'}
            </button>
          </article>

          {/* Bus Routes List */}
          <section className="flex flex-col gap-gutter-sm" aria-label="公車即時預估">
            <div className="flex items-center justify-between">
              <h2 className="font-title text-title-md text-light-on-surface">
                華岡公車即時預估
              </h2>
              <span className="font-label text-label-sm text-light-on-surface-variant">
                點擊班次可開啟到站提醒
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-sm">
              {state.busRoutes.map((bus) => {
                const isTracked = trackedBusId === bus.id;
                const crowdColor =
                  bus.crowd === '人潮爆滿'
                    ? 'text-light-error'
                    : bus.crowd === '小排隊'
                      ? 'text-light-secondary'
                      : 'text-success';
                return (
                  <article
                    key={bus.id}
                    onClick={() => {
                      const next = isTracked ? null : bus.id;
                      setTrackedBusId(next);
                      showToast(
                        next
                          ? `已追蹤 ${bus.route}（預計 ${bus.etaMinutes} 分後進站）`
                          : `已取消追蹤 ${bus.route}`
                      );
                    }}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        const next = isTracked ? null : bus.id;
                        setTrackedBusId(next);
                      }
                    }}
                    className={`rounded-xl bg-light-surface-container-lowest text-light-on-surface p-gutter-lg shadow-sm border-2 flex items-center justify-between gap-gutter-md cursor-pointer transition-colors ${
                      isTracked
                        ? 'border-light-primary bg-light-surface-container-low/50'
                        : 'border-light-outline-variant hover:border-light-primary/60'
                    }`}
                  >
                    <div className="flex flex-col gap-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-title text-title-md text-light-primary">
                          {bus.route}
                        </span>
                        <span className={`font-label text-label-sm ${crowdColor}`}>
                          · {bus.crowd}
                        </span>
                        {isTracked && (
                          <span className="font-label text-label-sm text-light-primary">
                            · 提醒中
                          </span>
                        )}
                      </div>
                      <span className="font-body text-body-sm text-light-on-surface-variant truncate">
                        {bus.destination}
                      </span>
                      <span className="font-body text-body-sm text-light-on-surface-variant">
                        候車點：{bus.platform}
                      </span>
                    </div>

                    <div className="flex flex-col items-end shrink-0">
                      <span className="font-mono text-mono-md text-light-primary tabular-nums">
                        {bus.etaMinutes} 分
                      </span>
                      <span className="font-label text-label-sm text-light-on-surface-variant">
                        預估進站
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        </main>
      </div>

      {/* Bottom CTA */}
      <footer className="px-page-margin md:px-6 pt-gutter-lg">
        <button
          type="button"
          onClick={() => navigate('timer', { subjectLabel: '等公車單字速刷模式' })}
          className="w-full py-gutter-md rounded-full bg-light-primary text-light-on-primary border-2 border-b-4 border-light-on-surface shadow-md hover:bg-light-primary-container active:border-b-2 active:translate-y-0.5 transition-transform duration-state-change"
        >
          <span className="font-label text-label-lg">等車不滑手機 · 開始 25:00 速刷</span>
        </button>
      </footer>
    </div>
  );
};
