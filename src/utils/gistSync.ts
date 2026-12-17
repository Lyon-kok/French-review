import type { ExamSubmissionRecord, QuestionAttempt, StudyState } from '../data/types';

export const GIST_FILENAME = 'atelier-francais-progress.json';
export const GIST_DESCRIPTION =
  'Atelier Français 法语期末复习云端进度存档（Secret Gist）';
export const SYNC_CONFIG_STORAGE_KEY = 'atelier_francais_sync_cfg_v1';

const PAIRING_PREFIX = 'AFSYNC1:';

export interface GistSyncConfig {
  token: string;
  gistId: string;
  enabled: boolean;
  lastSyncedAt?: number;
  lastRemoteUpdatedAt?: number;
  githubUser?: string;
}

export type SyncStatus = 'unconfigured' | 'syncing' | 'synced' | 'error';

export function loadSyncConfig(): GistSyncConfig | null {
  try {
    const raw = localStorage.getItem(SYNC_CONFIG_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (
      parsed &&
      typeof parsed.token === 'string' &&
      parsed.token.trim() &&
      typeof parsed.gistId === 'string' &&
      parsed.gistId.trim()
    ) {
      return {
        ...parsed,
        token: parsed.token.trim(),
        gistId: parsed.gistId.trim(),
        enabled: parsed.enabled !== false,
      };
    }
  } catch {
    // ignore storage errors
  }
  return null;
}

export function saveSyncConfig(config: GistSyncConfig | null): void {
  try {
    if (!config) {
      localStorage.removeItem(SYNC_CONFIG_STORAGE_KEY);
    } else {
      localStorage.setItem(SYNC_CONFIG_STORAGE_KEY, JSON.stringify(config));
    }
  } catch {
    // ignore storage errors
  }
}

export function encodePairingCode(token: string, gistId: string): string {
  const payload = JSON.stringify({ t: token.trim(), g: gistId.trim() });
  const bytes = new TextEncoder().encode(payload);
  let bin = '';
  for (const b of bytes) {
    bin += String.fromCharCode(b);
  }
  const b64 = btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  return `${PAIRING_PREFIX}${b64}`;
}

export function decodePairingCode(
  code: string
): { token: string; gistId: string } | null {
  const cleaned = code.trim();
  if (!cleaned.startsWith(PAIRING_PREFIX)) return null;
  const rawB64 = cleaned.slice(PAIRING_PREFIX.length).trim();
  if (!rawB64) return null;
  try {
    const stdB64 = rawB64.replace(/-/g, '+').replace(/_/g, '/');
    const padLen = (4 - (stdB64.length % 4)) % 4;
    const padded = stdB64 + '='.repeat(padLen);
    const bin = atob(padded);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) {
      bytes[i] = bin.charCodeAt(i);
    }
    const json = new TextDecoder().decode(bytes);
    const parsed = JSON.parse(json);
    if (
      parsed &&
      typeof parsed.t === 'string' &&
      parsed.t.trim().length > 0 &&
      typeof parsed.g === 'string' &&
      parsed.g.trim().length > 0
    ) {
      return { token: parsed.t.trim(), gistId: parsed.g.trim() };
    }
  } catch {
    return null;
  }
  return null;
}

