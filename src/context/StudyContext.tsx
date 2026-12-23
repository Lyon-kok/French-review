import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import { getQuestionsByTopic } from '../data';
import type {
  ErrorTag,
  ExamSubmissionRecord,
  NavTab,
  StudyState,
  VocabProgress,
} from '../data/types';
import {
  decodePairingCode,
  fetchGitHubUsername,
  fetchRemoteState,
  loadSyncConfig,
  mergeStudyStates,
  normalizeStudyState,
  pushRemoteState,
  saveSyncConfig,
  verifyTokenAndInitGist,
  type GistSyncConfig,
  type SyncStatus,
} from '../utils/gistSync';

export type { VocabProgress, StudyState };

const DEFAULT_STATE: StudyState = {
  attempts: {},
  starredIds: [],
  completedGrammarIds: [],
  examHistory: [],
  vocab: {
    masteredIds: [],
    genderBestStreak: 0,
    genderWrongIds: [],
  },
  updatedAt: 0,
};

export interface ReturnPracticeOrigin {
  tab: 'practice' | 'wrongbook' | 'exam' | 'vocabulary';
  label: string;
  scrollY?: number;
  restoreScroll?: boolean;
}

const STORAGE_KEY = 'atelier_francais_review_v1';
const POSITIONS_STORAGE_KEY = 'atelier_francais_positions_v1';
const DIRTY_STORAGE_KEY = 'atelier_francais_sync_dirty_v1';
const PULL_THROTTLE_MS = 15_000;
const PUSH_DEBOUNCE_MS = 1_500;

interface StudyContextValue {
  state: StudyState;
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;
  selectedTopicId: string;
  setSelectedTopicId: (id: string) => void;
  selectedGrammarId: string;
  setSelectedGrammarId: (id: string) => void;
  selectedGrammarAnchorId: string | null;
  grammarFocusNonce: number;
  clearGrammarAnchor: () => void;
  selectedLessonNum: 13 | 14 | 15 | 16;
  setSelectedLessonNum: (num: 13 | 14 | 15 | 16) => void;
  focusedQuestionId: string | null;
  setFocusedQuestionId: (id: string | null) => void;
  topicPositions: Record<string, number>;
  setTopicPosition: (topicId: string, index: number) => void;
  returnOrigin: ReturnPracticeOrigin | null;
  clearReturnOrigin: () => void;
  returnToPracticeOrigin: () => void;
  uiResetNonce: number;
  navigateToPractice: (topicId: string, questionId?: string) => void;
  navigateToGrammar: (
    grammarId: string,
    origin?: ReturnPracticeOrigin,
    anchorId?: string
  ) => void;
  navigateToLesson: (
    lessonNum: 13 | 14 | 15 | 16,
    origin?: ReturnPracticeOrigin
  ) => void;
  recordAttempt: (
    questionId: string,
    userAnswer: string,
    isCorrect: boolean,
    errorTag?: ErrorTag
  ) => void;
  setErrorTag: (questionId: string, errorTag: ErrorTag) => void;
  clearAttempt: (questionId: string) => void;
  toggleStar: (questionId: string) => void;
  toggleGrammarComplete: (grammarId: string) => void;
  addExamSubmission: (record: ExamSubmissionRecord) => void;
  toggleVocabMastered: (vocabId: string) => void;
  recordGenderQuizResult: (
    vocabId: string,
    isCorrect: boolean,
    streak: number
  ) => void;
  exportBackupJson: () => string;
  importBackupJson: (raw: string) => { ok: boolean; message: string };
  resetAllProgress: () => void;

  // Cloud Gist auto-sync
  syncConfig: GistSyncConfig | null;
  syncStatus: SyncStatus;
  syncError: string | null;
  syncModalOpen: boolean;
  setSyncModalOpen: (open: boolean) => void;
  setupSyncWithToken: (
    token: string
  ) => Promise<{ ok: boolean; message: string }>;
  setupSyncWithPairingCode: (
    code: string
  ) => Promise<{ ok: boolean; message: string }>;
  syncNow: () => Promise<{ ok: boolean; message: string }>;
  disconnectSync: () => void;
}

const StudyContext = createContext<StudyContextValue | null>(null);

