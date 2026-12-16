import React, { createContext, useContext, useEffect, useState } from 'react';
import { INITIAL_STATE } from '../data/initialData';
import {
  AppState,
  MascotKey,
  NoiseType,
  RadioPost,
  ScreenId,
  SeatSpot,
} from '../types';
import { ambientNoise } from '../utils/audio';

const STORAGE_KEY = 'hwakus_campus_state_v1';

interface AppContextValue {
  state: AppState;
  screen: ScreenId;
  navigate: (next: ScreenId, options?: { subjectLabel?: string }) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
  completeFocusSession: (minutes: number, isSurvivalRoom?: boolean) => number;
  claimDailyMission: () => void;
  checkInLandmark: (landmarkId: string) => void;
  reportSeatSpot: (spotId: string, statusLevel: SeatSpot['statusLevel']) => void;
  addRadioPost: (content: string, category: RadioPost['category']) => void;
  toggleCheerPost: (postId: string) => void;
  setActiveMascot: (key: MascotKey) => void;
  feedMascot: (key: MascotKey) => void;
  cheerMascot: (key: MascotKey) => void;
  equipMascotOutfit: (key: MascotKey, outfitName: string | null) => void;
  contributeToTerritory: (territoryId: string) => void;
  setActiveSurvivalRoom: (roomId: string) => void;
  redeemSnack: () => void;
  markNotificationsRead: () => void;
  setNoise: (noise: NoiseType, play: boolean) => void;
  toggleNoisePlayback: () => void;
  updateProfile: (userName: string, department: string, userTitle: string) => void;
  refreshBusRoutes: () => void;
  toggleMorningChallenge: () => void;
  resetDemoState: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

function unlockAchievementList(
  achievements: AppState['achievements'],
  id: string
): AppState['achievements'] {
  return achievements.map((a) => (a.id === id ? { ...a, unlocked: true } : a));
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as AppState;
        return { ...INITIAL_STATE, ...parsed, noisePlaying: false };
      }
    } catch {
      // Ignore invalid localStorage
    }
    return INITIAL_STATE;
  });

  const [screen, setScreen] = useState<ScreenId>('home');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...state, noisePlaying: false }));
    } catch {
      // Ignore storage quota issues
    }
  }, [state]);

  useEffect(() => {
    if (!toastMessage) return;
    const id = window.setTimeout(() => setToastMessage(null), 3000);
    return () => window.clearTimeout(id);
  }, [toastMessage]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  const navigate = (next: ScreenId, options?: { subjectLabel?: string }) => {
    if (options?.subjectLabel) {
      setState((prev) => ({ ...prev, timerSubjectLabel: options.subjectLabel! }));
    } else if (next === 'timer' && !options?.subjectLabel) {
      setState((prev) => ({ ...prev, timerSubjectLabel: '曉峰自習模式' }));
    }
    setScreen(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const completeFocusSession = (minutes: number, isSurvivalRoom = false): number => {
    const baseExp = Math.max(20, Math.round(minutes * 2));
    // Strong wind 2x buff active
    const earnedExp = baseExp * 2;
    const earnedHours = Number((minutes / 60).toFixed(2));

    setState((prev) => {
      let nextLevel = prev.userLevel;
      let nextExp = prev.userExp + earnedExp;
      while (nextExp >= 400) {
        nextExp -= 400;
        nextLevel += 1;
      }

      const activeKey = prev.activeMascot;
      const m = prev.mascots[activeKey];
      let mExp = m.exp + Math.round(earnedExp / 2);
      let mLevel = m.level;
      while (mExp >= m.maxExp) {
        mExp -= m.maxExp;
        mLevel += 1;
      }

      let nextAchievements = prev.achievements;
      let nextSurvivalRooms = prev.survivalRooms;
      if (isSurvivalRoom) {
        nextAchievements = unlockAchievementList(nextAchievements, 'a12');
        nextSurvivalRooms = prev.survivalRooms.map((r) =>
          r.id === prev.activeSurvivalRoomId ? { ...r, isNextTipUnlocked: true } : r
        );
      }

      return {
        ...prev,
        userLevel: nextLevel,
        userExp: nextExp,
        todayMinutes: prev.todayMinutes + minutes,
        totalHours: Number((prev.totalHours + earnedHours).toFixed(1)),
        dailyMissionCompleted: true,
        collectiveEnergy: Math.min(100, prev.collectiveEnergy + 2),
        snackStamps: Math.min(5, prev.snackStamps + 1),
        bankedWarPoints: Number((prev.bankedWarPoints + earnedHours * 2).toFixed(1)),
        achievements: nextAchievements,
        survivalRooms: nextSurvivalRooms,
        mascots: {
          ...prev.mascots,
          [activeKey]: { ...m, level: mLevel, exp: mExp },
        },
      };
    });

    return earnedExp;
  };

  const claimDailyMission = () => {
    if (!state.dailyMissionCompleted || state.dailyMissionClaimed) return;
    setState((prev) => ({
      ...prev,
      dailyMissionClaimed: true,
      userExp: prev.userExp + 50,
    }));
    showToast('支線任務達成！已領取 +50 華岡經驗值');
  };

  const checkInLandmark = (landmarkId: string) => {
    const target = state.landmarks.find((l) => l.id === landmarkId);
    if (!target) return;
    if (target.unlocked) {
      showToast(`已在「${target.name}」打卡過囉！`);
      return;
    }

    setState((prev) => {
      const nextLandmarks = prev.landmarks.map((l) =>
        l.id === landmarkId ? { ...l, unlocked: true } : l
      );
      const unlockedCount = nextLandmarks.filter((l) => l.unlocked).length;
      let nextAchievements = prev.achievements;
      if (landmarkId === 'daen') {
        nextAchievements = unlockAchievementList(nextAchievements, 'a5');
      }
      if (unlockedCount >= 5) {
        nextAchievements = unlockAchievementList(nextAchievements, 'a10');
      }
      return {
        ...prev,
        landmarks: nextLandmarks,
        userExp: prev.userExp + 30,
        achievements: nextAchievements,
      };
    });
    showToast(`簽到成功！解鎖「${target.rewardText}」(+30 EXP)`);
  };

  const reportSeatSpot = (spotId: string, statusLevel: SeatSpot['statusLevel']) => {
    const statusMap: Record<SeatSpot['statusLevel'], string> = {
      available: '空位充足',
      limited: '剩餘 3 位',
      full: '爆滿開肝中',
    };

    setState((prev) => ({
      ...prev,
      userExp: prev.userExp + 15,
      achievements: unlockAchievementList(prev.achievements, 'a11'),
      seatSpots: prev.seatSpots.map((s) =>
        s.id === spotId
          ? { ...s, statusLevel, statusText: statusMap[statusLevel], updatedAt: '剛剛回報' }
          : s
      ),
    }));
    showToast('感謝回報校園空位！獲得 +15 EXP');
  };

  const addRadioPost = (content: string, category: RadioPost['category']) => {
    const trimmed = content.trim();
    if (!trimmed) return;
    const randomNum = Math.floor(100 + Math.random() * 899);
    const aliases: Record<RadioPost['category'], string> = {
      早八哀號: `早八搶救中 #${randomNum}`,
      求歐趴: `華岡歐趴戰士 #${randomNum}`,
      大恩奇遇: `大恩走廊目擊者 #${randomNum}`,
      空位回報: `曉峰好心人 #${randomNum}`,
    };

    const newPost: RadioPost = {
      id: `post-${Date.now()}`,
      alias: aliases[category],
      timeLabel: '剛剛',
      content: trimmed,
      tag: `#${category}`,
      category,
      reactionLabel: '拍拍',
      reactionIcon: 'favorite',
      count: 1,
      liked: true,
    };

    setState((prev) => ({
      ...prev,
      radioPosts: [newPost, ...prev.radioPosts],
      achievements: unlockAchievementList(prev.achievements, 'a6'),
      userExp: prev.userExp + 10,
    }));
    showToast('已發射至 FM 108.5 華岡匿名電波！(+10 EXP)');
  };

  const toggleCheerPost = (postId: string) => {
    setState((prev) => ({
      ...prev,
      radioPosts: prev.radioPosts.map((p) =>
        p.id === postId
          ? {
              ...p,
              liked: !p.liked,
              count: p.liked ? Math.max(0, p.count - 1) : p.count + 1,
            }
          : p
      ),
    }));
  };

  const setActiveMascot = (key: MascotKey) => {
    setState((prev) => ({ ...prev, activeMascot: key }));
  };

  const feedMascot = (key: MascotKey) => {
    setState((prev) => {
      const m = prev.mascots[key];
      let nextExp = m.exp + 40;
      let nextLevel = m.level;
      let leveledUp = false;
      if (nextExp >= m.maxExp) {
        nextExp -= m.maxExp;
        nextLevel += 1;
        leveledUp = true;
      }
      showToast(
        leveledUp
          ? `太讚了！「${m.name}」升級到 Lv.${nextLevel}！`
          : `投餵宵夜成功！「${m.name}」EXP +40`
      );
      return {
        ...prev,
        achievements: unlockAchievementList(prev.achievements, 'a8'),
        mascots: {
          ...prev.mascots,
          [key]: { ...m, exp: nextExp, level: nextLevel },
        },
      };
    });
  };

  const cheerMascot = (key: MascotKey) => {
    setState((prev) => {
      const m = prev.mascots[key];
      let nextExp = m.exp + 20;
      let nextLevel = m.level;
      if (nextExp >= m.maxExp) {
        nextExp -= m.maxExp;
        nextLevel += 1;
      }
      showToast(`${m.name}：${m.moodQuote}`);
      return {
        ...prev,
        mascots: {
          ...prev.mascots,
          [key]: { ...m, exp: nextExp, level: nextLevel },
        },
      };
    });
  };

  const equipMascotOutfit = (key: MascotKey, outfitName: string | null) => {
    setState((prev) => ({
      ...prev,
      mascots: {
        ...prev.mascots,
        [key]: { ...prev.mascots[key], equippedOutfit: outfitName },
      },
    }));
    showToast(outfitName ? `已為夥伴換上「${outfitName}」！` : '已恢復預設造型');
  };

  const contributeToTerritory = (territoryId: string) => {
    const points = state.bankedWarPoints > 0 ? state.bankedWarPoints : 0.5;
    setState((prev) => ({
      ...prev,
      bankedWarPoints: 0,
      achievements: unlockAchievementList(prev.achievements, 'a9'),
      territories: prev.territories.map((t) =>
        t.id === territoryId
          ? {
              ...t,
              hours: Number((t.hours + points).toFixed(1)),
              leadingDept: prev.department,
              statusText: `${prev.department}強力推進中`,
            }
          : t
      ),
    }));
    const bName = state.territories.find((t) => t.id === territoryId)?.building ?? '館舍';
    showToast(`已為${state.department}在「${bName}」注入 +${points}h 抗風積分 (2x)！`);
  };

  const setActiveSurvivalRoom = (roomId: string) => {
    setState((prev) => ({ ...prev, activeSurvivalRoomId: roomId }));
  };

  const redeemSnack = () => {
    if (state.snackStamps < 5) {
      navigate('timer');
      return;
    }
    setState((prev) => ({
      ...prev,
      snackStamps: 0,
      redeemedDrinks: prev.redeemedDrinks + 1,
      achievements: unlockAchievementList(prev.achievements, 'a7'),
    }));
    showToast('兌換成功！獲得「大雅美食街黑糖珍奶」虛擬徽章！');
  };

  const markNotificationsRead = () => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
  };

  const setNoise = (noise: NoiseType, play: boolean) => {
    setState((prev) => ({ ...prev, selectedNoise: noise, noisePlaying: play }));
    if (play) {
      ambientNoise.start(noise);
    } else {
      ambientNoise.stop();
    }
  };

  const toggleNoisePlayback = () => {
    setState((prev) => {
      const next = !prev.noisePlaying;
      if (next) {
        ambientNoise.start(prev.selectedNoise);
      } else {
        ambientNoise.stop();
      }
      return { ...prev, noisePlaying: next };
    });
  };

  const updateProfile = (userName: string, department: string, userTitle: string) => {
    setState((prev) => ({
      ...prev,
      userName: userName.trim() || prev.userName,
      department: department.trim() || prev.department,
      userTitle: userTitle.trim() || prev.userTitle,
    }));
    showToast('已更新華岡個人檔案設定！');
  };

  const refreshBusRoutes = () => {
    setState((prev) => ({
      ...prev,
      busRoutes: prev.busRoutes.map((b) => ({
        ...b,
        etaMinutes: Math.max(1, ((b.etaMinutes + Math.floor(Math.random() * 5) + 1) % 16) + 1),
      })),
    }));
    showToast('已同步陽明山公車即時動態！');
  };

  const toggleMorningChallenge = () => {
    setState((prev) => {
      const next = !prev.morningChallengeJoined;
      showToast(next ? '已預約明日 08:00 早八存活挑戰！' : '已取消早八預約');
      return { ...prev, morningChallengeJoined: next };
    });
  };

  const resetDemoState = () => {
    ambientNoise.stop();
    localStorage.removeItem(STORAGE_KEY);
    setState(INITIAL_STATE);
    showToast('已重置華KUS 校園初始資料');
  };

  return (
    <AppContext.Provider
      value={{
        state,
        screen,
        navigate,
        toastMessage,
        showToast,
        completeFocusSession,
        claimDailyMission,
        checkInLandmark,
        reportSeatSpot,
        addRadioPost,
        toggleCheerPost,
        setActiveMascot,
        feedMascot,
        cheerMascot,
        equipMascotOutfit,
        contributeToTerritory,
        setActiveSurvivalRoom,
        redeemSnack,
        markNotificationsRead,
        setNoise,
        toggleNoisePlayback,
        updateProfile,
        refreshBusRoutes,
        toggleMorningChallenge,
        resetDemoState,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
