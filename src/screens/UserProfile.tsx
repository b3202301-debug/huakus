import React, { useState } from 'react';
import { AppImage } from '../components/AppImage';
import { BottomNav } from '../components/BottomNav';
import { useApp } from '../context/AppContext';
import { STITCH_IMAGES } from '../data/initialData';

export const UserProfile: React.FC = () => {
  const { state, navigate, redeemSnack, updateProfile, resetDemoState } = useApp();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [showAllAchievements, setShowAllAchievements] = useState(false);

  const [draftName, setDraftName] = useState(state.userName);
  const [draftDept, setDraftDept] = useState(state.department);
  const [draftTitle, setDraftTitle] = useState(state.userTitle);

  const unlockedLandmarks = state.landmarks.filter((l) => l.unlocked).length;
  const unlockedAchievementsCount = state.achievements.filter((a) => a.unlocked).length;
  const snackPct = Math.min(100, Math.round((state.snackStamps / 5) * 100));

  const displayedAchievements = showAllAchievements
    ? state.achievements
    : state.achievements.slice(0, 4);

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(draftName, draftDept, draftTitle);
    setSettingsOpen(false);
  };

  return (
    <div className="min-h-screen w-full max-w-md lg:max-w-3xl mx-auto bg-light-surface flex flex-col justify-between pb-24 lg:pb-10">
      <div>
        {/* Top Profile Header */}
        <header className="bg-light-primary-container text-light-on-primary px-page-margin md:px-6 pt-gutter-lg pb-gutter-xl rounded-b-xl flex flex-col gap-gutter-lg">
          <div className="flex items-center justify-between">
            <span className="font-headline text-headline-lg-mobile text-light-on-primary">
              我的華岡檔案
            </span>
            <button
              type="button"
              onClick={() => {
                setDraftName(state.userName);
                setDraftDept(state.department);
                setDraftTitle(state.userTitle);
                setSettingsOpen(true);
              }}
              aria-label="帳號設定"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-lowest text-light-primary border-2 border-b-4 border-light-outline-variant shadow-sm active:border-b-2 active:translate-y-0.5 transition-transform duration-state-change"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                settings
              </span>
            </button>
          </div>

          <div className="flex items-center gap-gutter-md">
            <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-light-secondary-container bg-light-surface-container shrink-0">
              <AppImage
                src={STITCH_IMAGES.mascotDeerAvatar}
                alt="華岡肝帝頭像"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <div className="flex items-center gap-gutter-sm">
                <h1 className="font-title text-title-lg text-light-on-primary">
                  華岡肝帝 · {state.userName}
                </h1>
                <span
                  role="status"
                  className="inline-flex items-center justify-center px-gutter-sm py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container border border-light-on-secondary-container/20"
                >
                  <span className="font-label text-label-sm tabular-nums">
                    Lv.{state.userLevel}
                  </span>
                </span>
              </div>
              <p className="font-body text-body-sm text-light-on-primary-container">
                稱號：{state.userTitle} · {state.department}
              </p>
            </div>
          </div>

          {/* 3-Column Stats Strip */}
          <div className="grid grid-cols-3 gap-gutter-sm">
            <div className="rounded-xl bg-light-surface-container-lowest/15 p-gutter-sm flex flex-col items-center text-center">
              <span className="font-mono text-mono-md text-light-on-primary tabular-nums">
                {state.totalHours}h
              </span>
              <span className="font-label text-label-sm text-light-on-primary-container">
                累積肝度
              </span>
            </div>
            <div className="rounded-xl bg-light-surface-container-lowest/15 p-gutter-sm flex flex-col items-center text-center">
              <span className="font-mono text-mono-md text-light-on-primary tabular-nums">
                {state.streakDays} 天
              </span>
              <span className="font-label text-label-sm text-light-on-primary-container">
                連續開卷
              </span>
            </div>
            <div className="rounded-xl bg-light-surface-container-lowest/15 p-gutter-sm flex flex-col items-center text-center">
              <span className="font-mono text-mono-md text-light-on-primary tabular-nums">
                {unlockedLandmarks} / {state.landmarks.length}
              </span>
              <span className="font-label text-label-sm text-light-on-primary-container">
                解鎖地標
              </span>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="px-page-margin md:px-6 pt-gutter-lg flex flex-col gap-gutter-md">
          {/* Late-night Snack Reward Card */}
          <article className="rounded-xl bg-light-surface-container-lowest text-light-on-surface p-gutter-lg shadow-sm border-2 border-light-outline-variant flex flex-col gap-gutter-md">
            <header className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-gutter-sm">
                <span
                  className="material-symbols-outlined material-symbols-filled text-headline-md text-light-tertiary"
                  aria-hidden="true"
                >
                  local_cafe
                </span>
                <div>
                  <h2 className="font-title text-title-md text-light-on-surface">
                    美食街宵夜集點
                  </h2>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {state.snackStamps >= 5
                      ? `集滿了！已累計兌換 ${state.redeemedDrinks} 杯虛擬珍奶`
                      : `再撐 ${5 - state.snackStamps} 場專注即可兌換虛擬珍奶`}
                  </p>
                </div>
              </div>
              <span className="font-mono text-mono-md text-light-primary tabular-nums shrink-0">
                {state.snackStamps} / 5
              </span>
            </header>

            <div className="w-full h-3 rounded-full bg-light-surface-container-highest overflow-hidden">
              <div
                className="h-full rounded-full bg-light-secondary-container transition-all duration-surface-enter"
                style={{ width: `${snackPct}%` }}
              />
            </div>

            <button
              type="button"
              onClick={redeemSnack}
              className={`w-full py-gutter-sm min-h-[44px] rounded-full border-2 border-b-4 active:border-b-2 active:translate-y-0.5 transition-transform duration-state-change ${
                state.snackStamps >= 5
                  ? 'bg-light-secondary-container text-light-on-secondary-container border-light-on-secondary-container'
                  : 'bg-light-primary text-light-on-primary border-light-on-surface hover:bg-light-primary-container'
              }`}
            >
              <span className="font-label text-label-md">
                {state.snackStamps >= 5 ? '立即兌換虛擬珍奶' : '馬上再刷一場領宵夜'}
              </span>
            </button>
          </article>

          {/* All-Pass Achievement Wall */}
          <article className="rounded-xl bg-light-surface-container-lowest text-light-on-surface p-gutter-lg shadow-sm border-2 border-light-outline-variant flex flex-col gap-gutter-md">
            <header className="flex items-center justify-between">
              <h2 className="font-title text-title-md text-light-on-surface">歐趴成就牆</h2>
              <button
                type="button"
                onClick={() => setShowAllAchievements((v) => !v)}
                className="font-label text-label-sm text-light-primary tabular-nums hover:underline"
              >
                已解鎖 {unlockedAchievementsCount} / {state.achievements.length} ·{' '}
                {showAllAchievements ? '收合' : '展開全部'}
              </button>
            </header>

            <div className="grid grid-cols-2 gap-gutter-sm">
              {displayedAchievements.map((ach) => {
                const iconColor =
                  ach.color === 'primary'
                    ? 'text-light-primary'
                    : ach.color === 'secondary'
                      ? 'text-light-secondary'
                      : 'text-light-tertiary';
                return (
                  <div
                    key={ach.id}
                    className={`p-gutter-md rounded-xl border flex items-center gap-gutter-sm transition-opacity ${
                      ach.unlocked
                        ? 'bg-light-surface-container-low border-light-outline-variant'
                        : 'bg-light-surface-container-high/50 border-light-outline-variant/60 opacity-60'
                    }`}
                  >
                    <span
                      className={`material-symbols-outlined text-title-lg ${
                        ach.unlocked
                          ? `material-symbols-filled ${iconColor}`
                          : 'text-light-on-surface-variant'
                      }`}
                      aria-hidden="true"
                    >
                      {ach.unlocked ? ach.icon : 'lock'}
                    </span>
                    <div className="flex flex-col min-w-0">
                      <span className="font-label text-label-md text-light-on-surface truncate">
                        {ach.title}
                      </span>
                      <span className="font-body text-body-sm text-light-on-surface-variant truncate">
                        {ach.desc}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </article>
        </main>
      </div>

      {/* Settings Modal */}
      {settingsOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="華岡帳號設定"
          className="fixed inset-0 z-50 bg-light-on-surface/60 flex items-center justify-center p-page-margin"
        >
          <div className="w-full max-w-md rounded-xl bg-light-surface-container-lowest text-light-on-surface p-gutter-xl border-2 border-light-primary shadow-2xl flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between">
              <h2 className="font-title text-title-lg text-light-on-surface">
                修改華岡檔案
              </h2>
              <button
                type="button"
                onClick={() => setSettingsOpen(false)}
                aria-label="關閉設定"
                className="w-9 h-9 rounded-full bg-light-surface-container text-light-on-surface flex items-center justify-center"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <form onSubmit={handleSaveSettings} className="flex flex-col gap-gutter-sm">
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  暱稱
                </span>
                <input
                  type="text"
                  value={draftName}
                  onChange={(e) => setDraftName(e.target.value)}
                  className="rounded-xl border-2 border-light-outline-variant bg-light-surface-container px-3 py-2 font-body text-body-md text-light-on-surface"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  所屬系所
                </span>
                <select
                  value={draftDept}
                  onChange={(e) => setDraftDept(e.target.value)}
                  className="rounded-xl border-2 border-light-outline-variant bg-light-surface-container px-3 py-2 font-body text-body-md text-light-on-surface"
                >
                  <option value="資傳系">資傳系</option>
                  <option value="大傳系">大傳系</option>
                  <option value="國貿系">國貿系</option>
                  <option value="廣告系">廣告系</option>
                  <option value="法律系">法律系</option>
                  <option value="企管系">企管系</option>
                </select>
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  個性稱號
                </span>
                <input
                  type="text"
                  value={draftTitle}
                  onChange={(e) => setDraftTitle(e.target.value)}
                  className="rounded-xl border-2 border-light-outline-variant bg-light-surface-container px-3 py-2 font-body text-body-md text-light-on-surface"
                />
              </label>

              <button
                type="submit"
                className="mt-2 w-full py-gutter-sm rounded-full bg-light-primary text-light-on-primary border-2 border-b-4 border-light-on-surface font-label text-label-md"
              >
                儲存設定
              </button>
            </form>

            <div className="pt-2 border-t border-light-outline-variant flex items-center justify-between">
              <button
                type="button"
                onClick={() => navigate('timer')}
                className="font-label text-label-sm text-light-primary hover:underline"
              >
                前往專注計時
              </button>
              <button
                type="button"
                onClick={() => {
                  resetDemoState();
                  setSettingsOpen(false);
                }}
                className="font-label text-label-sm text-light-error hover:underline"
              >
                重置初始進度
              </button>
            </div>
          </div>
        </div>
      )}

      <BottomNav />
    </div>
  );
};
