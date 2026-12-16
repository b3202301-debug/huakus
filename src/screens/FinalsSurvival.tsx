import React from 'react';
import { useApp } from '../context/AppContext';

export const FinalsSurvival: React.FC = () => {
  const { state, navigate, setActiveSurvivalRoom } = useApp();

  const activeRoom =
    state.survivalRooms.find((r) => r.id === state.activeSurvivalRoomId) ??
    state.survivalRooms[0];

  const otherRooms = state.survivalRooms.filter((r) => r.id !== activeRoom.id);

  return (
    <div className="min-h-screen w-full max-w-md lg:max-w-3xl mx-auto bg-light-surface flex flex-col justify-between pb-gutter-xl">
      <div>
        {/* Top Contextual Header */}
        <header className="bg-light-primary-container text-light-on-primary px-page-margin md:px-6 pt-gutter-lg pb-gutter-xl rounded-b-xl flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => navigate('home')}
              aria-label="返回"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-lowest text-light-primary border-2 border-b-4 border-light-outline-variant shadow-sm active:border-b-2 active:translate-y-0.5 transition-transform duration-state-change shrink-0"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                arrow_back
              </span>
            </button>

            <h1 className="font-title text-title-lg text-light-on-primary">期末必修求生房</h1>

            <span
              role="status"
              className="inline-flex items-center justify-center px-gutter-md py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container border border-light-on-secondary-container/20 whitespace-nowrap shrink-0"
            >
              <span className="font-label text-label-sm">考前倒數 5天</span>
            </span>
          </div>

          {/* Active Subject Room Banner */}
          <div className="rounded-xl bg-light-surface-container-lowest/15 p-gutter-md flex items-center justify-between gap-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              <span
                className="material-symbols-outlined material-symbols-filled text-headline-md text-light-secondary-container"
                aria-hidden="true"
              >
                menu_book
              </span>
              <div className="flex flex-col">
                <span className="font-title text-title-md text-light-on-primary">
                  {activeRoom.roomName}
                </span>
                <span className="font-body text-body-sm text-light-on-primary-container">
                  目前 {activeRoom.activeCount} 位文化同學一起開肝求歐趴
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="px-page-margin md:px-6 pt-gutter-lg flex flex-col gap-gutter-md">
          {/* Senior Tip Drop Card */}
          <article className="rounded-xl bg-light-surface-container-lowest text-light-on-surface p-gutter-lg shadow-sm border-2 border-light-outline-variant flex flex-col gap-gutter-md">
            <header className="flex items-center justify-between">
              <div className="flex items-center gap-gutter-sm">
                <span
                  className="material-symbols-outlined material-symbols-filled text-headline-md text-light-secondary"
                  aria-hidden="true"
                >
                  auto_awesome
                </span>
                <h2 className="font-title text-title-md text-light-on-surface">
                  學長姐秘笈掉落區
                </h2>
              </div>
              <span className="font-label text-label-sm text-light-primary whitespace-nowrap">
                {activeRoom.isNextTipUnlocked ? '已解鎖全部秘笈' : '專注滿 25分 解鎖'}
              </span>
            </header>

            <div className="p-gutter-md rounded-xl bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-light-primary">
                {activeRoom.seniorTipAuthor}
              </span>
              <p className="font-body text-body-md text-light-on-surface text-pretty">
                {activeRoom.seniorTip}
              </p>
            </div>

            {activeRoom.isNextTipUnlocked ? (
              <div className="p-gutter-md rounded-xl bg-light-secondary-container/25 border border-light-secondary-container flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-secondary">
                  已解鎖 · {activeRoom.lockedTipTitle}
                </span>
                <p className="font-body text-body-md text-light-on-surface text-pretty">
                  {activeRoom.unlockedNextTip}
                </p>
              </div>
            ) : (
              <div className="p-gutter-md rounded-xl bg-light-surface-container-low border border-light-outline-variant flex items-center justify-between gap-2">
                <div className="flex items-center gap-gutter-sm">
                  <span
                    className="material-symbols-outlined text-title-lg text-light-on-surface-variant"
                    aria-hidden="true"
                  >
                    lock
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    {activeRoom.lockedTipTitle}
                  </span>
                </div>
                <span className="font-mono text-mono-md text-light-primary tabular-nums shrink-0">
                  25:00
                </span>
              </div>
            )}
          </article>

          {/* Other Hot Survival Rooms */}
          <section className="flex flex-col gap-gutter-sm" aria-label="熱門求生房">
            <h2 className="font-title text-title-md text-light-on-surface">
              切換其他必修急救室
            </h2>

            <div className="grid grid-cols-2 gap-gutter-sm">
              {otherRooms.map((room) => (
                <button
                  key={room.id}
                  type="button"
                  onClick={() => setActiveSurvivalRoom(room.id)}
                  className="text-left p-gutter-md rounded-xl bg-light-surface-container-lowest border-2 border-b-4 border-light-outline-variant hover:border-light-primary active:border-b-2 active:translate-y-0.5 transition-all flex flex-col gap-gutter-xs"
                >
                  <span className="font-title text-title-md text-light-on-surface">
                    {room.subject}求生房
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    {room.activeCount} 人開肝中
                  </span>
                </button>
              ))}
            </div>
          </section>
        </main>
      </div>

      {/* Bottom CTA */}
      <footer className="px-page-margin md:px-6 pt-gutter-lg">
        <button
          type="button"
          onClick={() =>
            navigate('timer', { subjectLabel: activeRoom.roomName })
          }
          className="w-full py-gutter-md rounded-full bg-light-primary text-light-on-primary border-2 border-b-4 border-light-on-surface shadow-md hover:bg-light-primary-container active:border-b-2 active:translate-y-0.5 transition-transform duration-state-change"
        >
          <span className="font-label text-label-lg">
            加入{activeRoom.subject}求生 · 開始 25:00
          </span>
        </button>
      </footer>
    </div>
  );
};
