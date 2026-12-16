import React from 'react';
import { useApp } from '../context/AppContext';
import { ScreenId } from '../types';

const PRIMARY_TABS: Array<{ id: ScreenId; label: string; icon: string }> = [
  { id: 'home', label: '首頁', icon: 'home' },
  { id: 'map', label: '地圖', icon: 'map' },
  { id: 'mascots', label: '夥伴', icon: 'pets' },
  { id: 'profile', label: '我的', icon: 'person' },
];

const CAMPUS_SHORTCUTS: Array<{ id: ScreenId; label: string; icon: string }> = [
  { id: 'timer', label: '開卷計時', icon: 'bolt' },
  { id: 'room', label: '揪團捲起來', icon: 'groups' },
  { id: 'radio', label: '華岡匿名電波', icon: 'radio' },
  { id: 'department-war', label: '華岡共築計畫', icon: 'flag' },
  { id: 'bus-morning', label: '公車＆早八', icon: 'directions_bus' },
  { id: 'finals-survival', label: '期末求生房', icon: 'menu_book' },
];

export const BottomNav: React.FC = () => {
  const { screen, navigate, state } = useApp();

  return (
    <nav
      aria-label="主導覽"
      className="lg:hidden fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-light-surface-container-lowest border-t border-light-outline-variant px-gutter-lg py-gutter-sm z-30"
    >
      <div className="grid grid-cols-4 gap-gutter-xs">
        {PRIMARY_TABS.map((tab) => {
          const active = screen === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => navigate(tab.id)}
              aria-current={active ? 'page' : undefined}
              className={`flex flex-col items-center justify-center gap-gutter-xs py-gutter-xs min-h-[44px] rounded-md transition-colors duration-state-change whitespace-nowrap ${
                active
                  ? 'text-light-primary'
                  : 'text-light-on-surface-variant hover:text-light-primary'
              }`}
            >
              <span
                className={`material-symbols-outlined text-title-lg ${
                  active ? 'material-symbols-filled' : ''
                }`}
                aria-hidden="true"
              >
                {tab.icon}
              </span>
              <span className="font-label text-label-sm">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export const DesktopSidebar: React.FC = () => {
  const { screen, navigate, state } = useApp();

  return (
    <aside
      aria-label="桌機導覽側欄"
      className="hidden lg:flex flex-col justify-between w-72 shrink-0 bg-light-surface-container-lowest border-r-2 border-light-outline-variant p-6 sticky top-0 h-screen"
    >
      <div className="flex flex-col gap-6">
        <button
          type="button"
          onClick={() => navigate('home')}
          className="flex items-center justify-between text-left group"
        >
          <div className="flex items-center gap-2">
            <span className="font-headline text-headline-lg text-light-primary tracking-tight">
              華KUS
            </span>
            <span className="inline-flex items-center justify-center px-2 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container">
              <span
                className="material-symbols-outlined material-symbols-filled text-body-md"
                aria-hidden="true"
              >
                workspace_premium
              </span>
            </span>
          </div>
          <span className="font-mono text-label-md text-light-primary tabular-nums">
            Lv.{state.userLevel}
          </span>
        </button>

        <div className="flex flex-col gap-1.5">
          <span className="px-3 font-label text-label-sm text-light-on-surface-variant">
            主要分頁
          </span>
          {PRIMARY_TABS.map((tab) => {
            const active = screen === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => navigate(tab.id)}
                aria-current={active ? 'page' : undefined}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-label text-label-lg transition-all duration-state-change whitespace-nowrap ${
                  active
                    ? 'bg-light-primary-container text-light-on-primary shadow-sm border-2 border-b-4 border-light-primary'
                    : 'text-light-on-surface hover:bg-light-surface-container-low border-2 border-transparent'
                }`}
              >
                <span
                  className={`material-symbols-outlined text-title-lg ${
                    active ? 'material-symbols-filled' : ''
                  }`}
                  aria-hidden="true"
                >
                  {tab.icon}
                </span>
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-1.5">
          <span className="px-3 font-label text-label-sm text-light-on-surface-variant">
            華岡專屬功能
          </span>
          {CAMPUS_SHORTCUTS.map((item) => {
            const active = screen === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.id)}
                className={`flex items-center gap-3 px-3.5 py-2 rounded-xl font-label text-label-md transition-colors duration-state-change whitespace-nowrap ${
                  active
                    ? 'bg-light-secondary-container text-light-on-secondary-container border-2 border-b-4 border-light-on-secondary-container'
                    : 'text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-primary border-2 border-transparent'
                }`}
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="rounded-xl bg-light-surface-container-low border-2 border-light-outline-variant p-4 flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <span className="font-label text-label-sm text-light-on-surface-variant">
            今日累積專注
          </span>
          <span className="font-mono text-mono-md text-light-primary tabular-nums">
            {state.todayMinutes} min
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="font-label text-label-sm text-light-on-surface-variant">
            全校抗風能量
          </span>
          <span className="font-mono text-label-md text-light-secondary tabular-nums">
            {state.collectiveEnergy}%
          </span>
        </div>
      </div>
    </aside>
  );
};
