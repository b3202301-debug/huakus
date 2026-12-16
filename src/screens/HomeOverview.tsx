import React, { useState } from 'react';
import { AppImage } from '../components/AppImage';
import { BottomNav } from '../components/BottomNav';
import { useApp } from '../context/AppContext';
import { STITCH_IMAGES } from '../data/initialData';

export const HomeOverview: React.FC = () => {
  const { state, navigate, claimDailyMission, markNotificationsRead } = useApp();
  const [notifOpen, setNotifOpen] = useState(false);

  const unreadCount = state.notifications.filter((n) => !n.read).length;

  const openNotifications = () => {
    setNotifOpen(true);
    markNotificationsRead();
  };

  return (
    <div className="min-h-screen w-full max-w-md lg:max-w-3xl mx-auto bg-light-surface flex flex-col justify-between pb-24 lg:pb-10">
      <div>
        {/* Top Brand Header + Hero Illustration */}
        <header className="relative bg-light-primary-container text-light-on-primary pt-gutter-lg pb-gutter-xl px-page-margin md:px-6 rounded-b-xl overflow-hidden">
          <AppImage
            src={STITCH_IMAGES.mascotDeerCampus}
            alt="華KUS 梅花鹿與華岡校園"
            className="absolute inset-0 w-full h-full object-cover opacity-85"
            fallbackIcon="forest"
          />
          <div className="absolute inset-0 bg-light-primary/60" />

          <div className="relative z-10 flex items-center justify-between mb-gutter-lg">
            <div className="flex items-center gap-gutter-sm">
              <span className="font-headline text-headline-lg-mobile text-light-on-primary tracking-tight">
                華KUS
              </span>
              <button
                type="button"
                onClick={() => navigate('profile')}
                aria-label="查看個人等級徽章"
                className="inline-flex items-center justify-center px-gutter-sm py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container hover:scale-105 transition-transform duration-state-change"
              >
                <span
                  className="material-symbols-outlined material-symbols-filled text-body-md"
                  aria-hidden="true"
                >
                  workspace_premium
                </span>
              </button>
            </div>

            <button
              type="button"
              onClick={openNotifications}
              aria-label="通知中心"
              className="relative inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-lowest text-light-primary border-2 border-b-4 border-light-outline-variant shadow-sm active:border-b-2 active:translate-y-0.5 transition-transform duration-state-change"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                notifications
              </span>
              {unreadCount > 0 && (
                <span
                  role="status"
                  aria-label="新通知"
                  className="absolute top-1.5 right-1.5 inline-block w-2 h-2 rounded-full bg-brand-coral"
                />
              )}
            </button>
          </div>

          {/* Hero Focus Metric */}
          <div className="relative z-10 flex flex-col gap-gutter-xs pt-gutter-sm pb-gutter-xs max-w-xs md:max-w-md">
            <span className="font-label text-label-md text-light-on-primary-container">
              今日份肝度 (專注時間)
            </span>
            <div className="flex items-baseline gap-gutter-sm">
              <span className="font-mono text-mono-lg-mobile text-light-on-primary tabular-nums">
                {state.todayMinutes}
              </span>
              <span className="font-title text-title-md text-light-on-primary-container">
                min
              </span>
              <span
                role="status"
                className="inline-flex items-center justify-center px-gutter-sm py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container border border-light-on-secondary-container/20"
              >
                <span className="font-label text-label-sm tabular-nums">↑ 20% 穩了</span>
              </span>
            </div>
            <p className="font-body text-body-sm text-light-on-primary-container text-pretty">
              陽明山妖風再大，專注力照樣拉滿！
            </p>
          </div>
        </header>

        {/* Main Content */}
        <main className="px-page-margin md:px-6 pt-gutter-lg flex flex-col gap-gutter-md">
          {/* Quick Action Row */}
          <section className="grid grid-cols-2 gap-gutter-md" aria-label="快速開始">
            <button
              type="button"
              onClick={() => navigate('timer')}
              className="text-left rounded-xl bg-light-secondary-container text-light-on-secondary-container p-gutter-lg border-2 border-b-4 border-light-on-secondary-container shadow-md flex flex-col justify-between gap-gutter-sm hover:opacity-95 active:border-b-2 active:translate-y-0.5 transition-transform duration-state-change ease-state-change"
            >
              <div className="flex items-center justify-between w-full">
                <span
                  className="material-symbols-outlined material-symbols-filled text-headline-md"
                  aria-hidden="true"
                >
                  bolt
                </span>
                <span className="font-label text-label-sm px-gutter-sm py-gutter-xs rounded-full bg-light-primary text-light-on-primary whitespace-nowrap">
                  GO!
                </span>
              </div>
              <div>
                <h2 className="font-title text-title-md text-light-on-secondary-container">
                  開卷計時
                </h2>
                <p className="font-body text-body-sm text-light-on-secondary-container/80">
                  25:00 拒絕躺平
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => navigate('room')}
              className="text-left rounded-xl bg-light-surface-container-lowest text-light-on-surface p-gutter-lg shadow-md border-2 border-b-4 border-light-primary flex flex-col justify-between gap-gutter-sm hover:bg-light-surface-container-low active:border-b-2 active:translate-y-0.5 transition-transform duration-state-change ease-state-change"
            >
              <div className="flex items-center justify-between w-full">
                <span
                  className="material-symbols-outlined text-headline-md text-light-primary"
                  aria-hidden="true"
                >
                  groups
                </span>
                <span
                  role="status"
                  className="inline-flex items-center justify-center px-gutter-sm py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container whitespace-nowrap"
                >
                  <span className="font-label text-label-sm tabular-nums">6人開肝</span>
                </span>
              </div>
              <div>
                <h2 className="font-title text-title-md text-light-on-surface">揪團捲起來</h2>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  互相監督不滑手機
                </p>
              </div>
            </button>
          </section>

          {/* Daily Mission & Campus Weather Grid on Desktop */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
            {/* Daily Mission Card */}
            <article
              onClick={() => {
                if (!state.dailyMissionCompleted) {
                  navigate('timer', { subjectLabel: '曉峰支線任務挑戰' });
                } else if (!state.dailyMissionClaimed) {
                  claimDailyMission();
                }
              }}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  if (!state.dailyMissionCompleted) {
                    navigate('timer', { subjectLabel: '曉峰支線任務挑戰' });
                  } else if (!state.dailyMissionClaimed) {
                    claimDailyMission();
                  }
                }
              }}
              className="rounded-xl bg-light-surface-container-lowest text-light-on-surface p-gutter-lg shadow-sm border-2 border-light-outline-variant flex items-center justify-between gap-gutter-md cursor-pointer hover:bg-light-surface-container-low transition-colors duration-state-change"
            >
              <div className="flex items-center gap-gutter-md">
                <div className="w-12 h-12 rounded-lg bg-light-tertiary-container text-light-on-tertiary-container flex items-center justify-center shrink-0">
                  <span
                    className="material-symbols-outlined material-symbols-filled text-headline-md"
                    aria-hidden="true"
                  >
                    redeem
                  </span>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-title text-title-md text-light-on-surface">
                    今日支線任務
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    在曉峰或宿舍撐完 1 場專注
                  </p>
                </div>
              </div>
              <div className="flex flex-col items-end gap-gutter-xs shrink-0">
                <span className="font-mono text-mono-md text-light-primary tabular-nums">
                  {state.dailyMissionCompleted ? '1 / 1' : '0 / 1'}
                </span>
                {state.dailyMissionCompleted && !state.dailyMissionClaimed ? (
                  <button
                    type="button"
                    onClick={claimDailyMission}
                    className="px-2.5 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm border border-light-on-secondary-container/30 hover:opacity-90 whitespace-nowrap"
                  >
                    領取 +50 EXP
                  </button>
                ) : (
                  <span className="font-label text-label-sm text-light-secondary whitespace-nowrap">
                    {state.dailyMissionClaimed ? '已領取 EXP' : '+50 EXP'}
                  </span>
                )}
              </div>
            </article>

            {/* Campus Weather & Collective Energy Card */}
            <article
              onClick={() => navigate('department-war')}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') navigate('department-war');
              }}
              className="rounded-xl bg-light-surface-container-lowest text-light-on-surface p-gutter-lg shadow-sm border-2 border-light-outline-variant flex flex-col justify-between gap-gutter-md cursor-pointer hover:bg-light-surface-container-low transition-colors duration-state-change"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-gutter-md">
                  <div className="w-12 h-12 rounded-lg bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center shrink-0">
                    <span
                      className="material-symbols-outlined material-symbols-filled text-headline-md"
                      aria-hidden="true"
                    >
                      air
                    </span>
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <h3 className="font-title text-title-md text-light-on-surface">
                      華岡即時氣象
                    </h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      陽明山起霧中 · 全校抗風能量
                    </p>
                  </div>
                </div>
                <span className="font-mono text-mono-md text-light-primary tabular-nums">
                  {state.collectiveEnergy}%
                </span>
              </div>
              <div className="w-full h-3 rounded-full bg-light-surface-container-highest overflow-hidden">
                <div
                  className="h-full rounded-full bg-light-primary transition-all duration-surface-enter"
                  style={{ width: `${state.collectiveEnergy}%` }}
                />
              </div>
            </article>
          </div>

          {/* CCU Feature Shortcuts */}
          <section className="flex flex-col gap-gutter-sm" aria-label="華岡特色專區">
            <h3 className="font-title text-title-md text-light-on-surface">華岡特色專區</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter-sm">
              <button
                type="button"
                onClick={() => navigate('radio')}
                className="p-gutter-md rounded-xl bg-light-surface-container-lowest border-2 border-b-4 border-light-outline-variant flex items-center gap-gutter-sm hover:bg-light-surface-container-low active:border-b-2 active:translate-y-0.5 transition-transform duration-state-change min-h-[52px]"
              >
                <span
                  className="material-symbols-outlined text-title-lg text-light-primary"
                  aria-hidden="true"
                >
                  radio
                </span>
                <span className="font-label text-label-md text-light-on-surface whitespace-nowrap">
                  華岡匿名電波
                </span>
              </button>

              <button
                type="button"
                onClick={() => navigate('department-war')}
                className="p-gutter-md rounded-xl bg-light-surface-container-lowest border-2 border-b-4 border-light-outline-variant flex items-center gap-gutter-sm hover:bg-light-surface-container-low active:border-b-2 active:translate-y-0.5 transition-transform duration-state-change min-h-[52px]"
              >
                <span
                  className="material-symbols-outlined text-title-lg text-light-secondary"
                  aria-hidden="true"
                >
                  flag
                </span>
                <span className="font-label text-label-md text-light-on-surface whitespace-nowrap">
                  華岡共築計畫
                </span>
              </button>

              <button
                type="button"
                onClick={() => navigate('bus-morning')}
                className="p-gutter-md rounded-xl bg-light-surface-container-lowest border-2 border-b-4 border-light-outline-variant flex items-center gap-gutter-sm hover:bg-light-surface-container-low active:border-b-2 active:translate-y-0.5 transition-transform duration-state-change min-h-[52px]"
              >
                <span
                  className="material-symbols-outlined text-title-lg text-light-tertiary"
                  aria-hidden="true"
                >
                  directions_bus
                </span>
                <span className="font-label text-label-md text-light-on-surface whitespace-nowrap">
                  公車＆早八
                </span>
              </button>

              <button
                type="button"
                onClick={() => navigate('finals-survival')}
                className="p-gutter-md rounded-xl bg-light-surface-container-lowest border-2 border-b-4 border-light-outline-variant flex items-center gap-gutter-sm hover:bg-light-surface-container-low active:border-b-2 active:translate-y-0.5 transition-transform duration-state-change min-h-[52px]"
              >
                <span
                  className="material-symbols-outlined text-title-lg text-light-primary"
                  aria-hidden="true"
                >
                  menu_book
                </span>
                <span className="font-label text-label-md text-light-on-surface whitespace-nowrap">
                  期末求生房
                </span>
              </button>
            </div>
          </section>
        </main>
      </div>

      {/* Notifications Modal */}
      {notifOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="華岡通知中心"
          className="fixed inset-0 z-50 bg-light-on-surface/60 flex items-center justify-center p-page-margin"
        >
          <div className="w-full max-w-md rounded-xl bg-light-surface-container-lowest text-light-on-surface p-gutter-xl border-2 border-light-primary shadow-2xl flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between">
              <h2 className="font-title text-title-lg text-light-on-surface">華岡即時通報</h2>
              <button
                type="button"
                onClick={() => setNotifOpen(false)}
                aria-label="關閉通知"
                className="w-9 h-9 rounded-full bg-light-surface-container text-light-on-surface flex items-center justify-center"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <div className="flex flex-col gap-gutter-sm max-h-80 overflow-y-auto">
              {state.notifications.map((n) => (
                <div
                  key={n.id}
                  className="p-gutter-md rounded-xl bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-label text-label-md text-light-primary">
                      {n.title}
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant shrink-0">
                      {n.time}
                    </span>
                  </div>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {n.body}
                  </p>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setNotifOpen(false)}
              className="w-full py-gutter-sm rounded-full bg-light-primary text-light-on-primary border-2 border-b-4 border-light-on-surface active:border-b-2 active:translate-y-0.5 transition-transform duration-state-change font-label text-label-md"
            >
              收到，繼續開肝！
            </button>
          </div>
        </div>
      )}

      <BottomNav />
    </div>
  );
};
