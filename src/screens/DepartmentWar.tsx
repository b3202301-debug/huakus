import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

export const DepartmentWar: React.FC = () => {
  const { state, navigate, contributeToTerritory } = useApp();
  const [selectedTerritoryId, setSelectedTerritoryId] = useState<string>(
    state.territories[0]?.id ?? 'daen'
  );

  const selectedTerritory =
    state.territories.find((t) => t.id === selectedTerritoryId) ?? state.territories[0];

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

            <h1 className="font-title text-title-lg text-light-on-primary">華岡共築計畫</h1>

            <span
              role="status"
              className="inline-flex items-center justify-center px-gutter-md py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container border border-light-on-secondary-container/20"
            >
              <span className="font-label text-label-sm">S1 賽季</span>
            </span>
          </div>

          {/* Weather 2x Buff Banner */}
          <div className="rounded-xl bg-light-surface-container-lowest/15 p-gutter-md flex items-center justify-between gap-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              <span
                className="material-symbols-outlined material-symbols-filled text-headline-md text-light-secondary-container"
                aria-hidden="true"
              >
                air
              </span>
              <div className="flex flex-col">
                <span className="font-title text-title-md text-light-on-primary">
                  陽明山強風警報發動！
                </span>
                <span className="font-body text-body-sm text-light-on-primary-container">
                  全校專注經驗值與領地積分 2x 加成中
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Main Territory Cards */}
        <main className="px-page-margin md:px-6 pt-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between">
            <h2 className="font-title text-title-md text-light-on-surface">
              各館舍系所插旗戰況
            </h2>
            <span className="font-label text-label-sm text-light-primary">
              剩餘 3 天結算
            </span>
          </div>

          {state.territories.map((t) => {
            const isSelected = t.id === selectedTerritory.id;
            const pct = Math.min(100, Math.round((t.hours / t.maxHours) * 100));
            const iconColor =
              t.accentColor === 'primary'
                ? 'text-light-primary'
                : t.accentColor === 'secondary'
                  ? 'text-light-secondary'
                  : 'text-light-tertiary';
            const barColor =
              t.accentColor === 'secondary'
                ? 'bg-light-secondary-container'
                : 'bg-light-primary';

            return (
              <article
                key={t.id}
                onClick={() => setSelectedTerritoryId(t.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') setSelectedTerritoryId(t.id);
                }}
                className={`rounded-xl bg-light-surface-container-lowest text-light-on-surface p-gutter-lg shadow-sm border-2 flex flex-col gap-gutter-sm cursor-pointer transition-colors ${
                  isSelected
                    ? 'border-light-primary bg-light-surface-container-low/40'
                    : 'border-light-outline-variant hover:border-light-primary/60'
                }`}
              >
                <header className="flex items-center justify-between">
                  <div className="flex items-center gap-gutter-sm">
                    <span
                      className={`material-symbols-outlined material-symbols-filled text-title-lg ${iconColor}`}
                      aria-hidden="true"
                    >
                      flag
                    </span>
                    <h3 className="font-title text-title-md text-light-on-surface">
                      {t.building}
                    </h3>
                  </div>
                  <span className={`font-label text-label-sm ${iconColor}`}>
                    {t.statusText}
                  </span>
                </header>
                <div className="w-full h-3 rounded-full bg-light-surface-container-highest overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-surface-enter ${barColor}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    本週累積專注
                  </span>
                  <span className="font-mono text-mono-md text-light-primary tabular-nums">
                    {t.hours.toFixed(1)}h
                  </span>
                </div>
              </article>
            );
          })}
        </main>
      </div>

      {/* Bottom CTA */}
      <footer className="px-page-margin md:px-6 pt-gutter-lg">
        <button
          type="button"
          onClick={() => contributeToTerritory(selectedTerritory.id)}
          className="w-full py-gutter-md rounded-full bg-light-primary text-light-on-primary border-2 border-b-4 border-light-on-surface shadow-md hover:bg-light-primary-container active:border-b-2 active:translate-y-0.5 transition-transform duration-state-change"
        >
          <span className="font-label text-label-lg">
            為{state.department}在「{selectedTerritory.building}」貢獻積分 (
            {state.bankedWarPoints > 0 ? `+${state.bankedWarPoints}h` : '+0.5h'} · 2x)
          </span>
        </button>
      </footer>
    </div>
  );
};