export function normalizeStudyState(raw: unknown): StudyState {
  const base: StudyState = {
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
  if (!raw || typeof raw !== 'object') return base;
  const obj = raw as Partial<StudyState>;
  return {
    attempts: obj.attempts && typeof obj.attempts === 'object' ? obj.attempts : {},
    starredIds: Array.isArray(obj.starredIds) ? obj.starredIds : [],
    completedGrammarIds: Array.isArray(obj.completedGrammarIds)
      ? obj.completedGrammarIds
      : [],
    examHistory: Array.isArray(obj.examHistory) ? obj.examHistory : [],
    vocab: {
      masteredIds: Array.isArray(obj.vocab?.masteredIds)
        ? obj.vocab.masteredIds
        : [],
      genderBestStreak:
        typeof obj.vocab?.genderBestStreak === 'number'
          ? obj.vocab.genderBestStreak
          : 0,
      genderWrongIds: Array.isArray(obj.vocab?.genderWrongIds)
        ? obj.vocab.genderWrongIds
        : [],
    },
    updatedAt: typeof obj.updatedAt === 'number' ? obj.updatedAt : 0,
  };
}

function uniqueMerge(a: string[], b: string[]): string[] {
  return Array.from(new Set([...a, ...b]));
}

export function mergeStudyStates(
  localRaw: StudyState,
  remoteRaw: StudyState,
  options: { localDirty: boolean }
): StudyState {
  const local = normalizeStudyState(localRaw);
  const remote = normalizeStudyState(remoteRaw);

  const localTs = local.updatedAt ?? 0;
  const remoteTs = remote.updatedAt ?? 0;

  // 1. Attempts: per questionId, keep whichever has the newer updatedAt
  const mergedAttempts: Record<string, QuestionAttempt> = { ...remote.attempts };
  for (const [qid, localAtt] of Object.entries(local.attempts)) {
    const remoteAtt = mergedAttempts[qid];
    if (!remoteAtt || (localAtt.updatedAt ?? 0) >= (remoteAtt.updatedAt ?? 0)) {
      mergedAttempts[qid] = localAtt;
    }
  }

  // 2. Exam history: dedupe by examId + submittedAt, keep latest 20 descending
  const examMap = new Map<string, ExamSubmissionRecord>();
  for (const rec of [...remote.examHistory, ...local.examHistory]) {
    const key = `${rec.examId}_${rec.submittedAt}`;
    if (!examMap.has(key)) {
      examMap.set(key, rec);
    }
  }
  const mergedExamHistory = Array.from(examMap.values())
    .sort((a, b) => b.submittedAt - a.submittedAt)
    .slice(0, 20);

  // 3. List fields:
  //    If local has no pending unsynced edits and remote is newer/equal, trust remote
  //    (so un-starring or clearing records on the other device propagates cleanly).
  //    If local IS dirty (concurrent offline edits on both sides), union positive sets.
  const adoptRemoteLists = !options.localDirty && remoteTs >= localTs;
  const adoptLocalLists = options.localDirty && localTs > remoteTs;

  let starredIds: string[];
  let completedGrammarIds: string[];
  let masteredIds: string[];
  let genderWrongIds: string[];

  if (adoptRemoteLists) {
    starredIds = [...remote.starredIds];
    completedGrammarIds = [...remote.completedGrammarIds];
    masteredIds = [...remote.vocab.masteredIds];
    genderWrongIds = [...remote.vocab.genderWrongIds];
  } else if (adoptLocalLists && remoteTs === 0) {
    starredIds = [...local.starredIds];
    completedGrammarIds = [...local.completedGrammarIds];
    masteredIds = [...local.vocab.masteredIds];
    genderWrongIds = [...local.vocab.genderWrongIds];
  } else {
    starredIds = uniqueMerge(local.starredIds, remote.starredIds);
    completedGrammarIds = uniqueMerge(
      local.completedGrammarIds,
      remote.completedGrammarIds
    );
    masteredIds = uniqueMerge(
      local.vocab.masteredIds,
      remote.vocab.masteredIds
    );
    genderWrongIds = uniqueMerge(
      local.vocab.genderWrongIds,
      remote.vocab.genderWrongIds
    );
  }

  return {
    attempts: mergedAttempts,
    starredIds,
    completedGrammarIds,
    examHistory: mergedExamHistory,
    vocab: {
      masteredIds,
      genderBestStreak: Math.max(
        local.vocab.genderBestStreak,
        remote.vocab.genderBestStreak
      ),
      genderWrongIds,
    },
    updatedAt: Math.max(localTs, remoteTs),
  };
}

function githubHeaders(token: string): Record<string, string> {
  return {
    Authorization: `Bearer ${token.trim()}`,
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
  };
}

function formatGitHubError(status: number, bodyText?: string): string {
  if (status === 401) {
    return 'GitHub Token 无效或已过期，请重新生成并粘贴。';
  }
  if (status === 403) {
    if (bodyText && bodyText.toLowerCase().includes('rate limit')) {
      return '请求过于频繁触发了 GitHub 限流，请稍后再试。';
    }
    return 'Token 权限不足，请确认创建 Token 时已勾选「gist」权限。';
  }
  if (status === 404) {
    return '未找到对应的云端 Gist 存档，或该 Token 无权访问此 Gist。';
  }
  return `GitHub 接口返回异常（HTTP ${status}）。`;
}

export interface GistInitResult {
  ok: boolean;
  githubUser?: string;
  gistId?: string;
  remoteState?: StudyState;
  createdNew?: boolean;
  error?: string;
}

export async function verifyTokenAndInitGist(
  token: string,
  initialState: StudyState
): Promise<GistInitResult> {
  const cleanToken = token.trim();
  if (!cleanToken) {
    return { ok: false, error: '请输入 GitHub Personal Access Token。' };
  }

  try {
    // 1. Verify token & get username
    const userRes = await fetch('https://api.github.com/user', {
      headers: githubHeaders(cleanToken),
      cache: 'no-store',
    });
    if (!userRes.ok) {
      const txt = await userRes.text().catch(() => '');
      return { ok: false, error: formatGitHubError(userRes.status, txt) };
    }
    const userJson = (await userRes.json()) as { login?: string };
    const githubUser = userJson.login ?? 'GitHub 用户';

    // Check scope header if exposed by CORS
    const scopesHeader = userRes.headers.get('X-OAuth-Scopes');
    if (
      scopesHeader !== null &&
      scopesHeader.trim() !== '' &&
      !scopesHeader
        .split(',')
        .map((s) => s.trim())
        .includes('gist')
    ) {
      return {
        ok: false,
        error: '当前 Token 未包含「gist」权限，请重新勾选 gist 后生成。',
      };
    }

    // 2. Search existing gists for our progress file
    const listRes = await fetch('https://api.github.com/gists?per_page=100', {
      headers: githubHeaders(cleanToken),
      cache: 'no-store',
    });
    if (!listRes.ok) {
      const txt = await listRes.text().catch(() => '');
      return { ok: false, error: formatGitHubError(listRes.status, txt) };
    }

    const gists = (await listRes.json()) as Array<{
      id: string;
      files?: Record<string, { filename?: string }>;
    }>;

    const existing = gists.find(
      (g) => g.files && Object.prototype.hasOwnProperty.call(g.files, GIST_FILENAME)
    );

    if (existing) {
      const fetched = await fetchRemoteState(cleanToken, existing.id);
      if (!fetched.ok) {
        return { ok: false, error: fetched.error };
      }
      return {
        ok: true,
        githubUser,
        gistId: existing.id,
        remoteState: fetched.state,
        createdNew: false,
      };
    }

    // 3. Create new Secret Gist
    const payloadState: StudyState = {
      ...initialState,
      updatedAt: initialState.updatedAt || Date.now(),
    };
    const createRes = await fetch('https://api.github.com/gists', {
      method: 'POST',
      headers: {
        ...githubHeaders(cleanToken),
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        description: GIST_DESCRIPTION,
        public: false,
        files: {
          [GIST_FILENAME]: {
            content: JSON.stringify(payloadState, null, 2),
          },
        },
      }),
    });

    if (!createRes.ok) {
      const txt = await createRes.text().catch(() => '');
      return { ok: false, error: formatGitHubError(createRes.status, txt) };
    }

    const created = (await createRes.json()) as { id: string };
    return {
      ok: true,
      githubUser,
      gistId: created.id,
      remoteState: payloadState,
      createdNew: true,
    };
  } catch {
    return {
      ok: false,
      error: '无法连接 api.github.com，请检查当前网络环境。',
    };
  }
}

