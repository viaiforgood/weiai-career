import React, { useState, useEffect } from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import {
  Briefcase,
  Users,
  Shield,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Send,
  Building2,
  GraduationCap,
  FileText,
  Lock,
  Clock,
  ExternalLink,
  ChevronRight,
  Copy,
  Check,
  AlertCircle,
  HelpCircle,
  Award,
  Compass,
  FileCheck,
  Globe,
  UserCheck,
  Zap,
  Share2,
  X,
  Mail,
} from 'lucide-react';
import { SITE_CONFIG } from './config';

function BrandMark({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      role="img"
      aria-label="校友荐 · Alumni Vouch"
      className={className}
    >
      <rect width="512" height="512" rx="112" fill="#0B1D36" />
      <rect
        x="24"
        y="24"
        width="464"
        height="464"
        rx="92"
        fill="none"
        stroke="#C4A35A"
        strokeOpacity="0.45"
        strokeWidth="12"
      />
      <path
        fill="#F8FAFC"
        d="M256 90 L404 396 L342 396 L256 214 L170 396 L108 396 Z"
      />
      <path
        fill="none"
        stroke="#C4A35A"
        strokeWidth="28"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M206 334 L244 372 L316 296"
      />
    </svg>
  );
}

export default function App() {
  const { user, isAuthenticated, loginWithRedirect, logout } = useAuth0();
  
  // URL param role detection (?role=referrer or ?role=seeker)
  const [activeTab, setActiveTab] = useState<'referrer' | 'seeker'>('referrer');
  const [copiedText, setCopiedText] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submittedRole, setSubmittedRole] = useState<'referrer' | 'seeker'>('referrer');
  const [submittedRefId, setSubmittedRefId] = useState('');
  const [submittedMailto, setSubmittedMailto] = useState('');

  // Web of Trust simulation state
  const [vouchCount, setVouchCount] = useState<number>(2);
  const [isFastTrack, setIsFastTrack] = useState<boolean>(false);
  const [showVouchModal, setShowVouchModal] = useState<boolean>(false);
  const [vouchCopied, setVouchCopied] = useState<boolean>(false);

  // Referrer form state
  const [refCompany, setRefCompany] = useState('');
  const [refTitle, setRefTitle] = useState('');
  const [refSchool, setRefSchool] = useState('');
  const [refQuota, setRefQuota] = useState('2');
  const [refEmail, setRefEmail] = useState('');
  const [refWeChat, setRefWeChat] = useState('');
  const [refRequirement, setRefRequirement] = useState('');

  // Seeker form state
  const [skSchool, setSkSchool] = useState('');
  const [skDegree, setSkDegree] = useState('Master');
  const [skGradYear, setSkGradYear] = useState('2026');
  const [skWorkAuth, setSkWorkAuth] = useState('STEM OPT (3年)');
  const [skTargetCompany, setSkTargetCompany] = useState('');
  const [skRole, setSkRole] = useState('');
  const [skEmail, setSkEmail] = useState('');
  const [skWeChat, setSkWeChat] = useState('');
  const [skVoucherInfo, setSkVoucherInfo] = useState('');
  const [skNeedCouncilFastTrack, setSkNeedCouncilFastTrack] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const roleParam = params.get('role');
    if (roleParam === 'seeker') {
      setActiveTab('seeker');
    } else if (roleParam === 'referrer') {
      setActiveTab('referrer');
    }
  }, []);

  const handleCopyReferralNote = () => {
    const text = `Recommending fellow alum [Zhang] for the L4 Backend role. Strong distributed systems background from CMU with hands-on C++ storage engine contributions. Meets all core team requirements via VI AI for Good Foundation / ZJUAA NC Alum verification.`;
    navigator.clipboard.writeText(text);
    setCopiedText(true);
    setTimeout(() => setCopiedText(false), 2000);
  };

  const handleCopyVouchLink = () => {
    navigator.clipboard.writeText(`${SITE_CONFIG.canonicalOrigin}/vouch/zhang-cmu24`);
    setVouchCopied(true);
    setTimeout(() => setVouchCopied(false), 2000);
  };

  const buildMailto = (subject: string, lines: string[]) => {
    return `mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
  };

  const handleReferrerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!refCompany || !refEmail) return;
    const ref = 'AV-REF-' + Math.floor(100000 + Math.random() * 900000);
    setSubmittedRefId(ref);
    setSubmittedMailto(
      buildMailto(`[校友荐 · Alumni Vouch] 在职举荐人登记 ${refCompany} (${ref})`, [
        `参考编号: ${ref}`,
        `所在公司: ${refCompany}`,
        `职位/方向: ${refTitle || '未填'}`,
        `母校: ${refSchool || '未填'}`,
        `每周接收上限: ${refQuota} 份`,
        `邮箱: ${refEmail}`,
        `微信: ${refWeChat || '未填'}`,
        `候选人期望门槛: ${refRequirement || '未填'}`,
      ])
    );
    setSubmittedRole('referrer');
    setSubmitted(true);
  };

  const handleSeekerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!skSchool || !skEmail) return;
    const ref = 'AV-SK-' + Math.floor(100000 + Math.random() * 900000);
    setSubmittedRefId(ref);
    setSubmittedMailto(
      buildMailto(`[校友荐 · Alumni Vouch] 求职校友登记 ${skSchool} (${ref})`, [
        `参考编号: ${ref}`,
        `母校: ${skSchool}`,
        `学历: ${skDegree}`,
        `毕业/看机会年份: ${skGradYear}`,
        `工作授权状态: ${skWorkAuth}`,
        `目标公司: ${skTargetCompany || '未填'}`,
        `岗位方向: ${skRole || '未填'}`,
        `联系邮箱: ${skEmail}`,
        `微信: ${skWeChat || '未填'}`,
        `已有背书人: ${skVoucherInfo || '无'}`,
        `申请校友会工单直通: ${skNeedCouncilFastTrack ? '是' : '否'}`,
      ])
    );
    setSubmittedRole('seeker');
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#050b18] text-slate-100 flex flex-col font-sans selection:bg-indigo-500/30 selection:text-indigo-200">
      
      {/* Top Notification Bar: Trinity Ecosystem */}
      <aside
        aria-label="Trinity Ecosystem Switcher"
        className="bg-gradient-to-r from-[#070e22] via-[#0d1c3e] to-[#070e22] border-b border-indigo-500/30 px-4 py-2 text-xs text-indigo-200"
      >
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="bg-indigo-500/20 text-indigo-300 border border-indigo-400/40 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase whitespace-nowrap">
              Trinity 校友生态
            </span>
            <span className="hidden md:inline text-slate-300">
              校友讯 · 校友荐 · 校友创
            </span>
            <span className="hidden lg:inline text-indigo-200/80">
              | Alumni Signal · Alumni Vouch · Alumni Foundry
            </span>
          </div>
          <div className="flex items-center gap-3 text-slate-300">
            <a
              href={SITE_CONFIG.trinity.signal.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-300 transition-colors whitespace-nowrap"
            >
              校友讯 · Alumni Signal
            </a>
            <span className="text-slate-600">|</span>
            <span className="text-indigo-300 font-semibold bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/30 whitespace-nowrap">
              校友荐 · Alumni Vouch
            </span>
            <span className="text-slate-600">|</span>
            <a
              href={SITE_CONFIG.trinity.foundry.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-amber-300 transition-colors whitespace-nowrap"
            >
              校友创 · Alumni Foundry
            </a>
          </div>
        </div>
      </aside>

      {/* Main Navigation Header */}
      <header className="sticky top-0 z-40 bg-[#050b18]/90 backdrop-blur-xl border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 sm:h-20 flex items-center justify-between gap-3">
          {/* Logo Brand */}
          <a href="#" className="flex items-center gap-2.5 sm:gap-3 shrink-0 group">
            <BrandMark className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-transform shrink-0" />
            <div>
              <div className="flex items-baseline gap-1.5 whitespace-nowrap">
                <span className="text-base sm:text-xl font-bold tracking-tight text-white group-hover:text-indigo-300 transition-colors">
                  {SITE_CONFIG.brandZh}
                </span>
                <span className="text-sm sm:text-base font-medium text-amber-400">
                  · {SITE_CONFIG.brandEn}
                </span>
              </div>
              <p className="text-[11px] text-slate-400 hidden xl:block whitespace-nowrap">
                {SITE_CONFIG.sloganZh}
              </p>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-5 text-xs text-slate-300 shrink-0">
            <a href="#ai-demo" className="hover:text-white transition-colors whitespace-nowrap">AI 分诊评语</a>
            <a href="#web-of-trust" className="hover:text-cyan-300 transition-colors text-cyan-400 font-medium flex items-center gap-1 whitespace-nowrap">
              <Shield className="w-3 h-3 text-cyan-400 shrink-0" />
              <span>经历佐证网</span>
            </a>
            <a href="#workflow" className="hover:text-white transition-colors whitespace-nowrap">五态流转</a>
            <a href="#intake" className="hover:text-white transition-colors font-semibold text-indigo-300 whitespace-nowrap">内测报名</a>
            <a href="#compliance" className="hover:text-white transition-colors whitespace-nowrap">风控合规</a>
          </nav>

          {/* Ecosystem & Auth Buttons */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href="https://account.weiai.ai"
              target="_blank"
              rel="noreferrer"
              className="hidden sm:flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 text-xs hover:border-slate-700 transition-colors whitespace-nowrap"
            >
              <span>个人中心</span>
              <ExternalLink className="w-3 h-3 text-slate-500" />
            </a>

            {isAuthenticated ? (
              <div className="flex items-center gap-2">
                <span className="text-xs text-indigo-300 font-mono hidden sm:inline">{user?.email}</span>
                <button
                  onClick={() => logout({ logoutParams: { returnTo: window.location.origin } })}
                  className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold whitespace-nowrap"
                >
                  退出
                </button>
              </div>
            ) : (
              <button
                onClick={() => loginWithRedirect()}
                className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-white text-xs font-bold shadow-md shadow-indigo-500/20 transition-all active:scale-95 whitespace-nowrap"
              >
                SSO 登录
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content Body */}
      <main className="flex-1">

        {/* Hero Section */}
        <section className="relative overflow-hidden pt-12 pb-16 sm:pt-20 sm:pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center space-y-8">
          {/* Ambient Background Glows */}
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute top-1/2 -left-24 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

          {/* Badges */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/80 border border-indigo-500/30 text-xs text-indigo-300 backdrop-blur shadow-lg">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            <span>以校友信任为基石 · 以具名举荐为桥梁</span>
            <span className="text-slate-600">|</span>
            <span className="text-slate-400 font-medium">
              <a
                href="https://viaiforgood.org/zh-CN/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-indigo-300 underline"
              >
                唯爱智能公益基金会 (VI AI for Good Foundation)
              </a>{' '}
              × 北美浙江大学校友会北卡分会
            </span>
          </div>

          {/* Headline & Canonical Masthead */}
          <div className="space-y-4 max-w-3xl mx-auto">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight">
              <span className="block">{SITE_CONFIG.brandZh}</span>
              <span className="block mt-1 text-2xl sm:text-3xl lg:text-4xl font-serif font-semibold text-amber-300 tracking-normal">
                {SITE_CONFIG.brandEn}
              </span>
            </h1>
            <div className="space-y-1.5">
              <p className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-indigo-300 via-cyan-200 to-amber-200 bg-clip-text text-transparent">
                {SITE_CONFIG.sloganZh}
              </p>
              <p
                className="text-base sm:text-lg italic text-amber-200/85"
                style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
              >
                {SITE_CONFIG.sloganEn}
              </p>
            </div>
            <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
              学长具名 · 拒绝海投 · 1 对 1 纯净直推。汇聚 Google、Meta、OpenAI、微软、Apple 及前沿科技企业在职校友，通过客观经历佐证与 AI 一页分诊卡，让真实的了解连接下一次机会。
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-slate-400 pt-1">
              <span className="inline-flex items-center gap-1 text-emerald-400 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5" /> 完成校友认证即可参与（无熟人也可申请）
              </span>
              <span className="text-slate-600 hidden sm:inline">·</span>
              <span className="inline-flex items-center gap-1 text-cyan-300 font-medium">
                <Shield className="w-3.5 h-3.5" /> 15 秒客观经历确认（非连带人格担保）
              </span>
              <span className="text-slate-600 hidden sm:inline">·</span>
              <span className="inline-flex items-center gap-1 text-amber-300 font-mono">
                {SITE_CONFIG.canonicalHost}
              </span>
            </div>
          </div>

          {/* Dual CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto pt-2">
            <a
              href="#intake"
              onClick={() => setActiveTab('referrer')}
              className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-xl shadow-indigo-500/25 transition-all active:scale-95"
            >
              <Briefcase className="w-4 h-4" />
              <span>在职引路人 / 举荐人登记 (首批 30 席)</span>
            </a>

            <a
              href="#intake"
              onClick={() => setActiveTab('seeker')}
              className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700 hover:border-slate-600 text-slate-200 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all active:scale-95"
            >
              <Users className="w-4 h-4 text-cyan-400" />
              <span>求职校友排队报名 (申请举荐)</span>
            </a>
          </div>

          {/* Trust Guarantees */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-3xl mx-auto pt-6 text-left">
            <div className="p-3 rounded-xl bg-slate-900/50 border border-slate-800/80">
              <div className="flex items-center gap-1.5 text-xs font-bold text-white">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> 100% 真实在职
              </div>
              <p className="text-[11px] text-slate-400 mt-0.5">严格校验企业邮箱与校友身份</p>
            </div>

            <div className="p-3 rounded-xl bg-slate-900/50 border border-slate-800/80">
              <div className="flex items-center gap-1.5 text-xs font-bold text-white">
                <Shield className="w-3.5 h-3.5 text-indigo-400" /> 严禁任何对价
              </div>
              <p className="text-[11px] text-slate-400 mt-0.5">纯校友公益互助，永久免费</p>
            </div>

            <div className="p-3 rounded-xl bg-slate-900/50 border border-slate-800/80">
              <div className="flex items-center gap-1.5 text-xs font-bold text-white">
                <Clock className="w-3.5 h-3.5 text-amber-400" /> 每周配额限流
              </div>
              <p className="text-[11px] text-slate-400 mt-0.5">每周最多2~3份，保护内推人精力</p>
            </div>

            <div className="p-3 rounded-xl bg-slate-900/50 border border-slate-800/80">
              <div className="flex items-center gap-1.5 text-xs font-bold text-white">
                <Lock className="w-3.5 h-3.5 text-cyan-400" /> 隐私私有存储
              </div>
              <p className="text-[11px] text-slate-400 mt-0.5">私有 R2 加密，严禁 AI 语料滥用</p>
            </div>
          </div>
        </section>

        {/* Section 2: AI Triage Showcase (P0 Killer Feature) */}
        <section id="ai-demo" className="py-12 bg-slate-900/40 border-y border-slate-800/80">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="text-center space-y-2">
              <span className="text-[11px] font-bold text-indigo-400 uppercase tracking-wider font-mono">
                P0 Killer Feature · 为内推人减负
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-white">
                AI 候选人一页分诊卡与评语生成
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto">
                不让在职工程师翻看臃肿的 3 页 PDF。系统将简历与 JD 压成一页对比表，并直接草拟好粘贴至 Workday 的评语。
              </p>
            </div>

            {/* Interactive Card */}
            <div className="bg-gradient-to-b from-slate-900/90 via-[#0a1733]/90 to-slate-900/90 border border-indigo-500/30 rounded-3xl p-5 sm:p-8 shadow-2xl backdrop-blur-xl space-y-6">
              
              {/* Header Bar */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/20 border border-indigo-400/40 flex items-center justify-center font-bold text-indigo-300">
                    张
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-white text-sm">张校友</span>
                      <span className="text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-1.5 py-0.2 rounded font-mono">
                        校友已认证 · 清华 18 级本 / CMU 22 级 MS
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5">目标内推：Google Core Infra · L4 Backend Engineer (Sunnyvale)</p>
                  </div>
                </div>

                {/* Work Auth Tag */}
                <div className="px-3 py-1 rounded-xl bg-indigo-950/80 border border-indigo-500/40 text-xs font-mono text-indigo-300 shrink-0">
                  <span>🛂 身份状态：</span>
                  <strong className="text-white">STEM OPT (剩余2.5年)</strong>
                  <span className="text-[10px] text-emerald-400 ml-1.5">✓ 历史 LCA 支持率 98%</span>
                </div>
              </div>

              {/* Matcher Table */}
              <div className="space-y-3">
                <div className="text-xs font-bold text-slate-300 flex items-center justify-between">
                  <span>岗位关键要求 vs 简历客观证据链 (可溯源)</span>
                  <span className="text-[11px] text-slate-500">拒绝无依据的单一打分</span>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800/90 flex items-start gap-3">
                    <span className="text-emerald-400 font-bold shrink-0">✓ 吻合</span>
                    <div>
                      <strong className="text-white">分布式存储与高并发：</strong>
                      <span className="text-slate-300 ml-1">简历第 2 段有与 Google Spanner 类似架构的分布式 KV 引擎自研经历，支持 10w+ QPS。</span>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800/90 flex items-start gap-3">
                    <span className="text-emerald-400 font-bold shrink-0">✓ 吻合</span>
                    <div>
                      <strong className="text-white">C++ / Go 核心系统编程：</strong>
                      <span className="text-slate-300 ml-1">拥有 1.2k Star GitHub 基础设施开源项目核心代码贡献记录。</span>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800/90 flex items-start gap-3">
                    <span className="text-amber-400 font-bold shrink-0">❓ 待补</span>
                    <div>
                      <strong className="text-white">云原生 Kubernetes 编排：</strong>
                      <span className="text-slate-300 ml-1">简历未显式体现大型集群实操，自述仅有本地单机部署经验。</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Auto-Drafted Referral Note */}
              <div className="bg-slate-950 p-4 rounded-2xl border border-indigo-500/30 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                    <span className="font-bold text-white">AI 推荐评语草稿 (直接粘贴至 Workday 内部推荐栏)</span>
                  </div>
                  <button
                    onClick={handleCopyReferralNote}
                    className="flex items-center gap-1 text-[11px] text-indigo-300 hover:text-white transition-colors bg-indigo-500/20 px-2.5 py-1 rounded-lg border border-indigo-400/40"
                  >
                    {copiedText ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-400" />
                        <span>已复制评语</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>一键复制评语</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="p-3 rounded-xl bg-[#070e1e] border border-slate-800 text-xs font-mono text-indigo-200 leading-relaxed">
                  "Recommending fellow alum [Zhang] for the L4 Backend role. Strong distributed systems background from CMU with hands-on C++ storage engine contributions. Meets all core team requirements via VI AI for Good Foundation / ZJUAA NC Alum verification."
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <button className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs transition-colors shadow">
                    确认已提交内网
                  </button>
                  <button className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 text-xs transition-colors">
                    使用礼貌模板婉拒
                  </button>
                  <span className="text-[10px] text-slate-500 ml-auto">
                    内推人在职合规有保障 · 绝不向求职者许诺录用保证
                  </span>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Section 2.5: Web-of-Trust Lite: Experience Proof & Queue Prioritization */}
        <section id="web-of-trust" className="py-14 bg-gradient-to-b from-[#060e22] via-[#08122c] to-[#050b18] border-b border-slate-800">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            
            {/* Header */}
            <div className="text-center space-y-3">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
                <Shield className="w-3.5 h-3.5 text-cyan-400" />
                <span>Web-of-Trust Lite · 校友经历佐证与队列加权</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                校友经历客观佐证 · 智能队列优先加权
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto leading-relaxed">
                彻底拒绝死板关卡。<strong>母校认证即享全域申请资格</strong>（限额2份活动申请保护供给侧）；在职校友出具<strong>【客观项目经历佐证】</strong>即可激活【高信度置顶队列】；唯爱智能公益基金会 / 北美浙江大学校友会北卡分会 职场工单直通，免除连坐，杜绝冷启动死锁。
              </p>
            </div>

            {/* 3 Strategic Pillars Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div className="p-5 rounded-2xl bg-slate-900/80 border border-indigo-500/30 space-y-2">
                <div className="flex items-center gap-2 text-indigo-300 font-bold text-sm">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>保底申请权 · 不设公司阶梯门槛</span>
                </div>
                <p className="text-slate-400 leading-relaxed">
                  通过北美高校校友身份认证即可申请全平台开放岗位。严格限制<strong>每人同时最多2份活动中申请</strong>，从源头防止盲目海投。
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-900/80 border border-cyan-500/30 space-y-2">
                <div className="flex items-center gap-2 text-cyan-300 font-bold text-sm">
                  <Zap className="w-4 h-4 text-amber-400" />
                  <span>客观经历佐证 · 队列置顶加权</span>
                </div>
                <p className="text-slate-400 leading-relaxed">
                  获得在职学长确认真实项目与协作事实，直接进入内推人<strong>置顶优先阅览队列</strong>，并附带可溯源经历证据，大幅提升回复率。
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-900/80 border border-emerald-500/30 space-y-2">
                <div className="flex items-center gap-2 text-emerald-300 font-bold text-sm">
                  <Award className="w-4 h-4 text-emerald-400" />
                  <span>校友会定额工单 · 官方核验同权直通</span>
                </div>
                <p className="text-slate-400 leading-relaxed">
                  初来北美暂无大厂熟人？提交标准化作品集工单，由 <strong>唯爱智能公益基金会 / 北美浙江大学校友会北卡分会 职场干事出具官方客观核验章（1=1同权）</strong>，免除会长私信拥堵。
                </p>
              </div>
            </div>

            {/* Live Interactive Simulator Box */}
            <div className="bg-slate-900/90 border border-slate-700/80 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl backdrop-blur-xl">
              
              {/* Simulator Header */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-600 to-indigo-600 flex items-center justify-center font-bold text-white text-lg shadow-md">
                    张
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-white font-bold text-base">张校友 (模拟候选人)</span>
                      <span className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded border border-slate-700 font-mono">
                        CMU '24 MS · 清华 '18 BS
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5">目标意向：Google Core Infra · L4 Backend Engineer (可直接申请)</p>
                  </div>
                </div>

                {/* Status Indicator */}
                <div className="flex items-center gap-2">
                  <div className="text-right">
                    <div className="text-xs text-slate-400">当前经历佐证</div>
                    <div className="text-base font-black font-mono text-cyan-300">
                      {isFastTrack ? '分会官方工单核验' : `${vouchCount} 项客观佐证`}
                    </div>
                  </div>
                  <div className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
                    (vouchCount >= 2 || isFastTrack)
                      ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                      : vouchCount === 1
                      ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40'
                      : 'bg-slate-800 text-slate-300 border-slate-700'
                  }`}>
                    {(vouchCount >= 2 || isFastTrack)
                      ? '🌟 置顶推荐队列 (多源经历已佐证)'
                      : vouchCount === 1
                      ? '★ 优先处理队列 (单项佐证已确认)'
                      : '标准排队队列 (已拥有申请资格)'}
                  </div>
                </div>
              </div>

              {/* Priority Queue Visualizer */}
              <div className="space-y-2">
                <div className="w-full bg-slate-950 h-3 rounded-full overflow-hidden border border-slate-800 p-0.5">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-cyan-500 via-indigo-500 to-emerald-400 transition-all duration-500"
                    style={{
                      width: isFastTrack ? '100%' : vouchCount === 0 ? '25%' : vouchCount === 1 ? '60%' : '100%'
                    }}
                  />
                </div>
                <div className="grid grid-cols-3 text-[10px] text-center font-mono">
                  <span className={vouchCount >= 0 ? 'text-slate-300 font-bold' : 'text-slate-600'}>标准申请队列 (基础入驻)</span>
                  <span className={(vouchCount >= 1 || isFastTrack) ? 'text-cyan-300 font-bold' : 'text-slate-600'}>优先阅览队列 (1项经历佐证)</span>
                  <span className={(vouchCount >= 2 || isFastTrack) ? 'text-emerald-400 font-bold' : 'text-slate-600'}>置顶推荐队列 (2项佐证/分会核验)</span>
                </div>
              </div>

              {/* Endorsement Feed (Dynamic) */}
              <div className="space-y-3">
                <div className="text-xs font-bold text-slate-300 flex items-center justify-between">
                  <span>已绑定的客观经历证明 ({isFastTrack ? '分会官方工单核验' : `${vouchCount} 项`})</span>
                  <span className="text-[11px] text-slate-500">仅确认证明人了解的客观事实 · 不承担连带责任</span>
                </div>

                {isFastTrack ? (
                  <div className="p-4 rounded-2xl bg-emerald-950/40 border border-emerald-500/40 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center font-bold text-xs border border-emerald-400/40">
                          联
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <strong className="text-white text-xs">VI AI for Good Foundation × ZJUAA NC · 职场工单官方核验章</strong>
                            <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-1.5 py-0.5 rounded border border-emerald-500/30">
                              书面工单审核通过 (1=1 同权)
                            </span>
                          </div>
                          <span className="text-[11px] text-slate-400">核验人：公益职场干事 (唯爱智能公益基金会 / 北美浙江大学校友会北卡分会 联合备案)</span>
                        </div>
                      </div>
                      <span className="text-[10px] text-emerald-400 font-mono">2026-09-17 备案</span>
                    </div>
                    <p className="text-xs text-slate-300 bg-slate-950/60 p-2.5 rounded-xl border border-slate-800/80">
                      "已审核该校友毕业证书与 GitHub 开源分布式存储项目仓库。学历与核心代码贡献事实清晰真实，特此授予校友会官方经历核验佐证章。"
                    </p>
                  </div>
                ) : vouchCount === 0 ? (
                  <div className="p-6 rounded-2xl bg-slate-950/60 border border-dashed border-slate-800 text-center space-y-2">
                    <UserCheck className="w-8 h-8 text-slate-500 mx-auto" />
                    <p className="text-xs text-slate-300">候选人已完成母校认证，当前在【标准申请队列】中正常排队（无需凑齐多票亦可投递）</p>
                    <p className="text-[11px] text-slate-500">如需在内推人清单中获得【优先队列置顶】，可邀请共事过的学长出具项目经历佐证，或申请分会工单！</p>
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {vouchCount >= 1 && (
                      <div className="p-3.5 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-1.5">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="w-7 h-7 rounded-lg bg-indigo-500/20 text-indigo-300 flex items-center justify-center font-bold text-xs">
                              李
                            </div>
                            <span className="text-white text-xs font-bold">李校友 · Google Core Infra Tech Lead (清华 15 级)</span>
                            <span className="text-[10px] bg-indigo-500/20 text-indigo-300 px-1.5 py-0.5 rounded border border-indigo-500/30">
                              清华本科项目合作者
                            </span>
                          </div>
                          <span className="text-[10px] text-slate-500 font-mono">2026-09-15 确认</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-[10px] text-emerald-400">
                          <span className="bg-emerald-950/60 px-1.5 py-0.5 rounded border border-emerald-500/30">✓ 共同完成 KV 存储引擎研发</span>
                          <span className="bg-emerald-950/60 px-1.5 py-0.5 rounded border border-emerald-500/30">✓ 代码严谨度过硬</span>
                        </div>
                        <p className="text-xs text-slate-300">"我和张同学在清华共同做过分布式存储课程设计，其 GitHub 模块二次开发非常扎实，客观属实。"</p>
                      </div>
                    )}

                    {vouchCount >= 2 && (
                      <div className="p-3.5 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-1.5">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="w-7 h-7 rounded-lg bg-cyan-500/20 text-cyan-300 flex items-center justify-center font-bold text-xs">
                              王
                            </div>
                            <span className="text-white text-xs font-bold">王校友 · Meta Ads Staff SDE (CMU 20 级)</span>
                            <span className="text-[10px] bg-cyan-500/20 text-cyan-300 px-1.5 py-0.5 rounded border border-cyan-500/30">
                              CMU 实验室同组
                            </span>
                          </div>
                          <span className="text-[10px] text-slate-500 font-mono">2026-09-16 确认</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-[10px] text-emerald-400">
                          <span className="bg-emerald-950/60 px-1.5 py-0.5 rounded border border-emerald-500/30">✓ 共同发表顶会 Workshop</span>
                          <span className="bg-emerald-950/60 px-1.5 py-0.5 rounded border border-emerald-500/30">✓ 团队协作极强</span>
                        </div>
                        <p className="text-xs text-slate-300">"CMU 实验室同组学弟，核心系统的实验复现与基准测试均由其独立主导，工程执行力可靠。"</p>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Action Toolbar */}
              <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-slate-800">
                <button
                  onClick={() => {
                    setIsFastTrack(false);
                    setVouchCount((prev) => Math.min(2, prev + 1));
                  }}
                  disabled={vouchCount >= 2 && !isFastTrack}
                  className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 disabled:opacity-40 text-white font-bold text-xs flex items-center gap-1.5 shadow transition-all active:scale-95"
                >
                  <UserCheck className="w-3.5 h-3.5" />
                  <span>模拟在职学长出具客观经历佐证 (+1)</span>
                </button>

                <button
                  onClick={() => {
                    setIsFastTrack(!isFastTrack);
                    if (!isFastTrack) setVouchCount(2);
                  }}
                  className={`px-4 py-2 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all active:scale-95 border ${
                    isFastTrack
                      ? 'bg-emerald-600 text-white border-emerald-400'
                      : 'bg-slate-800 hover:bg-slate-700 text-emerald-300 border-emerald-500/30'
                  }`}
                >
                  <Zap className="w-3.5 h-3.5 text-amber-400" />
                  <span>{isFastTrack ? '已启用校友会工单核验 (1=1 同权)' : '启用【校友会工单直通】(1=1 同权)'}</span>
                </button>

                <button
                  onClick={() => setShowVouchModal(true)}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs flex items-center gap-1.5 shadow transition-all active:scale-95 ml-auto"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>生成求经历佐证卡片</span>
                </button>

                <button
                  onClick={() => {
                    setVouchCount(0);
                    setIsFastTrack(false);
                  }}
                  className="px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white text-xs border border-slate-800"
                >
                  重置模拟
                </button>
              </div>

            </div>

          </div>
        </section>

        {/* Section 3: 5-State Workflow */}
        <section id="workflow" className="py-12 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-2">
            <span className="text-[11px] font-bold text-indigo-400 uppercase tracking-wider font-mono">
              Transparent & Compliant
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-white">五态流转看板 · 进度客观透明</h2>
            <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto">
              不许诺无法核实的“内部 Referral ID 自动对接”，收敛为纯粹真实的五步闭环流转。
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 text-xs">
            <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-1.5 relative">
              <div className="w-6 h-6 rounded-full bg-slate-800 text-slate-300 flex items-center justify-center font-mono font-bold text-[11px]">
                1
              </div>
              <h4 className="font-bold text-white text-sm">已提交申请</h4>
              <p className="text-slate-400 text-[11px] leading-relaxed">
                求职者填写规范材料包，未达内推人基础门槛由系统自动拦截。
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-1.5 relative">
              <div className="w-6 h-6 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-400/30 flex items-center justify-center font-mono font-bold text-[11px]">
                2
              </div>
              <h4 className="font-bold text-indigo-300 text-sm">待内推人查阅</h4>
              <p className="text-slate-400 text-[11px] leading-relaxed">
                进入学长学姐每周专属清单，求职者实时掌握排队位次。
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-1.5 relative">
              <div className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/30 flex items-center justify-center font-mono font-bold text-[11px]">
                3
              </div>
              <h4 className="font-bold text-amber-300 text-sm">待补材料/婉拒</h4>
              <p className="text-slate-400 text-[11px] leading-relaxed">
                一键补充关键经历，或使用标准模板礼貌婉拒，体面保护校友关系。
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-1.5 relative">
              <div className="w-6 h-6 rounded-full bg-purple-500/20 text-purple-300 border border-purple-400/30 flex items-center justify-center font-mono font-bold text-[11px]">
                4
              </div>
              <h4 className="font-bold text-purple-300 text-sm">确认已提交内网</h4>
              <p className="text-slate-400 text-[11px] leading-relaxed">
                内推人在雇主系统提交后点击确认，正式进入官方招聘管道。
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/70 border border-emerald-500/30 bg-emerald-950/20 space-y-1.5 relative">
              <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 flex items-center justify-center font-mono font-bold text-[11px]">
                5
              </div>
              <h4 className="font-bold text-emerald-300 text-sm">确认进入面试</h4>
              <p className="text-slate-400 text-[11px] leading-relaxed">
                由求职者在收到 HR 邮件后主动回写确认，回馈内推感谢闭环。
              </p>
            </div>
          </div>
        </section>

        {/* Section 4: Interactive Intake Form (Referrer vs Seeker) */}
        <section id="intake" className="py-12 bg-slate-900/40 border-t border-slate-800">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 space-y-6">
            <div className="text-center space-y-2">
              <span className="text-[11px] font-bold text-indigo-400 uppercase tracking-wider font-mono">
                Intake & Waitlist
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-white">首批封闭内测登记通道</h2>
              <p className="text-xs sm:text-sm text-slate-400">
                第一期仅招募 30 位名企在职引路人/举荐人，以及按配额开放同等规模的求职校友。
              </p>
            </div>

            {/* Toggle Switch */}
            <div className="flex p-1 bg-slate-950 rounded-2xl border border-slate-800">
              <button
                onClick={() => { setActiveTab('referrer'); setSubmitted(false); }}
                className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                  activeTab === 'referrer'
                    ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/25'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Briefcase className="w-3.5 h-3.5" />
                <span>我是在职校友 (提供举荐 · v.vi.fyi / r.vi.fyi)</span>
              </button>

              <button
                onClick={() => { setActiveTab('seeker'); setSubmitted(false); }}
                className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                  activeTab === 'seeker'
                    ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/25'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <GraduationCap className="w-3.5 h-3.5" />
                <span>我是求职校友 (申请举荐 · c.vi.fyi)</span>
              </button>
            </div>

            {/* Form Box */}
            <div className="bg-slate-900 border border-indigo-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-5">
              
              {submitted ? (
                <div className="text-center py-8 space-y-4">
                  <div className="w-16 h-16 rounded-3xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/20">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-lg font-bold text-white">
                      {submittedRole === 'referrer' ? '引路人登记表已生成' : '求职校友预约表已生成'}
                    </h3>
                    <p className="text-xs text-slate-300 max-w-md mx-auto leading-relaxed">
                      参考编号：<span className="font-mono text-amber-300 font-bold">{submittedRefId}</span>。
                      请点击下方按钮通过邮件直接发送给校友荐工作组，或关注微信公众号{' '}
                      <span className="font-mono text-indigo-300">{SITE_CONFIG.wechatOfficialAccount}</span> 备注编号建联。
                    </p>
                  </div>
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                    <a
                      href={submittedMailto}
                      className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-xs font-bold text-white inline-flex items-center gap-1.5 shadow-lg shadow-indigo-500/25"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      一键通过邮件发送登记表
                    </a>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-indigo-300 transition-colors"
                    >
                      返回修改
                    </button>
                  </div>
                </div>
              ) : activeTab === 'referrer' ? (
                /* Referrer Form */
                <form onSubmit={handleReferrerSubmit} className="space-y-4 text-xs">
                  <div className="p-3 rounded-xl bg-indigo-950/40 border border-indigo-500/30 text-indigo-200 text-[11px] leading-relaxed">
                    💡 <strong>内推人专属保护</strong>：您的姓名与私人微信号默认绝不对外公开，申请者只能看到您的母校、公司与方向。每周最多仅向您推送 {refQuota} 份材料，随时可一键暂停。
                  </div>

                  <div className="flex items-center gap-2 p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-[11px]">
                    <Zap className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>企业邮箱验证后自动授予<strong>【创世背书人】</strong>身份，每月享有 3 张信用背书券，无需他人为您背书。</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="font-bold text-slate-300">所在公司 (Company) *</label>
                      <input
                        type="text"
                        required
                        placeholder="例如: Google / Meta / OpenAI / 微软"
                        value={refCompany}
                        onChange={(e) => setRefCompany(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-indigo-500 text-white outline-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="font-bold text-slate-300">当前职位或方向 (Title / Domain)</label>
                      <input
                        type="text"
                        placeholder="例如: Senior SDE / AI Research / PM"
                        value={refTitle}
                        onChange={(e) => setRefTitle(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-indigo-500 text-white outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="font-bold text-slate-300">毕业高校母校 (Alumni School)</label>
                      <input
                        type="text"
                        placeholder="例如: 浙大 / 清华 / 北大 / CMU / UIUC"
                        value={refSchool}
                        onChange={(e) => setRefSchool(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-indigo-500 text-white outline-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="font-bold text-slate-300">每周愿意接收上限 (Weekly Limit)</label>
                      <select
                        value={refQuota}
                        onChange={(e) => setRefQuota(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white outline-none"
                      >
                        <option value="1">每周最多 1 份 (精选推本组)</option>
                        <option value="2">每周最多 2 份 (适中)</option>
                        <option value="3">每周最多 3 份 (高意愿)</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="font-bold text-slate-300">工作邮箱或主要邮箱 *</label>
                      <input
                        type="email"
                        required
                        placeholder="name@company.com 或 personal"
                        value={refEmail}
                        onChange={(e) => setRefEmail(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-indigo-500 text-white outline-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="font-bold text-slate-300">微信微信号 (联络对接专用，不对外)</label>
                      <input
                        type="text"
                        placeholder="用于工作组闭环拉群"
                        value={refWeChat}
                        onChange={(e) => setRefWeChat(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-indigo-500 text-white outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-slate-300">您对候选人的期望门槛 (可选)</label>
                    <input
                      type="text"
                      placeholder="例如: 必须具有 1 段北美名企实习 / 具备 C++ 功底 / 同校优先"
                      value={refRequirement}
                      onChange={(e) => setRefRequirement(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-indigo-500 text-white outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-white font-bold text-xs shadow-lg shadow-indigo-500/25 transition-all active:scale-95"
                  >
                    提交并锁定首批引路人名额
                  </button>
                </form>
              ) : (
                /* Seeker Form */
                <form onSubmit={handleSeekerSubmit} className="space-y-4 text-xs">
                  <div className="p-3 rounded-xl bg-cyan-950/40 border border-cyan-500/30 text-cyan-200 text-[11px] leading-relaxed">
                    🎓 <strong>求职校友须知</strong>：这不是海投看板。每一个坑位均有严格接收配额，请确保材料真实规范。内测期优先向已完成母校校友认证的同学开放。
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="font-bold text-slate-300">就读或毕业高校母校 *</label>
                      <input
                        type="text"
                        required
                        placeholder="国内母校及北美就读院校"
                        value={skSchool}
                        onChange={(e) => setSkSchool(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-cyan-500 text-white outline-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="font-bold text-slate-300">最高学历与学位</label>
                      <select
                        value={skDegree}
                        onChange={(e) => setSkDegree(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white outline-none"
                      >
                        <option value="Bachelor">本科 (Bachelor)</option>
                        <option value="Master">硕士 (Master)</option>
                        <option value="PhD">博士 (PhD)</option>
                        <option value="PostDoc">博士后 (Postdoc)</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="font-bold text-slate-300">当前工作签证身份 (Work Auth) *</label>
                      <select
                        value={skWorkAuth}
                        onChange={(e) => setSkWorkAuth(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white outline-none font-mono"
                      >
                        <option value="STEM OPT (3年)">STEM OPT (剩余 2~3 年)</option>
                        <option value="OPT (首年)">OPT 首年 (需要抽签)</option>
                        <option value="H-1B Transfer">H-1B 现职 (可直接 Transfer)</option>
                        <option value="Day-1 CPT">Day-1 CPT 合法工作</option>
                        <option value="Green Card / Citizen">绿卡 (GC) / 公民</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="font-bold text-slate-300">期望毕业或看机会年份</label>
                      <select
                        value={skGradYear}
                        onChange={(e) => setSkGradYear(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white outline-none font-mono"
                      >
                        <option value="2026">2026 年 (应届或在职)</option>
                        <option value="2027">2027 年 (次年毕业)</option>
                        <option value="Experienced">在职社招 (3年+经历)</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="font-bold text-slate-300">目标心仪公司 (最多 3 家)</label>
                      <input
                        type="text"
                        placeholder="例如: Google, Meta, OpenAI"
                        value={skTargetCompany}
                        onChange={(e) => setSkTargetCompany(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-cyan-500 text-white outline-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="font-bold text-slate-300">求职意向岗位族</label>
                      <input
                        type="text"
                        placeholder="例如: Backend / ML / Fullstack"
                        value={skRole}
                        onChange={(e) => setSkRole(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-cyan-500 text-white outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="font-bold text-slate-300">联系邮箱 *</label>
                      <input
                        type="email"
                        required
                        placeholder="用于接收内测资格通知"
                        value={skEmail}
                        onChange={(e) => setSkEmail(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-cyan-500 text-white outline-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="font-bold text-slate-300">微信号 (可选)</label>
                      <input
                        type="text"
                        placeholder="方便校友会志愿者建联"
                        value={skWeChat}
                        onChange={(e) => setSkWeChat(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-cyan-500 text-white outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                    <div className="space-y-1">
                      <label className="font-bold text-slate-300">已有在职背书人姓名或企业邮箱 (可选)</label>
                      <input
                        type="text"
                        placeholder="例如: 张学长 @ Google / wang@meta.com"
                        value={skVoucherInfo}
                        onChange={(e) => setSkVoucherInfo(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-cyan-500 text-white outline-none"
                      />
                      <p className="text-[10px] text-slate-500">已获得校友背书者可加快审核与解锁速度</p>
                    </div>

                    <div className="flex flex-col justify-center space-y-1 sm:pt-2">
                      <label className="flex items-start gap-2 cursor-pointer select-none bg-slate-950/60 p-2.5 rounded-xl border border-slate-800 hover:border-slate-700 transition-colors">
                        <input
                          type="checkbox"
                          checked={skNeedCouncilFastTrack}
                          onChange={(e) => setSkNeedCouncilFastTrack(e.target.checked)}
                          className="w-4 h-4 mt-0.5 rounded border-slate-700 text-cyan-500 focus:ring-0 bg-slate-900"
                        />
                        <span className="text-[11px] text-slate-300">
                          初来北美暂无学长人脉，申请<strong>【唯爱智能公益基金会 / 北美浙江大学校友会北卡分会 工单直通】</strong>经历核验（干事官方核验 1=1 同权）
                        </span>
                      </label>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-xs shadow-lg shadow-cyan-500/25 transition-all active:scale-95"
                  >
                    提交求职排队意向
                  </button>
                </form>
              )}

            </div>
          </div>
        </section>

        {/* Section 5: Compliance Redlines */}
        <section id="compliance" className="py-12 max-w-4xl mx-auto px-4 sm:px-6 space-y-4">
          <div className="p-6 rounded-3xl bg-slate-950/80 border border-slate-800 space-y-4">
            <div className="flex items-center gap-2 text-rose-400 font-bold text-sm">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>严正合规底线、数据安全与内测期隐私架构标准 (Security, Privacy &amp; Compliance)</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs">
              <div className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
                <div className="flex items-center gap-1.5 font-bold text-indigo-300">
                  <Shield className="w-3.5 h-3.5 text-indigo-400" />
                  <span>数据最小化与持久化备份设计（内测架构）</span>
                </div>
                <p className="text-slate-400 text-[11px] leading-relaxed">
                  当前页面为封闭内测登记入口，不直接托管简历文件；正式内测工作台上线前将落地加密关系数据库备份与审计日志，确保核心记录可追溯与可恢复。
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
                <div className="flex items-center gap-1.5 font-bold text-cyan-300">
                  <Lock className="w-3.5 h-3.5 text-cyan-400" />
                  <span>简历 15 分钟短效预签名访问设计</span>
                </div>
                <p className="text-slate-400 text-[11px] leading-relaxed">
                  正式内测启用简历上传后，简历文件将存放于私有对象存储，仅对授权在职内推人签发 15 分钟临时短效访问链接，杜绝公开静态 URL 与遍历抓取。
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
                <div className="flex items-center gap-1.5 font-bold text-emerald-300">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>严禁 AI 大模型预训练语料</span>
                </div>
                <p className="text-slate-400 text-[11px] leading-relaxed">
                  AI 分诊与评语辅助功能仅在启用零数据留存（Zero-Data-Retention）API 配置下运行，求职者简历与项目经历<strong>绝不用于任何公共大模型训练</strong>。
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
                <div className="flex items-center gap-1.5 font-bold text-amber-300">
                  <Zap className="w-3.5 h-3.5 text-amber-400" />
                  <span>数据被遗忘权与随时删除</span>
                </div>
                <p className="text-slate-400 text-[11px] leading-relaxed">
                  求职校友享有完整数据主权，可随时撤回授权并要求彻底删除所有登记与简历档案；系统严格遵守 EEOC 反歧视原则，不采集种族、宗教等受保护特征。
                </p>
              </div>
            </div>

            <div className="space-y-1.5 text-xs text-slate-400 leading-relaxed border-t border-slate-800/80 pt-3">
              <p>
                <strong>公益互助与免责原则：</strong>
                {SITE_CONFIG.brandFull}（{SITE_CONFIG.canonicalHost}）为非营利性校友互助协作工具，对校友永久免费，严禁任何买卖内推码或付费优先交易。平台仅提供校友具名举荐与材料整理工具，不保证任何提交或面试录用结果，亦不提供移民法律意见。举荐系校友基于客观经历之独立见证，不构成任何连带担保。
              </p>
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 py-10 bg-[#040813] text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <BrandMark className="w-8 h-8 rounded-lg shrink-0" />
              <div>
                <div className="text-slate-200 font-bold">{SITE_CONFIG.brandFull}</div>
                <div className="text-[11px] text-amber-300/90">
                  {SITE_CONFIG.sloganZh} · {SITE_CONFIG.sloganEn}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-[11px]">
              <span className="text-slate-400 font-semibold">Trinity:</span>
              <a href={SITE_CONFIG.trinity.signal.url} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-300 transition-colors">
                校友讯 · Alumni Signal
              </a>
              <span>·</span>
              <a href={SITE_CONFIG.trinity.vouch.url} className="text-indigo-300 font-semibold">
                校友荐 · Alumni Vouch
              </a>
              <span>·</span>
              <a href={SITE_CONFIG.trinity.foundry.url} target="_blank" rel="noopener noreferrer" className="hover:text-amber-300 transition-colors">
                校友创 · Alumni Foundry
              </a>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[11px]">
            <div>
              © 2026 {SITE_CONFIG.brandFull}.{' '}
              <a
                href="https://viaiforgood.org"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-300 hover:underline"
              >
                VI AI for Good Foundation (501(c)(3))
              </a>{' '}
              × ZJUAA NC. All rights reserved.
            </div>

            <div className="flex flex-wrap items-center gap-3 font-mono">
              <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="text-indigo-300 hover:underline">
                {SITE_CONFIG.contactEmail}
              </a>
              <span>·</span>
              <a href={`mailto:${SITE_CONFIG.backupEmail}`} className="text-slate-400 hover:text-slate-200 hover:underline" title="Backup Email">
                {SITE_CONFIG.backupEmail}
              </a>
              <span>·</span>
              <span>{SITE_CONFIG.canonicalHost}</span>
              <span>·</span>
              <span>c.vi.fyi</span>
              <span>·</span>
              <span>v.vi.fyi</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Shareable Vouch Card Modal */}
      {showVouchModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-slate-900 border border-indigo-500/40 rounded-3xl max-w-md w-full p-6 space-y-5 shadow-2xl relative animate-in fade-in zoom-in-95 duration-200">
            <button
              onClick={() => setShowVouchModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg bg-slate-800"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="space-y-1 text-center">
              <span className="text-[11px] font-bold text-cyan-400 font-mono uppercase">
                Experience Proof Invite Card
              </span>
              <h3 className="text-lg font-bold text-white">专属校友经历佐证邀请卡片</h3>
              <p className="text-xs text-slate-400">发给曾共同做过项目或共事的学长学姐，确认客观事实，进入置顶优先队列。</p>
            </div>

            {/* Mobile Card Styled Preview */}
            <div className="bg-[#0b1428] p-5 rounded-2xl border border-slate-700/80 space-y-4 shadow-inner">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <BrandMark className="w-8 h-8 rounded-lg shrink-0" />
                  <div>
                    <div className="text-xs font-bold text-white">{SITE_CONFIG.brandFull} · 校友经历佐证邀请</div>
                    <div className="text-[10px] text-slate-400">
                      唯爱智能公益基金会 (VI AI for Good Foundation) × 北美浙江大学校友会北卡分会 联合认证生态
                    </div>
                  </div>
                </div>
                <span className="text-[10px] bg-cyan-500/20 text-cyan-300 px-1.5 py-0.5 rounded font-mono">
                  优先加权佐证
                </span>
              </div>

              <div className="space-y-1.5 text-xs">
                <div className="font-bold text-white">候选人：张校友 (CMU '24 硕 / 清华 '18 本)</div>
                <div className="text-slate-300 text-[11px]">
                  意向目标：<strong>Google / Meta / OpenAI (L4 Backend)</strong>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-1 text-[10px]">
                  <span className="px-2 py-0.5 rounded bg-slate-800 text-indigo-300">分布式存储架构</span>
                  <span className="px-2 py-0.5 rounded bg-slate-800 text-cyan-300">C++ 开源 1.2k Star</span>
                  <span className="px-2 py-0.5 rounded bg-slate-800 text-emerald-300">STEM OPT 剩余2.5年</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 text-xs text-slate-300 italic">
                “学长学姐好！我正在申请 校友荐（Alumni Vouch）协作通道，诚邀曾共同做过项目或共事的前辈为我出具一份客观经历佐证（仅需确认事实，无连带风险），非常感谢您的提携！”
              </div>

              <div className="text-[11px] text-slate-400 space-y-1 bg-slate-900/60 p-2.5 rounded-xl">
                <div className="text-slate-300 font-semibold">学长学姐微信打开可勾选三档轻量举荐（15秒即成，无连带担保）：</div>
                <div>① 确认曾与 TA 共同共事/做过项目 (核实经历)</div>
                <div>② 认可 TA 的技术深度与工程代码 (专业背书)</div>
                <div>③ 愿意考虑直推至自己组内/部门 (直推直达)</div>
              </div>

              <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs font-mono text-cyan-300">
                <span className="truncate mr-2">{SITE_CONFIG.canonicalOrigin}/vouch/zhang-cmu24</span>
                <span className="text-[10px] text-slate-500 shrink-0">示例链接</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3">
              <button
                onClick={handleCopyVouchLink}
                className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-lg shadow-cyan-500/25 transition-all active:scale-95"
              >
                {vouchCopied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span>已复制微信卡片链接</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>一键复制微信卡片分享链接</span>
                  </>
                )}
              </button>

              <button
                onClick={() => setShowVouchModal(false)}
                className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold"
              >
                关闭
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
