import React, { useState } from 'react';
import {
  AlertTriangle,
  Check,
  Cloud,
  CloudOff,
  Copy,
  ExternalLink,
  KeyRound,
  Laptop,
  RefreshCw,
  ShieldCheck,
  X,
} from 'lucide-react';
import { useStudy } from '../../context/StudyContext';
import { encodePairingCode } from '../../utils/gistSync';

const GITHUB_NEW_TOKEN_URL =
  'https://github.com/settings/tokens/new?scopes=gist&description=Atelier-Francais-Sync';

function formatSyncTime(ts?: number): string {
  if (!ts) return '尚未同步';
  return new Date(ts).toLocaleString('zh-CN', {
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

export const CloudSyncModal: React.FC = () => {
  const {
    syncConfig,
    syncStatus,
    syncError,
    syncModalOpen,
    setSyncModalOpen,
    setupSyncWithToken,
    setupSyncWithPairingCode,
    syncNow,
    disconnectSync,
  } = useStudy();

  const [setupTab, setSetupTab] = useState<'first' | 'second'>('first');
  const [tokenInput, setTokenInput] = useState('');
  const [pairingInput, setPairingInput] = useState('');
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(
    null
  );
  const [copiedCode, setCopiedCode] = useState(false);

  if (!syncModalOpen) return null;

  const isBusy = syncStatus === 'syncing';

  const handleTokenSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    const res = await setupSyncWithToken(tokenInput);
    setFeedback({ ok: res.ok, text: res.message });
    if (res.ok) setTokenInput('');
  };

  const handlePairingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    const res = await setupSyncWithPairingCode(pairingInput);
    setFeedback({ ok: res.ok, text: res.message });
    if (res.ok) setPairingInput('');
  };

  const handleManualSync = async () => {
    setFeedback(null);
    const res = await syncNow();
    setFeedback({ ok: res.ok, text: res.message });
  };

  const handleCopyPairingCode = async () => {
    if (!syncConfig) return;
    const code = encodePairingCode(syncConfig.token, syncConfig.gistId);
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 2500);
    } catch {
      window.prompt('请手动复制以下双端配对码（仅私密粘贴到另一台电脑）：', code);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 backdrop-blur-xs p-4"
      onClick={() => setSyncModalOpen(false)}
    >
      <div
        className="w-full max-w-lg bg-white rounded-2xl border border-[#E6EAF2] shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-[#EEF4FF] to-[#F7F9FF] border-b border-[#DCE5F7] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#1E40AF] text-white flex items-center justify-center">
              <Cloud className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Windows ↔ Mac 全自动云端同步
              </h3>
              <p className="text-xs text-slate-500">
                基于你自己的 GitHub Secret Gist · 零服务器费用
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSyncModalOpen(false)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-white/80 cursor-pointer"
            aria-label="关闭"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5 max-h-[80vh] overflow-y-auto">
          {!syncConfig ? (
            <>
              {/* Setup Tabs */}
              <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-slate-100">
                <button
                  type="button"
                  onClick={() => {
                    setSetupTab('first');
                    setFeedback(null);
                  }}
                  className={`py-2 px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    setupTab === 'first'
                      ? 'bg-white text-[#1E40AF] shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  第一台电脑 · 首次开启
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSetupTab('second');
                    setFeedback(null);
                  }}
                  className={`py-2 px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    setupTab === 'second'
                      ? 'bg-white text-[#1E40AF] shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  第二台电脑 · 粘贴配对码
                </button>
              </div>

              {setupTab === 'first' ? (
                <form onSubmit={handleTokenSubmit} className="space-y-4">
                  <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-100 space-y-2 text-xs text-slate-700">
                    <div className="font-semibold text-[#1E40AF] flex items-center gap-1.5">
                      <KeyRound className="w-4 h-4" />
                      <span>两步完成配置（仅首次需要，约 10 秒）</span>
                    </div>
                    <p className="leading-relaxed">
                      1. 点击下方链接打开 GitHub，页面已自动帮你预选仅{' '}
                      <strong className="text-slate-900">gist</strong>{' '}
                      权限，拉到底部点击绿色 <strong>Generate token</strong>。
                    </p>
                    <a
                      href={GITHUB_NEW_TOKEN_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-blue-200 text-[#1E40AF] font-semibold hover:bg-blue-50 transition-colors"
                    >
                      <span>前往 GitHub 生成仅 gist 权限 Token</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <p className="leading-relaxed pt-1">
                      2. 复制生成的新 Token 粘贴到下方。系统会在你的账号下创建一张
                      <strong>私密 Gist（Secret Gist）</strong>
                      保存刷题记录，Token 只保存在本机浏览器。
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700 block">
                      GitHub Personal Access Token（需勾选 gist）
                    </label>
                    <input
                      type="password"
                      value={tokenInput}
                      onChange={(e) => setTokenInput(e.target.value)}
                      placeholder="粘贴 ghp_... 或 github_pat_..."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCE5F7] text-sm font-mono focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isBusy || !tokenInput.trim()}
                    className="w-full py-2.5 rounded-xl bg-[#1E40AF] text-white text-sm font-semibold hover:bg-[#1E3A8A] disabled:opacity-50 transition-colors cursor-pointer"
                  >
                    {isBusy ? '正在验证并连接云端存档…' : '验证并开启全自动云同步'}
                  </button>
                </form>
              ) : (
                <form onSubmit={handlePairingSubmit} className="space-y-4">
                  <div className="p-4 rounded-xl bg-slate-50 border border-[#E6EAF2] space-y-2 text-xs text-slate-700">
                    <div className="font-semibold text-slate-900 flex items-center gap-1.5">
                      <Laptop className="w-4 h-4 text-[#1E40AF]" />
                      <span>在新电脑（如 Mac）上快速绑定</span>
                    </div>
                    <p className="leading-relaxed">
                      先在已开启云同步的那台电脑上点击「一键复制双端配对码」，通过微信文件传输助手、备忘录或空投传过来粘贴到下方，即可自动同步全部做题记录与错题本。
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700 block">
                      双端配对码（AFSYNC1:...）
                    </label>
                    <textarea
                      rows={3}
                      value={pairingInput}
                      onChange={(e) => setPairingInput(e.target.value)}
                      placeholder="粘贴以 AFSYNC1: 开头的配对码…"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCE5F7] text-xs font-mono focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isBusy || !pairingInput.trim()}
                    className="w-full py-2.5 rounded-xl bg-[#1E40AF] text-white text-sm font-semibold hover:bg-[#1E3A8A] disabled:opacity-50 transition-colors cursor-pointer"
                  >
                    {isBusy ? '正在拉取云端存档…' : '绑定并立即拉取云端进度'}
                  </button>
                </form>
              )}
            </>
          ) : (
            /* Connected View */
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-emerald-50/60 border border-emerald-200 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-800">
                    <ShieldCheck className="w-4 h-4" />
                    <span>全自动双向云同步已开启</span>
                  </span>
                  <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-white text-emerald-700 border border-emerald-200">
                    {syncStatus === 'syncing'
                      ? '同步中…'
                      : syncStatus === 'error'
                      ? '同步异常'
                      : '已同步'}
                  </span>
                </div>
                <div className="text-xs text-slate-600 space-y-1">
                  <div>
                    GitHub 账号：
                    <strong className="text-slate-900">
                      {syncConfig.githubUser ?? '已认证'}
                    </strong>
                  </div>
                  <div className="truncate">
                    私密 Gist ID：
                    <span className="font-mono text-slate-700">
                      {syncConfig.gistId}
                    </span>
                  </div>
                  <div>
                    最近同步时间：{formatSyncTime(syncConfig.lastSyncedAt)}
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-blue-50/60 border border-blue-100 space-y-2.5">
                <div className="text-xs font-bold text-[#1E40AF]">
                  在另一台电脑（Mac）上直接打开即用：
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  复制下方配对码，在另一台电脑打开本网站并点击顶栏「云同步 → 第二台电脑」粘贴一次，之后两台设备打开页面或做题都会全自动互通。
                </p>
                <button
                  type="button"
                  onClick={handleCopyPairingCode}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-blue-200 text-xs font-semibold text-[#1E40AF] hover:bg-blue-50 transition-colors cursor-pointer"
                >
                  {copiedCode ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-700">已复制配对码</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>一键复制双端配对码</span>
                    </>
                  )}
                </button>
                <p className="text-[11px] text-amber-700">
                  安全提示：配对码内含你的 gist 密钥，仅私密发给自己的另一台设备，切勿公开分享给他人。
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <button
                  type="button"
                  disabled={isBusy}
                  onClick={handleManualSync}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1E40AF] text-white text-xs font-semibold hover:bg-[#1E3A8A] disabled:opacity-50 cursor-pointer"
                >
                  <RefreshCw
                    className={`w-3.5 h-3.5 ${isBusy ? 'animate-spin' : ''}`}
                  />
                  <span>立即双向同步</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    if (
                      window.confirm(
                        '确定解除本机云同步绑定吗？（本地与云端已保存的进度不会被删除）'
                      )
                    ) {
                      disconnectSync();
                      setFeedback(null);
                    }
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-50 text-rose-700 hover:bg-rose-100 text-xs font-semibold cursor-pointer"
                >
                  <CloudOff className="w-3.5 h-3.5" />
                  <span>解绑本机云同步</span>
                </button>
              </div>
            </div>
          )}

          {(feedback || syncError) && (
            <div
              className={`p-3 rounded-xl border text-xs flex items-start gap-2 ${
                feedback?.ok
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                  : 'bg-rose-50 border-rose-200 text-rose-800'
              }`}
            >
              {feedback?.ok ? (
                <Check className="w-4 h-4 shrink-0 mt-0.5" />
              ) : (
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              )}
              <span>{feedback?.text ?? syncError}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
