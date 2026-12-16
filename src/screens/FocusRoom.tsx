import React, { useEffect, useState } from 'react';
import { AppImage } from '../components/AppImage';
import { useApp } from '../context/AppContext';
import { STITCH_IMAGES } from '../data/initialData';

const ROOM_MEMBERS = [
  { name: '梅花鹿 (你)', dept: '資傳系', status: '正在爆肝統計學', avatar: STITCH_IMAGES.mascotDeerAvatar },
  { name: '藍鵲學姊', dept: '大傳系', status: '曉峰 4F 靠窗中', avatar: STITCH_IMAGES.mascotBlueMagpie },
  { name: '台灣獼猴', dept: '財金系', status: '抵抗大恩妖風中', avatar: STITCH_IMAGES.mascotMonkeyAvatar },
  { name: '國貿捲王', dept: '國貿系', status: '衝刺期末微積分', avatar: STITCH_IMAGES.mascotDeerAvatar },
  { name: '早八存活者', dept: '廣告系', status: '拒絕躺平刷題中', avatar: STITCH_IMAGES.mascotBlueMagpie },
];

export const FocusRoom: React.FC = () => {
  const { navigate, completeFocusSession, showToast } = useApp();
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [paused, setPaused] = useState(false);
  const [inviteOpen, setInviteOpen] = useState(false);
  const [membersOpen, setMembersOpen] = useState(false);
  const [cheeredNames, setCheeredNames] = useState<string[]>([]);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          const earned = completeFocusSession(25);
          showToast(`揪團 25 分鐘達陣！全房獲得 +${earned} EXP`);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [paused, completeFocusSession, showToast]);

  const m = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const s = String(secondsLeft % 60).padStart(2, '0');

  const handleLeave = () => {
    const elapsedMinutes = Math.floor((25 * 60 - secondsLeft) / 60);
    if (elapsedMinutes >= 1) {
      const earned = completeFocusSession(elapsedMinutes);
      showToast(`已結算 ${elapsedMinutes} 分鐘揪團專注 (+${earned} EXP)`);
    }
    navigate('home');
  };

  const handleCopyInvite = () => {
    try {
      void navigator.clipboard?.writeText('https://hwakus.ccu.edu/room/HWA-2026');
    } catch {
      // Ignore clipboard permission errors
    }
    showToast('已複製揪團連結：房間代碼 HWA-2026');
    setInviteOpen(false);
  };

  return (
    <div className="min-h-screen w-full max-w-md lg:max-w-3xl mx-auto bg-light-primary-container text-light-on-primary flex flex-col justify-between relative overflow-hidden lg:rounded-3xl lg:my-4 lg:min-h-[calc(100vh-2rem)]">
      {/* Top Bar + Participants */}
      <header className="relative z-10 px-page-margin md:px-6 pt-gutter-lg flex flex-col gap-gutter-lg">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={handleLeave}
            aria-label="返回"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-lowest text-light-primary border-2 border-b-4 border-light-outline-variant shadow-sm active:border-b-2 active:translate-y-0.5 transition-transform duration-state-change"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              arrow_back
            </span>
          </button>

          <h1 className="font-title text-title-lg text-light-on-primary">文化人開捲房！</h1>

          <button
            type="button"
            onClick={() => setInviteOpen(true)}
            aria-label="邀請好友"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-lowest text-light-primary border-2 border-b-4 border-light-outline-variant shadow-sm active:border-b-2 active:translate-y-0.5 transition-transform duration-state-change"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              person_add
            </span>
          </button>
        </div>

        {/* Participant Avatars Pill */}
        <button
          type="button"
          onClick={() => setMembersOpen(true)}
          aria-label="查看房間夥伴名單"
          className="flex items-center justify-center gap-gutter-sm py-gutter-sm px-gutter-md rounded-full bg-light-surface-container-lowest/15 self-center hover:bg-light-surface-container-lowest/25 transition-colors"
        >
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-light-secondary-container bg-light-surface-container">
            <AppImage
              src={STITCH_IMAGES.mascotDeerAvatar}
              alt="梅花鹿"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-light-surface-container-lowest bg-light-surface-container">
            <AppImage
              src={STITCH_IMAGES.mascotBlueMagpie}
              alt="藍鵲"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-light-surface-container-lowest bg-light-surface-container">
            <AppImage
              src={STITCH_IMAGES.mascotMonkeyAvatar}
              alt="台灣獼猴"
              className="w-full h-full object-cover"
            />
          </div>
          <span
            role="status"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-secondary-container text-light-on-secondary-container border-2 border-light-on-secondary-container/20"
          >
            <span className="font-label text-label-md tabular-nums">+2</span>
          </span>
        </button>
      </header>

      {/* Center Trio Illustration */}
      <main className="relative z-10 px-page-margin md:px-6 flex-1 flex flex-col items-center justify-center py-gutter-md">
        <div className="w-full max-w-lg rounded-xl overflow-hidden shadow-lg border-2 border-light-on-primary/30">
          <AppImage
            src={STITCH_IMAGES.mascotTrioRoom}
            alt="華KUS 三隻萌寵夥伴一起專注加油"
            className="w-full h-64 md:h-72 object-cover"
            fallbackLabel="文化人揪團專注中"
          />
        </div>
      </main>

      {/* Bottom Focus Room Control Sheet */}
      <footer className="relative z-10 px-page-margin md:px-6 pb-gutter-lg">
        <article className="rounded-xl bg-light-surface-container-lowest text-light-on-surface p-gutter-xl shadow-xl border-2 border-light-outline-variant flex flex-col items-center text-center gap-gutter-md">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container hover:opacity-90 transition-opacity"
          >
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              {paused ? 'pause_circle' : 'local_fire_department'}
            </span>
            <span className="font-label text-label-md">
              {paused ? '暫停休息中 (點擊繼續)' : '開肝倒數中...'}
            </span>
          </button>

          <div className="font-mono text-mono-lg-mobile text-light-primary tabular-nums">
            {m}:{s}
          </div>

          <p className="font-body text-body-md text-light-on-surface-variant text-balance">
            撐過這波早八，期末歐趴直接穩了！
          </p>

          <div className="w-full flex flex-col gap-gutter-sm">
            <button
              type="button"
              onClick={() => {
                const earned = completeFocusSession(25);
                showToast(`揪團 25 分鐘達陣！全房獲得 +${earned} EXP`);
                navigate('home');
              }}
              className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-sm rounded-full bg-light-secondary-container text-light-on-secondary-container border-2 border-b-4 border-light-on-secondary-container shadow-sm hover:opacity-95 active:border-b-2 active:translate-y-0.5 transition-transform duration-state-change ease-state-change"
            >
              <span className="font-label text-label-md">提前完賽結算 (+100 EXP)</span>
            </button>

            <button
              type="button"
              onClick={handleLeave}
              className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-light-primary text-light-on-primary border-2 border-b-4 border-light-on-surface shadow-md hover:bg-light-primary-container active:border-b-2 active:translate-y-0.5 transition-transform duration-state-change ease-state-change"
            >
              <span className="font-label text-label-lg">先撤了 (離開房間)</span>
            </button>
          </div>
        </article>
      </footer>

      {/* Invite Friends Modal */}
      {inviteOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="邀請文化同學加入專注房"
          className="fixed inset-0 z-50 bg-light-on-surface/60 flex items-center justify-center p-page-margin"
        >
          <div className="w-full max-w-md rounded-xl bg-light-surface-container-lowest text-light-on-surface p-gutter-xl border-2 border-light-primary shadow-2xl flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between">
              <h2 className="font-title text-title-lg text-light-on-surface">
                揪文化同學一起開捲
              </h2>
              <button
                type="button"
                onClick={() => setInviteOpen(false)}
                aria-label="關閉邀請"
                className="w-9 h-9 rounded-full bg-light-surface-container text-light-on-surface flex items-center justify-center"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  close
                </span>
              </button>
            </div>
            <div className="p-gutter-md rounded-xl bg-light-surface-container-low border border-light-outline-variant flex items-center justify-between">
              <span className="font-body text-body-md text-light-on-surface-variant">
                房間代碼
              </span>
              <span className="font-mono text-mono-md text-light-primary tabular-nums">
                HWA-2026
              </span>
            </div>
            <button
              type="button"
              onClick={handleCopyInvite}
              className="w-full py-gutter-md rounded-full bg-light-primary text-light-on-primary border-2 border-b-4 border-light-on-surface font-label text-label-lg"
            >
              複製揪團邀請連結
            </button>
          </div>
        </div>
      )}

      {/* Room Members Roster Modal */}
      {membersOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="房間共讀夥伴"
          className="fixed inset-0 z-50 bg-light-on-surface/60 flex items-center justify-center p-page-margin"
        >
          <div className="w-full max-w-md rounded-xl bg-light-surface-container-lowest text-light-on-surface p-gutter-xl border-2 border-light-primary shadow-2xl flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between">
              <h2 className="font-title text-title-lg text-light-on-surface">
                目前開肝夥伴 ({ROOM_MEMBERS.length} 人)
              </h2>
              <button
                type="button"
                onClick={() => setMembersOpen(false)}
                aria-label="關閉名單"
                className="w-9 h-9 rounded-full bg-light-surface-container text-light-on-surface flex items-center justify-center"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <div className="flex flex-col gap-gutter-sm max-h-80 overflow-y-auto">
              {ROOM_MEMBERS.map((member) => {
                const cheered = cheeredNames.includes(member.name);
                return (
                  <div
                    key={member.name}
                    className="p-gutter-sm rounded-xl bg-light-surface-container-low border border-light-outline-variant flex items-center justify-between gap-2"
                  >
                    <div className="flex items-center gap-gutter-sm">
                      <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-light-primary shrink-0">
                        <AppImage
                          src={member.avatar}
                          alt={member.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex flex-col">
                        <span className="font-label text-label-md text-light-on-surface">
                          {member.name} · {member.dept}
                        </span>
                        <span className="font-body text-body-sm text-light-on-surface-variant">
                          {member.status}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        if (!cheered) {
                          setCheeredNames((prev) => [...prev, member.name]);
                          showToast(`已替 ${member.name} 拍拍打氣！`);
                        }
                      }}
                      className={`px-3 py-1.5 rounded-full font-label text-label-sm border transition-colors whitespace-nowrap ${
                        cheered
                          ? 'bg-light-secondary-container text-light-on-secondary-container border-light-on-secondary-container/30'
                          : 'bg-light-surface-container text-light-primary border-light-primary'
                      }`}
                    >
                      {cheered ? '已打氣' : '拍拍'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
