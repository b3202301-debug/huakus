export type ScreenId =
  | 'home'
  | 'map'
  | 'mascots'
  | 'profile'
  | 'timer'
  | 'room'
  | 'radio'
  | 'department-war'
  | 'bus-morning'
  | 'finals-survival';

export type NoiseType = 'wind' | 'library' | 'rain' | 'cafe';

export type MascotKey = 'deer' | 'magpie' | 'monkey';

export interface MascotState {
  key: MascotKey;
  name: string;
  title: string;
  level: number;
  exp: number;
  maxExp: number;
  img: string;
  moodQuote: string;
  equippedOutfit: string | null;
}

export interface LandmarkItem {
  id: string;
  name: string;
  subtitle: string;
  rewardText: string;
  unlocked: boolean;
  topPercent: number;
  leftPercent: number;
}

export interface SeatSpot {
  id: string;
  name: string;
  statusText: string;
  statusLevel: 'available' | 'limited' | 'full';
  updatedAt: string;
}

export interface RadioPost {
  id: string;
  alias: string;
  timeLabel: string;
  content: string;
  tag: string;
  category: '早八哀號' | '求歐趴' | '大恩奇遇' | '空位回報';
  reactionLabel: string;
  reactionIcon: 'favorite' | 'thumb_up' | 'local_fire_department';
  count: number;
  liked: boolean;
}

export interface DepartmentTerritory {
  id: string;
  building: string;
  leadingDept: string;
  statusText: string;
  hours: number;
  maxHours: number;
  accentColor: 'primary' | 'secondary' | 'tertiary';
}

export interface SurvivalRoom {
  id: string;
  subject: string;
  roomName: string;
  activeCount: number;
  seniorTipAuthor: string;
  seniorTip: string;
  lockedTipTitle: string;
  unlockedNextTip: string;
  isNextTipUnlocked: boolean;
}

export interface AchievementItem {
  id: string;
  title: string;
  desc: string;
  icon: string;
  color: 'primary' | 'secondary' | 'tertiary';
  unlocked: boolean;
}

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  time: string;
  read: boolean;
}

export interface BusRoute {
  id: string;
  route: string;
  destination: string;
  etaMinutes: number;
  crowd: '舒適有位' | '小排隊' | '人潮爆滿';
  platform: string;
}

export interface AppState {
  userName: string;
  department: string;
  userTitle: string;
  userLevel: number;
  userExp: number;
  todayMinutes: number;
  totalHours: number;
  streakDays: number;
  dailyMissionCompleted: boolean;
  dailyMissionClaimed: boolean;
  collectiveEnergy: number;
  snackStamps: number;
  redeemedDrinks: number;
  bankedWarPoints: number;
  selectedNoise: NoiseType;
  noisePlaying: boolean;
  activeMascot: MascotKey;
  mascots: Record<MascotKey, MascotState>;
  landmarks: LandmarkItem[];
  seatSpots: SeatSpot[];
  radioPosts: RadioPost[];
  territories: DepartmentTerritory[];
  survivalRooms: SurvivalRoom[];
  activeSurvivalRoomId: string;
  achievements: AchievementItem[];
  notifications: NotificationItem[];
  busRoutes: BusRoute[];
  morningChallengeJoined: boolean;
  timerSubjectLabel: string;
}