export async function fetchGitHubUsername(token: string): Promise<string | undefined> {
  try {
    const res = await fetch('https://api.github.com/user', {
      headers: githubHeaders(token),
      cache: 'no-store',
    });
    if (!res.ok) return undefined;
    const data = (await res.json()) as { login?: string };
    return data.login;
  } catch {
    return undefined;
  }
}

export async function fetchRemoteState(
  token: string,
  gistId: string
): Promise<{ ok: boolean; state?: StudyState; error?: string }> {
  try {
    const res = await fetch(
      `https://api.github.com/gists/${encodeURIComponent(gistId.trim())}`,
      {
        headers: githubHeaders(token),
        cache: 'no-store',
      }
    );
    if (!res.ok) {
      const txt = await res.text().catch(() => '');
      return { ok: false, error: formatGitHubError(res.status, txt) };
    }
    const data = (await res.json()) as {
      files?: Record<string, { content?: string }>;
    };
    const file = data.files?.[GIST_FILENAME];
    if (!file || typeof file.content !== 'string') {
      return {
        ok: false,
        error: `该 Gist 中未找到进度文件 ${GIST_FILENAME}。`,
      };
    }
    const parsed = JSON.parse(file.content);
    return { ok: true, state: normalizeStudyState(parsed) };
  } catch {
    return {
      ok: false,
      error: '无法连接 api.github.com 或云端存档格式无法解析。',
    };
  }
}

export async function pushRemoteState(
  token: string,
  gistId: string,
  state: StudyState
): Promise<{ ok: boolean; error?: string }> {
  try {
    const res = await fetch(
      `https://api.github.com/gists/${encodeURIComponent(gistId.trim())}`,
      {
        method: 'PATCH',
        headers: {
          ...githubHeaders(token),
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          description: GIST_DESCRIPTION,
          files: {
            [GIST_FILENAME]: {
              content: JSON.stringify(state, null, 2),
            },
          },
        }),
      }
    );
    if (!res.ok) {
      const txt = await res.text().catch(() => '');
      return { ok: false, error: formatGitHubError(res.status, txt) };
    }
    return { ok: true };
  } catch {
    return {
      ok: false,
      error: '网络异常，暂时无法将最新进度推送至 GitHub Gist（本地已保存）。',
    };
  }
}
