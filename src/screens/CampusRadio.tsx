import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { RadioPost } from '../types';

const FILTER_TABS: Array<{ id: 'all' | RadioPost['category']; label: string }> = [
  { id: 'all', label: '全部頻率' },
  { id: '早八哀號', label: '早八哀號' },
  { id: '求歐趴', label: '求歐趴' },
  { id: '大恩奇遇', label: '大恩奇遇' },
  { id: '空位回報', label: '空位回報' },
];

export const CampusRadio: React.FC = () => {
  const { state, navigate, addRadioPost, toggleCheerPost } = useApp();
  const [filter, setFilter] = useState<'all' | RadioPost['category']>('all');
  const [draft, setDraft] = useState('');
  const [composeCat, setComposeCat] = useState<RadioPost['category']>('早八哀號');
  const [rulesOpen, setRulesOpen] = useState(false);

  const visiblePosts =
    filter === 'all'
      ? state.radioPosts
      : state.radioPosts.filter((p) => p.category === filter);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    addRadioPost(draft, filter === 'all' ? composeCat : filter);
    setDraft('');
  };

  return (
    <div className="min-h-screen w-full max-w-md lg:max-w-3xl mx-auto bg-light-surface flex flex-col justify-between pb-24">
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

            <h1 className="font-title text-title-lg text-light-on-primary">華岡匿名電波</h1>

            <button
              type="button"
              onClick={() => setRulesOpen(true)}
              aria-label="電台規則"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-lowest text-light-primary border-2 border-b-4 border-light-outline-variant shadow-sm active:border-b-2 active:translate-y-0.5 transition-transform duration-state-change"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                radio
              </span>
            </button>
          </div>

          {/* Live Frequency Banner */}
          <div className="rounded-xl bg-light-surface-container-lowest/15 p-gutter-md flex items-center justify-between gap-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              <span
                className="material-symbols-outlined material-symbols-filled text-headline-md text-light-secondary-container"
                aria-hidden="true"
              >
                graphic_eq
              </span>
              <div className="flex flex-col">
                <span className="font-mono text-mono-md text-light-on-primary tabular-nums">
                  FM 108.5
                </span>
                <span className="font-body text-body-sm text-light-on-primary-container">
                  陽明山深夜共鳴頻道 · 42 人收聽中
                </span>
              </div>
            </div>
            <span
              role="status"
              className="inline-flex items-center justify-center px-gutter-md py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container border border-light-on-secondary-container/20 shrink-0"
            >
              <span className="font-label text-label-sm">LIVE</span>
            </span>
          </div>
        </header>

        {/* Main Feed */}
        <main className="px-page-margin md:px-6 pt-gutter-lg flex flex-col gap-gutter-md">
          {/* Mood Filter Pills */}
          <div
            className="flex items-center gap-gutter-sm overflow-x-auto pb-gutter-xs"
            role="tablist"
            aria-label="電波頻道分類"
          >
            {FILTER_TABS.map((tab) => {
              const selected = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setFilter(tab.id)}
                  className={`shrink-0 px-gutter-md py-gutter-xs min-h-[38px] rounded-full border-2 whitespace-nowrap transition-colors duration-state-change ${
                    selected
                      ? 'bg-light-secondary-container text-light-on-secondary-container border-b-4 border-light-on-secondary-container'
                      : 'bg-light-surface-container-lowest text-light-on-surface-variant border-light-outline-variant hover:border-light-primary'
                  }`}
                >
                  <span className="font-label text-label-sm">{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Anonymous Broadcast Cards */}
          <div className="flex flex-col gap-gutter-md">
            {visiblePosts.map((post) => (
              <article
                key={post.id}
                className="rounded-xl bg-light-surface-container-lowest text-light-on-surface p-gutter-lg shadow-sm border-2 border-light-outline-variant flex flex-col gap-gutter-sm"
              >
                <header className="flex items-center justify-between">
                  <span className="font-label text-label-sm text-light-primary">
                    {post.alias}
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    {post.timeLabel}
                  </span>
                </header>
                <p className="font-body text-body-md text-light-on-surface text-pretty">
                  {post.content}
                </p>
                <footer className="flex items-center justify-between pt-gutter-xs">
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    {post.tag}
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleCheerPost(post.id)}
                    className={`inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs min-h-[38px] rounded-full border-2 border-b-4 active:border-b-2 active:translate-y-0.5 transition-transform duration-state-change whitespace-nowrap ${
                      post.liked
                        ? 'bg-light-secondary-container text-light-on-secondary-container border-light-on-secondary-container'
                        : 'bg-light-surface-container text-light-primary border-light-primary'
                    }`}
                  >
                    <span
                      className="material-symbols-outlined material-symbols-filled text-body-md"
                      aria-hidden="true"
                    >
                      {post.reactionIcon}
                    </span>
                    <span className="font-label text-label-sm tabular-nums">
                      {post.reactionLabel} {post.count}
                    </span>
                  </button>
                </footer>
              </article>
            ))}
          </div>
        </main>
      </div>

      {/* Bottom Broadcast Input Dock */}
      <footer className="fixed bottom-0 left-0 right-0 max-w-md lg:max-w-3xl lg:left-72 mx-auto bg-light-surface-container-lowest border-t-2 border-light-outline-variant px-page-margin py-gutter-md z-30">
        <form onSubmit={handleSubmit} className="flex items-center gap-gutter-sm">
          {filter === 'all' && (
            <select
              value={composeCat}
              onChange={(e) => setComposeCat(e.target.value as RadioPost['category'])}
              aria-label="選擇發射標籤"
              className="rounded-full bg-light-surface-container border-2 border-light-outline-variant px-3 py-gutter-sm font-label text-label-sm text-light-primary focus:border-light-primary shrink-0"
            >
              <option value="早八哀號">#早八哀號</option>
              <option value="求歐趴">#求歐趴</option>
              <option value="大恩奇遇">#大恩奇遇</option>
              <option value="空位回報">#空位回報</option>
            </select>
          )}
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="投遞匿名心聲到華岡電波..."
            aria-label="輸入匿名心聲"
            className="flex-1 min-w-0 rounded-full bg-light-surface-container border-2 border-light-outline-variant px-gutter-lg py-gutter-sm font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus-visible:ring-2 focus-visible:ring-light-primary focus:border-light-primary"
          />
          <button
            type="submit"
            className="px-gutter-lg py-gutter-sm min-h-[44px] rounded-full bg-light-primary text-light-on-primary border-2 border-b-4 border-light-on-surface shrink-0 hover:bg-light-primary-container active:border-b-2 active:translate-y-0.5 transition-transform duration-state-change whitespace-nowrap"
          >
            <span className="font-label text-label-md">發射</span>
          </button>
        </form>
      </footer>

      {/* Radio Rules Modal */}
      {rulesOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="華岡匿名電波公約"
          className="fixed inset-0 z-50 bg-light-on-surface/60 flex items-center justify-center p-page-margin"
        >
          <div className="w-full max-w-md rounded-xl bg-light-surface-container-lowest text-light-on-surface p-gutter-xl border-2 border-light-primary shadow-2xl flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between">
              <h2 className="font-title text-title-lg text-light-on-surface">
                FM 108.5 電台發射公約
              </h2>
              <button
                type="button"
                onClick={() => setRulesOpen(false)}
                aria-label="關閉電台公約"
                className="w-9 h-9 rounded-full bg-light-surface-container text-light-on-surface flex items-center justify-center"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  close
                </span>
              </button>
            </div>
            <ul className="flex flex-col gap-2 font-body text-body-md text-light-on-surface-variant">
              <li>1. 歡迎分享曉峰與大典自習空位、大恩電梯實況或考前取暖。</li>
              <li>2. 請勿對同學進行人身攻擊或公開個人隱私資料。</li>
              <li>3. 每次發射電波可獲得 +10 華岡經驗值！</li>
            </ul>
            <button
              type="button"
              onClick={() => setRulesOpen(false)}
              className="w-full py-gutter-sm rounded-full bg-light-primary text-light-on-primary border-2 border-b-4 border-light-on-surface font-label text-label-md"
            >
              我同意，開始收聽
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