function readInitialDirtyFlag(): boolean {
  try {
    return localStorage.getItem(DIRTY_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

function writeDirtyFlag(dirty: boolean): void {
  try {
    if (dirty) {
      localStorage.setItem(DIRTY_STORAGE_KEY, '1');
    } else {
      localStorage.removeItem(DIRTY_STORAGE_KEY);
    }
  } catch {
    // ignore
  }
}

export const StudyProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [state, setState] = useState<StudyState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return normalizeStudyState(JSON.parse(saved));
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_STATE;
  });

  const [syncConfig, setSyncConfig] = useState<GistSyncConfig | null>(() =>
    loadSyncConfig()
  );
  const [syncStatus, setSyncStatus] = useState<SyncStatus>(() =>
    loadSyncConfig()?.enabled ? 'synced' : 'unconfigured'
  );
  const [syncError, setSyncError] = useState<string | null>(null);
  const [syncModalOpen, setSyncModalOpen] = useState<boolean>(false);

  const [activeTab, setActiveTabState] = useState<NavTab>('dashboard');
  const [selectedTopicId, setSelectedTopicId] = useState<string>('topic-01');
  const [selectedGrammarId, setSelectedGrammarId] =
    useState<string>('grammar-01');
  const [selectedGrammarAnchorId, setSelectedGrammarAnchorId] = useState<
    string | null
  >(null);
  const [grammarFocusNonce, setGrammarFocusNonce] = useState(0);
  const [selectedLessonNum, setSelectedLessonNum] = useState<13 | 14 | 15 | 16>(
    13
  );
  const [focusedQuestionId, setFocusedQuestionId] = useState<string | null>(
    null
  );
  const [topicPositions, setTopicPositions] = useState<Record<string, number>>(
    () => {
      try {
        const saved = localStorage.getItem(POSITIONS_STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (parsed && typeof parsed === 'object') return parsed;
        }
      } catch {
        // ignore storage errors
      }
      return {};
    }
  );
  const [returnOrigin, setReturnOrigin] = useState<ReturnPracticeOrigin | null>(
    null
  );
  const [uiResetNonce, setUiResetNonce] = useState(0);

  // Refs for latest values inside async sync timers/listeners
  const stateRef = useRef<StudyState>(state);
  stateRef.current = state;

  const syncConfigRef = useRef<GistSyncConfig | null>(syncConfig);
  syncConfigRef.current = syncConfig;

  const localDirtyRef = useRef<boolean>(readInitialDirtyFlag());
  const syncInFlightRef = useRef<boolean>(false);
  const lastPullAttemptAtRef = useRef<number>(0);

  // Persist local study state
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota errors
    }
  }, [state]);

  // Persist local per-topic question positions (kept separate from Gist StudyState)
  useEffect(() => {
    try {
      localStorage.setItem(POSITIONS_STORAGE_KEY, JSON.stringify(topicPositions));
    } catch {
      // ignore quota errors
    }
  }, [topicPositions]);

  // Helper for user-initiated state changes (marks dirty + updates timestamp)
  const updateUserState = useCallback(
    (updater: (prev: StudyState) => StudyState) => {
      localDirtyRef.current = true;
      writeDirtyFlag(true);
      setState((prev) => {
        const next = updater(prev);
        if (next === prev) return prev;
        return {
          ...next,
          updatedAt: Date.now(),
        };
      });
    },
    []
  );

  const persistSyncConfig = useCallback((next: GistSyncConfig | null) => {
    syncConfigRef.current = next;
    setSyncConfig(next);
    saveSyncConfig(next);
  }, []);

  const performBidirectionalSync = useCallback(
    async (opts?: { forcePush?: boolean }): Promise<{ ok: boolean; message: string }> => {
      const cfg = syncConfigRef.current;
      if (!cfg || !cfg.enabled) {
        return { ok: false, message: '尚未开启云端同步。' };
      }
      if (syncInFlightRef.current) {
        return { ok: true, message: '同步正在进行中…' };
      }

      syncInFlightRef.current = true;
      setSyncStatus('syncing');
      setSyncError(null);
      lastPullAttemptAtRef.current = Date.now();

      try {
        const fetched = await fetchRemoteState(cfg.token, cfg.gistId);
        if (!fetched.ok || !fetched.state) {
          setSyncStatus('error');
          setSyncError(fetched.error ?? '拉取云端存档失败');
          return { ok: false, message: fetched.error ?? '拉取云端存档失败' };
        }

        const remoteState = fetched.state;
        const currentLocal = stateRef.current;
        const hadLocalDirty = localDirtyRef.current || Boolean(opts?.forcePush);

        const merged = mergeStudyStates(currentLocal, remoteState, {
          localDirty: hadLocalDirty,
        });

        // Apply merged state locally without flagging dirty
        stateRef.current = merged;
        setState(merged);

        const remoteJson = JSON.stringify(remoteState);
        const mergedJson = JSON.stringify(merged);
        const needsPush = hadLocalDirty || mergedJson !== remoteJson;

        if (needsPush) {
          const finalState: StudyState = {
            ...merged,
            updatedAt: Math.max(merged.updatedAt ?? 0, Date.now()),
          };
          const pushed = await pushRemoteState(cfg.token, cfg.gistId, finalState);
          if (!pushed.ok) {
            setSyncStatus('error');
            setSyncError(pushed.error ?? '推送云端存档失败');
            return { ok: false, message: pushed.error ?? '推送云端存档失败' };
          }
          stateRef.current = finalState;
          setState(finalState);
        }

        localDirtyRef.current = false;
        writeDirtyFlag(false);

        const now = Date.now();
        persistSyncConfig({
          ...cfg,
          lastSyncedAt: now,
          lastRemoteUpdatedAt: stateRef.current.updatedAt,
        });
        setSyncStatus('synced');
        return { ok: true, message: '已与 GitHub 云端存档完成双向同步。' };
      } finally {
        syncInFlightRef.current = false;
      }
    },
    [persistSyncConfig]
  );

  // 1. Auto-pull on initial mount when configured
  useEffect(() => {
    if (syncConfigRef.current?.enabled) {
      void performBidirectionalSync();
    }
  }, [performBidirectionalSync]);

  // 2. Auto-push debounced (1.5s) after user edits
  useEffect(() => {
    if (!syncConfig?.enabled || !localDirtyRef.current) return;

    const timer = window.setTimeout(async () => {
      const cfg = syncConfigRef.current;
      if (!cfg || !cfg.enabled || !localDirtyRef.current) return;
      if (syncInFlightRef.current) return;

      syncInFlightRef.current = true;
      setSyncStatus('syncing');
      setSyncError(null);

      try {
        // Pull first only if we haven't pulled in the last 30s to prevent silent clobbering
        const res = await pushRemoteState(cfg.token, cfg.gistId, stateRef.current);
        if (!res.ok) {
          setSyncStatus('error');
          setSyncError(res.error ?? '自动保存失败');
        } else {
          localDirtyRef.current = false;
          writeDirtyFlag(false);
          persistSyncConfig({
            ...cfg,
            lastSyncedAt: Date.now(),
            lastRemoteUpdatedAt: stateRef.current.updatedAt,
          });
          setSyncStatus('synced');
        }
      } finally {
        syncInFlightRef.current = false;
      }
    }, PUSH_DEBOUNCE_MS);

    return () => window.clearTimeout(timer);
  }, [state.updatedAt, syncConfig?.enabled, persistSyncConfig]);

  // 3. Auto-pull on visibilitychange / focus (throttled) and online recovery
  useEffect(() => {
    const maybePull = () => {
      if (!syncConfigRef.current?.enabled) return;
      if (Date.now() - lastPullAttemptAtRef.current < PULL_THROTTLE_MS) return;
      void performBidirectionalSync();
    };

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        maybePull();
      }
    };

    const handleFocus = () => {
      maybePull();
    };

    const handleOnline = () => {
      if (!syncConfigRef.current?.enabled) return;
      void performBidirectionalSync({ forcePush: localDirtyRef.current });
    };

    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('focus', handleFocus);
    window.addEventListener('online', handleOnline);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('focus', handleFocus);
      window.removeEventListener('online', handleOnline);
    };
  }, [performBidirectionalSync]);

  const setupSyncWithToken = async (
    token: string
  ): Promise<{ ok: boolean; message: string }> => {
    setSyncStatus('syncing');
    setSyncError(null);
    const res = await verifyTokenAndInitGist(token, stateRef.current);
    if (!res.ok || !res.gistId) {
      setSyncStatus(syncConfigRef.current ? 'error' : 'unconfigured');
      setSyncError(res.error ?? '绑定失败');
      return { ok: false, message: res.error ?? '绑定失败' };
    }

    const remote = res.remoteState ?? DEFAULT_STATE;
    const merged = mergeStudyStates(stateRef.current, remote, {
      localDirty: true,
    });
    const finalMerged: StudyState = {
      ...merged,
      updatedAt: Math.max(merged.updatedAt ?? 0, Date.now()),
    };

    // Push merged state back if existing Gist lacked local progress
    if (!res.createdNew && JSON.stringify(finalMerged) !== JSON.stringify(remote)) {
      const pushed = await pushRemoteState(token.trim(), res.gistId, finalMerged);
      if (!pushed.ok) {
        setSyncStatus('error');
        setSyncError(pushed.error ?? '初始化同步失败');
        return { ok: false, message: pushed.error ?? '初始化同步失败' };
      }
    }

    stateRef.current = finalMerged;
    setState(finalMerged);
    localDirtyRef.current = false;
    writeDirtyFlag(false);

    persistSyncConfig({
      token: token.trim(),
      gistId: res.gistId,
      enabled: true,
      githubUser: res.githubUser,
      lastSyncedAt: Date.now(),
      lastRemoteUpdatedAt: finalMerged.updatedAt,
    });
    setSyncStatus('synced');

    return {
      ok: true,
      message: res.createdNew
        ? `已为账号 ${res.githubUser} 创建专属私密 Gist 存档并开启自动同步！`
        : `已连接账号 ${res.githubUser} 的云端存档并完成双向合并！`,
    };
  };

  const setupSyncWithPairingCode = async (
    code: string
  ): Promise<{ ok: boolean; message: string }> => {
    const decoded = decodePairingCode(code);
    if (!decoded) {
      return {
        ok: false,
        message: '配对码格式无效，请确认已完整复制 AFSYNC1: 开头的配对码。',
      };
    }

    setSyncStatus('syncing');
    setSyncError(null);

    const fetched = await fetchRemoteState(decoded.token, decoded.gistId);
    if (!fetched.ok || !fetched.state) {
      setSyncStatus('unconfigured');
      setSyncError(fetched.error ?? '无法读取该配对码对应的云端存档');
      return {
        ok: false,
        message: fetched.error ?? '无法读取该配对码对应的云端存档',
      };
    }

    const githubUser = await fetchGitHubUsername(decoded.token);
    const hasLocalProgress =
      Object.keys(stateRef.current.attempts).length > 0 ||
      stateRef.current.starredIds.length > 0 ||
      stateRef.current.examHistory.length > 0 ||
      stateRef.current.completedGrammarIds.length > 0;

    const merged = mergeStudyStates(stateRef.current, fetched.state, {
      localDirty: hasLocalProgress,
    });

    if (hasLocalProgress && JSON.stringify(merged) !== JSON.stringify(fetched.state)) {
      const updatedMerged = {
        ...merged,
        updatedAt: Math.max(merged.updatedAt ?? 0, Date.now()),
      };
      await pushRemoteState(decoded.token, decoded.gistId, updatedMerged);
      stateRef.current = updatedMerged;
      setState(updatedMerged);
    } else {
      stateRef.current = merged;
      setState(merged);
    }

    localDirtyRef.current = false;
    writeDirtyFlag(false);

    persistSyncConfig({
      token: decoded.token,
      gistId: decoded.gistId,
      enabled: true,
      githubUser,
      lastSyncedAt: Date.now(),
      lastRemoteUpdatedAt: stateRef.current.updatedAt,
    });
    setSyncStatus('synced');

    return {
      ok: true,
      message: '已成功绑定双端配对码并拉取最新复习进度！此后两台电脑将自动互通。',
    };
  };

  const syncNow = async (): Promise<{ ok: boolean; message: string }> => {
    return performBidirectionalSync();
  };

  const disconnectSync = () => {
    persistSyncConfig(null);
    setSyncStatus('unconfigured');
    setSyncError(null);
    localDirtyRef.current = false;
    writeDirtyFlag(false);
  };

  const setTopicPosition = useCallback((topicId: string, index: number) => {
    const safeIdx = Math.max(0, Math.floor(index));
    setTopicPositions((prev) =>
      prev[topicId] === safeIdx ? prev : { ...prev, [topicId]: safeIdx }
    );
  }, []);

  const clearReturnOrigin = useCallback(() => {
    setReturnOrigin(null);
  }, []);

  const clearGrammarAnchor = useCallback(() => {
    setSelectedGrammarAnchorId(null);
  }, []);

  const restoreScrollAsync = (scrollY: number) => {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        window.scrollTo({ top: scrollY, behavior: 'auto' });
      });
    });
  };

  const setActiveTab = useCallback(
    (tab: NavTab) => {
      if (returnOrigin && returnOrigin.tab === tab) {
        const shouldRestore = Boolean(
          returnOrigin.restoreScroll && typeof returnOrigin.scrollY === 'number'
        );
        const targetY = returnOrigin.scrollY ?? 0;
        setReturnOrigin(null);
        setActiveTabState(tab);
        if (shouldRestore) {
          restoreScrollAsync(targetY);
        } else {
          window.scrollTo({ top: 0, behavior: 'auto' });
        }
        return;
      }
      setActiveTabState(tab);
    },
    [returnOrigin]
  );

  const returnToPracticeOrigin = useCallback(() => {
    if (!returnOrigin) return;
    const target = returnOrigin;
    setReturnOrigin(null);
    setActiveTabState(target.tab);
    const targetY =
      target.restoreScroll && typeof target.scrollY === 'number'
        ? target.scrollY
        : 0;
    restoreScrollAsync(targetY);
  }, [returnOrigin]);

  const navigateToPractice = (topicId: string, questionId?: string) => {
    if (questionId) {
      const idx = getQuestionsByTopic(topicId).findIndex(
        (q) => q.id === questionId
      );
      if (idx >= 0) {
        setTopicPosition(topicId, idx);
      }
    }
    if (returnOrigin?.tab === 'practice') {
      setReturnOrigin(null);
    }
    setSelectedTopicId(topicId);
    setFocusedQuestionId(null);
    setActiveTabState('practice');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToGrammar = (
    grammarId: string,
    origin?: ReturnPracticeOrigin,
    anchorId?: string
  ) => {
    setReturnOrigin(
      origin ? { ...origin, scrollY: origin.scrollY ?? window.scrollY } : null
    );
    setSelectedGrammarId(grammarId);
    setSelectedGrammarAnchorId(anchorId ?? null);
    if (anchorId) {
      setGrammarFocusNonce((n) => n + 1);
    }
    setActiveTabState('grammar');
    if (!anchorId) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const navigateToLesson = (
    lessonNum: 13 | 14 | 15 | 16,
    origin?: ReturnPracticeOrigin
  ) => {
    setReturnOrigin(
      origin ? { ...origin, scrollY: origin.scrollY ?? window.scrollY } : null
    );
    setSelectedLessonNum(lessonNum);
    setActiveTabState('texts');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const recordAttempt = (
    questionId: string,
    userAnswer: string,
    isCorrect: boolean,
    errorTag?: ErrorTag
  ) => {
    updateUserState((prev) => ({
      ...prev,
      attempts: {
        ...prev.attempts,
        [questionId]: {
          questionId,
          userAnswer,
          isCorrect,
          errorTag: isCorrect
            ? undefined
            : errorTag ?? prev.attempts[questionId]?.errorTag,
          updatedAt: Date.now(),
        },
      },
    }));
  };

  const setErrorTag = (questionId: string, errorTag: ErrorTag) => {
    updateUserState((prev) => {
      const existing = prev.attempts[questionId];
      if (!existing) return prev;
      return {
        ...prev,
        attempts: {
          ...prev.attempts,
          [questionId]: {
            ...existing,
            errorTag,
            updatedAt: Date.now(),
          },
        },
      };
    });
  };

  const clearAttempt = (questionId: string) => {
    updateUserState((prev) => {
      const next = { ...prev.attempts };
      delete next[questionId];
      return { ...prev, attempts: next };
    });
  };

  const toggleStar = (questionId: string) => {
    updateUserState((prev) => {
      const exists = prev.starredIds.includes(questionId);
      return {
        ...prev,
        starredIds: exists
          ? prev.starredIds.filter((id) => id !== questionId)
          : [...prev.starredIds, questionId],
      };
    });
  };

  const toggleGrammarComplete = (grammarId: string) => {
    updateUserState((prev) => {
      const exists = prev.completedGrammarIds.includes(grammarId);
      return {
        ...prev,
        completedGrammarIds: exists
          ? prev.completedGrammarIds.filter((id) => id !== grammarId)
          : [...prev.completedGrammarIds, grammarId],
      };
    });
  };

  const addExamSubmission = (record: ExamSubmissionRecord) => {
    updateUserState((prev) => ({
      ...prev,
      examHistory: [record, ...prev.examHistory].slice(0, 20),
    }));
  };

  const toggleVocabMastered = (vocabId: string) => {
    updateUserState((prev) => {
      const exists = prev.vocab.masteredIds.includes(vocabId);
      return {
        ...prev,
        vocab: {
          ...prev.vocab,
          masteredIds: exists
            ? prev.vocab.masteredIds.filter((id) => id !== vocabId)
            : [...prev.vocab.masteredIds, vocabId],
        },
      };
    });
  };

  const recordGenderQuizResult = (
    vocabId: string,
    isCorrect: boolean,
    streak: number
  ) => {
    updateUserState((prev) => {
      const wrongSet = new Set(prev.vocab.genderWrongIds);
      if (isCorrect) {
        wrongSet.delete(vocabId);
      } else {
        wrongSet.add(vocabId);
      }
      return {
        ...prev,
        vocab: {
          ...prev.vocab,
          genderBestStreak: Math.max(prev.vocab.genderBestStreak, streak),
          genderWrongIds: Array.from(wrongSet),
        },
      };
    });
  };

  const exportBackupJson = () => JSON.stringify(state, null, 2);

  const importBackupJson = (raw: string) => {
    try {
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object' || !parsed.attempts) {
        return { ok: false, message: 'JSON 格式不符合学习记录规范' };
      }
      const normalized = normalizeStudyState(parsed);
      updateUserState(() => normalized);
      setUiResetNonce((n) => n + 1);
      return { ok: true, message: '学习进度与错题本已成功恢复' };
    } catch {
      return { ok: false, message: '无法解析 JSON 文件' };
    }
  };

  const resetAllProgress = () => {
    updateUserState(() => ({ ...DEFAULT_STATE, updatedAt: Date.now() }));
    setTopicPositions({});
    setReturnOrigin(null);
    setUiResetNonce((n) => n + 1);
    try {
      localStorage.removeItem(POSITIONS_STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
  };

  return (
    <StudyContext.Provider
      value={{
        state,
        activeTab,
        setActiveTab,
        selectedTopicId,
        setSelectedTopicId,
        selectedGrammarId,
        setSelectedGrammarId,
        selectedGrammarAnchorId,
        grammarFocusNonce,
        clearGrammarAnchor,
        selectedLessonNum,
        setSelectedLessonNum,
        focusedQuestionId,
        setFocusedQuestionId,
        topicPositions,
        setTopicPosition,
        returnOrigin,
        clearReturnOrigin,
        returnToPracticeOrigin,
        uiResetNonce,
        navigateToPractice,
        navigateToGrammar,
        navigateToLesson,
        recordAttempt,
        setErrorTag,
        clearAttempt,
        toggleStar,
        toggleGrammarComplete,
        addExamSubmission,
        toggleVocabMastered,
        recordGenderQuizResult,
        exportBackupJson,
        importBackupJson,
        resetAllProgress,
        syncConfig,
        syncStatus,
        syncError,
        syncModalOpen,
        setSyncModalOpen,
        setupSyncWithToken,
        setupSyncWithPairingCode,
        syncNow,
        disconnectSync,
      }}
    >
      {children}
    </StudyContext.Provider>
  );
};

export function useStudy(): StudyContextValue {
  const ctx = useContext(StudyContext);
  if (!ctx) {
    throw new Error('useStudy must be used within StudyProvider');
  }
  return ctx;
}
