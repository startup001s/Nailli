import React, { useState } from 'react';
import {
  Target,
  AlertTriangle,
  Clock,
  MailWarning,
  TrendingUp,
  CheckCircle2,
  ArrowRight,
  Database,
  Mail,
  Video,
  Activity,
  Headphones,
  FileSignature,
  Sparkles,
  BarChart3,
  FileText,
  Compass,
  Users,
  Briefcase,
  Award,
  Layers,
  Menu,
  X,
  RotateCcw,
  ShieldAlert
} from 'lucide-react';

export default function App() {
  const [heroEmail, setHeroEmail] = useState('');
  const [bottomEmail, setBottomEmail] = useState('');
  const [submittedHero, setSubmittedHero] = useState(false);
  const [submittedBottom, setSubmittedBottom] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Hero Interactive $12.8M Pipeline Attention Category ('atRisk' | 'stalled' | 'followUps' | 'expansion')
  const [attentionCategory, setAttentionCategory] = useState('atRisk');

  // 6-Signal X-Ray Explorer State
  const [activeSignalIdx, setActiveSignalIdx] = useState(0);

  // Interactive Account Triage & Manager Playbook Simulator State
  const [selectedDealKey, setSelectedDealKey] = useState('meridian');
  const [playbookState, setPlaybookState] = useState('idle'); // 'idle' | 'analyzing' | 'ready'

  // Interactive Forecast Reality Switch ('crm' | 'nailli')
  const [forecastMode, setForecastMode] = useState('nailli');

  // Interactive Quarterly Pipeline Protection & Expansion Calculator
  const [quarterlyPipeline, setQuarterlyPipeline] = useState(12800000);

  const handleHeroSubmit = (e) => {
    e.preventDefault();
    if (heroEmail.trim()) setSubmittedHero(true);
  };

  const handleBottomSubmit = (e) => {
    e.preventDefault();
    if (bottomEmail.trim()) setSubmittedBottom(true);
  };

  const generateManagerPlaybook = () => {
    setPlaybookState('analyzing');
    setTimeout(() => {
      setPlaybookState('ready');
    }, 1400);
  };

  const pipelineAttentionData = {
    atRisk: {
      badge: 'URGENT REVENUE RISK',
      badgeColor: 'bg-[#DC2626] text-white',
      metricLabel: 'At-Risk Opportunities',
      metricValue: '$2.4M',
      subtext: '9 open deals marked "On Track" in your CRM that show hidden warning signs',
      spotlightTitle: 'Meridian Global Logistics — $420,000 Renewal & Upgrade',
      warningDetail:
        'Rep marked deal at 80% probability, but buyer email replies slowed by 72%, two key decision-makers skipped Tuesday’s meeting, and 3 urgent support tickets remain open.',
      managerMove:
        'Step in with an executive check-in call today and resolve their open support tickets before Friday’s review.'
    },
    stalled: {
      badge: 'MOMENTUM STALLED',
      badgeColor: 'bg-[#D97706] text-white',
      metricLabel: 'Stalled Deals',
      metricValue: '$1.1M',
      subtext: '6 late-stage proposals with zero buyer engagement for 14+ days',
      spotlightTitle: 'Vanguard Health Network — $310,000 Enterprise Rollout',
      warningDetail:
        'Contract was sent 18 days ago, yet Legal hasn’t opened the redlines and the champion hasn’t responded to two generic check-ins.',
      managerMove:
        'Send a fresh mutual close plan with a tailored executive summary for their CFO to restart momentum.'
    },
    followUps: {
      badge: 'IMMEDIATE ACTION REQUIRED',
      badgeColor: 'bg-[#1D4ED8] text-white',
      metricLabel: 'Missing Follow-Ups',
      metricValue: '17',
      subtext: 'Buyer questions, pricing requests, and next steps waiting more than 48 hours',
      spotlightTitle: '17 Unanswered Buyer Commitments Across 4 Sales Reps',
      warningDetail:
        'Prospects explicitly asked for security documentation, multi-year pricing tiers, and pilot dates—and no follow-up email or calendar invite has been sent yet.',
      managerMove:
        'Dispatch Nailli’s 1-click follow-up queue to each rep so all 17 buyer requests are answered before 3:00 PM today.'
    },
    expansion: {
      badge: 'READY-TO-CLOSE UPSELL',
      badgeColor: 'bg-[#059669] text-white',
      metricLabel: 'Expansion Opportunities',
      metricValue: '$680K',
      subtext: '11 current customers hitting seat limits or adopting new product modules',
      spotlightTitle: 'Crestview Financial — $195,000 Seat & Team Expansion',
      warningDetail:
        'Product usage surged 165% this month, 42 new team members requested access, and their contract allows mid-term seat upgrades—yet no expansion deal exists in your CRM.',
      managerMove:
        'Assign account executive to present an annual volume upgrade package this week while team adoption is peaking.'
    }
  };

  const activeAttention = pipelineAttentionData[attentionCategory];

  const sixExaminedSignals = [
    {
      num: '01',
      title: 'CRM Activity',
      icon: Database,
      blindCrm: 'Shows optimistic stage names and close dates typed manually by busy reps.',
      nailliInsight:
        'Compares what reps claim in the CRM against actual buyer engagement—catching inflated close dates and neglected accounts automatically.'
    },
    {
      num: '02',
      title: 'Emails',
      icon: Mail,
      blindCrm: 'Leaves critical buyer objections, pricing pushback, and unanswered questions buried in rep inboxes.',
      nailliInsight:
        'Reads response speed, buyer tone, and unanswered threads to spot cooling interest or missing follow-ups within hours.'
    },
    {
      num: '03',
      title: 'Meetings',
      icon: Video,
      blindCrm: 'Counts that a call happened, without telling managers who actually showed up.',
      nailliInsight:
        'Flags when economic buyers drop off calendar invites, meetings get rescheduled twice, or no next meeting is booked.'
    },
    {
      num: '04',
      title: 'Product Usage',
      icon: Activity,
      blindCrm: 'Completely blind to whether customers are actively using your product or abandoning it.',
      nailliInsight:
        'Spots surging team adoption to uncover $680K+ in ready expansion deals—and warns when declining usage threatens a renewal.'
    },
    {
      num: '05',
      title: 'Customer Support',
      icon: Headphones,
      blindCrm: 'Sales reps walk into renewal or upsell calls unaware of angry support tickets.',
      nailliInsight:
        'Alerts sales leaders immediately whenever an active prospect or renewing customer hits an unresolved support escalation.'
    },
    {
      num: '06',
      title: 'Contracts',
      icon: FileSignature,
      blindCrm: 'Renewal dates, pricing caps, and expansion clauses sit locked inside static PDF files.',
      nailliInsight:
        'Tracks renewal windows, seat thresholds, and notice deadlines so your team negotiates from strength every time.'
    }
  ];

  const triageAccounts = {
    meridian: {
      name: 'Meridian Global Logistics',
      dealValue: '$420,000',
      crmStage: 'CRM Says: Verbal Commit (80%)',
      nailliVerdict: 'High Risk — Needs Manager Intervention',
      verdictColor: 'bg-[#DC2626] text-white',
      summary:
        'Meridian’s VP of Operations championed the deal last month, but their CFO has not attended a single meeting, support logged 3 unresolved integration tickets this week, and email replies slowed from 2 hours to 5 days.',
      riskScore: '78 / 100 Risk Score (Up +34 pts this week)',
      recommendation:
        '1. Pause standard discount push. 2. Have VP of Sales join Thursday’s call with Meridian’s CFO. 3. Fast-track their 3 open support tickets today.'
    },
    crestview: {
      name: 'Crestview Financial Group',
      dealValue: '$195,000 Expansion',
      crmStage: 'CRM Says: No Open Opportunity',
      nailliVerdict: 'Hot Expansion Signal Detected',
      verdictColor: 'bg-[#059669] text-white',
      summary:
        'Crestview is already at 98% of their contracted user seats, daily product usage jumped 165% over the past 30 days, and two new regional directors asked support how to add their teams.',
      riskScore: '94 / 100 Expansion Readiness',
      recommendation:
        '1. Open a $195K expansion opportunity immediately. 2. Reach out to their VP of Finance with a locked-in multi-department rate before quarter-end.'
    },
    vanguard: {
      name: 'Vanguard Health Network',
      dealValue: '$310,000',
      crmStage: 'CRM Says: Contract Review (75%)',
      nailliVerdict: 'Stalled 18 Days — Missing Follow-Up',
      verdictColor: 'bg-[#D97706] text-white',
      summary:
        'Vanguard’s legal team requested a standard data-privacy addendum 11 days ago via email. The rep missed the thread, leaving a $310K contract stalled in silence.',
      riskScore: '66 / 100 Stall Risk',
      recommendation:
        '1. Send the approved privacy addendum today. 2. Confirm a 15-minute final sign-off call with Legal and Procurement for Tuesday morning.'
    }
  };

  const activeTriage = triageAccounts[selectedDealKey];

  // Calculator Metrics
  const rescuedRevenue = Math.round(quarterlyPipeline * 0.14);
  const uncoveredExpansion = Math.round(quarterlyPipeline * 0.065);
  const managerHoursSaved = Math.round((quarterlyPipeline / 1000000) * 38);

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#0F172A] warroom-canvas relative">

      {/* SECTION 1: CRM OVERLAY STATUS STRIP & EXECUTIVE NAVIGATION */}
      <div className="bg-[#0F172A] text-white text-[11px] font-bold tracking-wider uppercase py-2.5 px-4 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <span className="text-emerald-400 flex items-center">
            <span className="w-2 h-2 rounded-full bg-emerald-400 mr-2 animate-ping"></span>
            Sits On Top of Your Existing CRM — Zero Rep Data Entry
          </span>
          <div className="hidden md:flex items-center space-x-8 text-white/75">
            <span>Examines: <strong className="text-white">CRM • Emails • Meetings • Usage • Support • Contracts</strong></span>
            <span>Live Radar: <strong className="text-amber-300">Active</strong></span>
          </div>
          <span className="text-white/60">Nailli.com • 2026</span>
        </div>
      </div>

      <header className="sticky top-0 z-50 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#0F172A]/12">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-[#1D4ED8] text-white flex items-center justify-center rounded-xl shadow-sm">
              <Compass className="h-5 w-5" />
            </div>
            <div>
              <span className="text-xl font-black tracking-tight text-[#0F172A] block leading-none">
                Nailli<span className="text-[#1D4ED8]">.</span>
              </span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#0F172A]/50">
                Sales Operations Intelligence
              </span>
            </div>
          </div>

          <nav className="hidden lg:flex items-center space-x-8 text-xs font-bold uppercase tracking-widest text-[#0F172A]/70">
            <a href="#pipeline-radar" className="hover:text-[#1D4ED8] transition-colors">
              $12.8M Radar
            </a>
            <a href="#six-signals" className="hover:text-[#1D4ED8] transition-colors">
              6 Examined Signals
            </a>
            <a href="#triage-lab" className="hover:text-[#1D4ED8] transition-colors">
              Deal Triage Lab
            </a>
            <a href="#forecast-truth" className="hover:text-[#1D4ED8] transition-colors">
              Forecast Reality
            </a>
          </nav>

          <div className="hidden sm:flex items-center">
            <a
              href="#early-access"
              className="px-6 py-3 bg-[#0F172A] hover:bg-[#1D4ED8] text-white text-xs font-bold uppercase tracking-widest rounded-xl transition-colors"
            >
              Join Private Testing
            </a>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
            className="lg:hidden p-2 rounded-xl border border-[#0F172A]/15 text-[#0F172A]"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-[#0F172A]/15 px-6 py-6 space-y-4">
            <a href="#pipeline-radar" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-bold text-[#0F172A]">
              $12.8M Pipeline Attention Radar
            </a>
            <a href="#six-signals" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-bold text-[#0F172A]">
              6 Signals Nailli Examines
            </a>
            <a href="#triage-lab" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-bold text-[#0F172A]">
              Account Triage &amp; Playbook Lab
            </a>
            <a href="#forecast-truth" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-bold text-[#0F172A]">
              Forecast Reality Check
            </a>
            <a
              href="#early-access"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-center py-3 bg-[#1D4ED8] text-white text-xs font-bold uppercase tracking-widest rounded-xl"
            >
              Request Early Access
            </a>
          </div>
        )}
      </header>

      {/* SECTION 2: ASYMMETRIC WAR-ROOM HERO + SPLIT-PANE $12.8M PIPELINE ATTENTION RADAR */}
      <section id="pipeline-radar" className="pt-14 pb-24 px-6 border-b border-[#0F172A]/12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left 5 Columns: Non-CRM Positioning & Early Access Form */}
          <div className="lg:col-span-5 lg:pt-4">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-[#1D4ED8] text-xs font-bold uppercase tracking-widest mb-7">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Not Another CRM — Your Revenue Command Layer</span>
            </div>

            <h1 className="text-4xl sm:text-5xl xl:text-6xl font-black tracking-tight text-[#0F172A] leading-[1.06] mb-6">
              Your CRM holds the pipeline. <span className="text-[#1D4ED8]">Nailli tells you what actually needs attention.</span>
            </h1>

            <p className="text-lg text-[#0F172A]/75 leading-relaxed mb-9">
              Sales leaders shouldn’t have to interrogate reps or dig through stale CRM fields to find out which deals are slipping. Nailli sits quietly on top of your existing CRM—examining emails, meetings, product usage, support tickets, and contracts to surface at-risk revenue, missing follow-ups, and ready expansion deals every morning.
            </p>

            {/* Hero Private Testing Form */}
            <div className="w-full">
              {!submittedHero ? (
                <form
                  onSubmit={handleHeroSubmit}
                  className="flex flex-col space-y-3 p-3 bg-white rounded-2xl border-2 border-[#0F172A] shadow-[6px_6px_0px_#0F172A]"
                >
                  <input
                    type="email"
                    required
                    value={heroEmail}
                    onChange={(e) => setHeroEmail(e.target.value)}
                    placeholder="Enter your work email (VP Sales, CRO, RevOps)..."
                    className="w-full px-4 py-3 text-[#0F172A] placeholder-[#0F172A]/40 focus:outline-none text-base font-medium"
                  />
                  <button
                    type="submit"
                    className="w-full py-3.5 bg-[#1D4ED8] hover:bg-[#0F172A] text-white font-bold uppercase tracking-widest text-xs rounded-xl transition-colors flex items-center justify-center cursor-pointer"
                  >
                    Request Early Access <ArrowRight className="ml-2 h-4 w-4" />
                  </button>
                </form>
              ) : (
                <div className="p-6 bg-white rounded-2xl border-2 border-[#059669] shadow-[6px_6px_0px_#059669] flex items-start space-x-4">
                  <CheckCircle2 className="h-7 w-7 text-[#059669] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-black text-[#0F172A] text-sm uppercase tracking-wider">
                      Early Access Request Confirmed
                    </h4>
                    <p className="text-sm text-[#0F172A]/80 mt-1">
                      Your Sales Operations radar preview is queued. Our onboarding specialists will follow up with your team shortly.
                    </p>
                  </div>
                </div>
              )}
              <p className="text-xs text-[#0F172A]/55 mt-3.5 font-medium">
                Works alongside your current CRM in minutes. Zero extra typing required from your sales reps.
              </p>
            </div>
          </div>

          {/* Right 7 Columns: Interactive $12.8M Pipeline Attention Radar */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl border-2 border-[#0F172A] shadow-[10px_10px_0px_#0F172A] overflow-hidden">
              {/* Header Bar */}
              <div className="bg-[#0F172A] text-white px-6 py-4 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-blue-300 block">
                    Sales Management Morning Briefing
                  </span>
                  <span className="text-lg font-black">Active Pipeline: $12.8M</span>
                </div>
                <span className="px-3 py-1 rounded-full bg-white/10 text-xs font-bold text-amber-300">
                  Click any alert to inspect
                </span>
              </div>

              {/* 4 Interactive Attention Tiles */}
              <div className="p-6 bg-[#FAF8F5] border-b border-[#0F172A]/12 grid grid-cols-2 sm:grid-cols-4 gap-3">
                <button
                  onClick={() => setAttentionCategory('atRisk')}
                  className={`p-4 rounded-2xl text-left border-2 transition-all cursor-pointer ${
                    attentionCategory === 'atRisk'
                      ? 'bg-[#0F172A] text-white border-[#0F172A] shadow-md'
                      : 'bg-white text-[#0F172A] border-[#0F172A]/12 hover:border-[#DC2626]'
                  }`}
                >
                  <span className="text-[10px] font-black uppercase tracking-wider text-[#DC2626] block mb-1">
                    At-Risk Deals
                  </span>
                  <span className="text-2xl font-black block">$2.4M</span>
                </button>

                <button
                  onClick={() => setAttentionCategory('stalled')}
                  className={`p-4 rounded-2xl text-left border-2 transition-all cursor-pointer ${
                    attentionCategory === 'stalled'
                      ? 'bg-[#0F172A] text-white border-[#0F172A] shadow-md'
                      : 'bg-white text-[#0F172A] border-[#0F172A]/12 hover:border-[#D97706]'
                  }`}
                >
                  <span className="text-[10px] font-black uppercase tracking-wider text-[#D97706] block mb-1">
                    Stalled Deals
                  </span>
                  <span className="text-2xl font-black block">$1.1M</span>
                </button>

                <button
                  onClick={() => setAttentionCategory('followUps')}
                  className={`p-4 rounded-2xl text-left border-2 transition-all cursor-pointer ${
                    attentionCategory === 'followUps'
                      ? 'bg-[#0F172A] text-white border-[#0F172A] shadow-md'
                      : 'bg-white text-[#0F172A] border-[#0F172A]/12 hover:border-[#1D4ED8]'
                  }`}
                >
                  <span className="text-[10px] font-black uppercase tracking-wider text-[#1D4ED8] block mb-1">
                    Missing Follow-Ups
                  </span>
                  <span className="text-2xl font-black block">17</span>
                </button>

                <button
                  onClick={() => setAttentionCategory('expansion')}
                  className={`p-4 rounded-2xl text-left border-2 transition-all cursor-pointer ${
                    attentionCategory === 'expansion'
                      ? 'bg-[#0F172A] text-white border-[#0F172A] shadow-md'
                      : 'bg-white text-[#0F172A] border-[#0F172A]/12 hover:border-[#059669]'
                  }`}
                >
                  <span className="text-[10px] font-black uppercase tracking-wider text-[#059669] block mb-1">
                    Expansion Ready
                  </span>
                  <span className="text-2xl font-black block">$680K</span>
                </button>
              </div>

              {/* Dynamic Attention Spotlight Detail */}
              <div className="p-6 sm:p-8 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#0F172A]/55 block">
                      {activeAttention.metricLabel}: <strong className="text-[#0F172A]">{activeAttention.metricValue}</strong>
                    </span>
                    <p className="text-xs text-[#0F172A]/65">{activeAttention.subtext}</p>
                  </div>
                  <span className={`px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider ${activeAttention.badgeColor}`}>
                    {activeAttention.badge}
                  </span>
                </div>

                <div className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#0F172A]/12">
                  <span className="text-[11px] font-black uppercase tracking-widest text-[#1D4ED8] block mb-1">
                    #1 Account Needing Attention Today
                  </span>
                  <h3 className="text-xl font-black text-[#0F172A] mb-2">
                    {activeAttention.spotlightTitle}
                  </h3>
                  <p className="text-sm text-[#0F172A]/80 leading-relaxed">
                    {activeAttention.warningDetail}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[#0F172A] text-white flex items-start space-x-3">
                  <Target className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400 block">
                      Recommended Leadership Move
                    </span>
                    <p className="text-xs sm:text-sm text-white/90 font-medium mt-0.5">
                      {activeAttention.managerMove}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 3: INTERACTIVE 6-SIGNAL X-RAY RIBBON ("WHAT NAILLI EXAMINES BEHIND YOUR CRM") */}
      <section id="six-signals" className="py-24 px-6 bg-[#0F172A] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-14">
            <span className="text-blue-300 text-xs font-bold uppercase tracking-widest block mb-3">
              Beyond Self-Reported CRM Notes
            </span>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight mb-4">
              Six real-world signals examined automatically behind every deal.
            </h2>
            <p className="text-lg text-white/75">
              A standard CRM only knows what reps remember to type in. Select any signal below to see what Nailli uncovers across your entire customer relationship.
            </p>
          </div>

          {/* 6 Interactive Signal Pills */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
            {sixExaminedSignals.map((sig, idx) => {
              const IconComp = sig.icon;
              return (
                <button
                  key={idx}
                  onClick={() => setActiveSignalIdx(idx)}
                  className={`p-4 rounded-2xl text-left border transition-all cursor-pointer ${
                    activeSignalIdx === idx
                      ? 'bg-[#1D4ED8] text-white border-blue-400 shadow-lg'
                      : 'bg-white/5 text-white border-white/15 hover:border-blue-400/60'
                  }`}
                >
                  <IconComp className="h-5 w-5 text-emerald-300 mb-2.5" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-white/55 block">
                    Signal {sig.num}
                  </span>
                  <span className="font-bold text-sm block">{sig.title}</span>
                </button>
              );
            })}
          </div>

          {/* Signal Comparison Display */}
          <div className="bg-white text-[#0F172A] rounded-3xl p-8 sm:p-10 shadow-2xl grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-6 rounded-2xl bg-rose-50/80 border border-rose-200">
              <span className="text-xs font-black uppercase tracking-widest text-[#DC2626] block mb-2">
                What a Standard CRM Misses
              </span>
              <h3 className="text-xl font-black text-[#0F172A] mb-2">
                {sixExaminedSignals[activeSignalIdx].title} Blindspot
              </h3>
              <p className="text-sm sm:text-base text-[#0F172A]/80 leading-relaxed">
                {sixExaminedSignals[activeSignalIdx].blindCrm}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-emerald-50/80 border border-emerald-200">
              <span className="text-xs font-black uppercase tracking-widest text-[#059669] block mb-2">
                What Nailli Sees Automatically
              </span>
              <h3 className="text-xl font-black text-[#0F172A] mb-2">
                Live {sixExaminedSignals[activeSignalIdx].title} Intelligence
              </h3>
              <p className="text-sm sm:text-base text-[#0F172A]/85 font-medium leading-relaxed">
                {sixExaminedSignals[activeSignalIdx].nailliInsight}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: INTERACTIVE DEAL TRIAGE & MANAGER PLAYBOOK GENERATOR */}
      <section id="triage-lab" className="py-24 px-6 border-b border-[#0F172A]/12">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-[#1D4ED8] text-xs font-bold uppercase tracking-widest block mb-3">
              Interactive Account Triage Simulator
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-[#0F172A] tracking-tight mb-4">
              Instant customer summaries, deal risk scores, and next moves.
            </h2>
            <p className="text-lg text-[#0F172A]/70 max-w-2xl mx-auto">
              Choose an account below to see how Nailli cuts through optimistic CRM notes and hands sales managers an exact action plan.
            </p>
          </div>

          {/* 3 Account Selector Tabs */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            {Object.entries(triageAccounts).map(([key, acct]) => (
              <button
                key={key}
                onClick={() => {
                  setSelectedDealKey(key);
                  setPlaybookState('idle');
                }}
                className={`p-5 rounded-2xl text-left border-2 transition-all cursor-pointer ${
                  selectedDealKey === key
                    ? 'bg-[#0F172A] text-white border-[#0F172A] shadow-lg'
                    : 'bg-white text-[#0F172A] border-[#0F172A]/12 hover:border-[#1D4ED8]'
                }`}
              >
                <span className="text-xs font-black text-blue-400 block mb-1">{acct.dealValue}</span>
                <span className="font-black text-base block">{acct.name}</span>
              </button>
            ))}
          </div>

          {/* Active Triage Card */}
          <div className="bg-white rounded-3xl border-2 border-[#0F172A] shadow-xl overflow-hidden">
            <div className="bg-[#0F172A] text-white px-6 sm:px-8 py-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-white/60 block">
                  {activeTriage.crmStage}
                </span>
                <h3 className="text-xl sm:text-2xl font-black">
                  {activeTriage.name} ({activeTriage.dealValue})
                </h3>
              </div>
              <span className={`px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider ${activeTriage.verdictColor}`}>
                {activeTriage.nailliVerdict}
              </span>
            </div>

            <div className="p-6 sm:p-10">
              <div className="p-6 rounded-2xl bg-[#FAF8F5] border border-[#0F172A]/12 mb-8">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-black uppercase tracking-widest text-[#1D4ED8]">
                    Plain-English Customer Summary
                  </span>
                  <span className="text-xs font-black text-[#0F172A]">{activeTriage.riskScore}</span>
                </div>
                <p className="text-base text-[#0F172A]/85 leading-relaxed font-medium">
                  {activeTriage.summary}
                </p>
              </div>

              {playbookState === 'idle' && (
                <div className="text-center">
                  <button
                    onClick={generateManagerPlaybook}
                    className="px-8 py-4 bg-[#1D4ED8] hover:bg-[#0F172A] text-white text-xs font-black uppercase tracking-widest rounded-xl transition-colors inline-flex items-center cursor-pointer shadow-lg"
                  >
                    Generate Recommended Manager Action Plan <ArrowRight className="ml-2 h-4 w-4" />
                  </button>
                </div>
              )}

              {playbookState === 'analyzing' && (
                <div className="py-6 text-center">
                  <div className="max-w-md mx-auto h-2 bg-[#0F172A]/10 rounded-full overflow-hidden mb-4">
                    <div className="w-1/2 h-full bg-[#1D4ED8] animate-radar-sweep"></div>
                  </div>
                  <p className="text-sm font-black uppercase tracking-wider text-[#0F172A]">
                    Reviewing Emails, Meetings, Usage &amp; Contracts for Next Best Move...
                  </p>
                </div>
              )}

              {playbookState === 'ready' && (
                <div className="p-6 rounded-2xl bg-blue-50/80 border-2 border-[#1D4ED8]">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-black uppercase tracking-widest text-[#1D4ED8]">
                      AI Recommendation for Sales Management
                    </span>
                    <button
                      onClick={() => setPlaybookState('idle')}
                      className="text-xs font-black uppercase tracking-widest text-[#0F172A] hover:text-[#1D4ED8] inline-flex items-center cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5 mr-1.5" /> Reset
                    </button>
                  </div>
                  <p className="text-base font-black text-[#0F172A] leading-relaxed">
                    {activeTriage.recommendation}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: INTERACTIVE FORECAST REALITY VS. REP OPTIMISM SWITCH */}
      <section id="forecast-truth" className="py-24 px-6 bg-white border-b border-[#0F172A]/12">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-[#1D4ED8] text-xs font-bold uppercase tracking-widest block mb-3">
                Boardroom Forecast Confidence
              </span>
              <h2 className="text-3xl sm:text-5xl font-black text-[#0F172A] tracking-tight">
                Stop calling quarters from gut feelings.
              </h2>
            </div>

            {/* Interactive View Switcher */}
            <div className="inline-flex p-1.5 bg-[#FAF8F5] rounded-2xl border border-[#0F172A]/15 self-start">
              <button
                onClick={() => setForecastMode('crm')}
                className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                  forecastMode === 'crm'
                    ? 'bg-[#0F172A] text-white shadow'
                    : 'text-[#0F172A]/65 hover:text-[#0F172A]'
                }`}
              >
                Standard CRM Guesswork
              </button>
              <button
                onClick={() => setForecastMode('nailli')}
                className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                  forecastMode === 'nailli'
                    ? 'bg-[#1D4ED8] text-white shadow'
                    : 'text-[#0F172A]/65 hover:text-[#0F172A]'
                }`}
              >
                Nailli Reality Forecast
              </button>
            </div>
          </div>

          {forecastMode === 'crm' ? (
            <div className="p-8 sm:p-10 rounded-3xl bg-rose-50/60 border-2 border-rose-300 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-rose-700 block mb-1">
                  Rep-Submitted Commit
                </span>
                <span className="text-4xl font-black text-[#0F172A]">$6.4M</span>
                <p className="text-xs text-[#0F172A]/70 mt-1">
                  Includes $2.4M of deals where buyers have gone silent
                </p>
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-rose-700 block mb-1">
                  Hidden Quarter-End Slippage
                </span>
                <span className="text-4xl font-black text-[#DC2626]">-$1.9M</span>
                <p className="text-xs text-[#0F172A]/70 mt-1">
                  Discovered during the final week of the quarter
                </p>
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-rose-700 block mb-1">
                  Missed Expansion Upside
                </span>
                <span className="text-4xl font-black text-[#D97706]">$0 Tracked</span>
                <p className="text-xs text-[#0F172A]/70 mt-1">
                  $680K in usage-driven upsells sitting unworked
                </p>
              </div>
            </div>
          ) : (
            <div className="p-8 sm:p-10 rounded-3xl bg-emerald-50/60 border-2 border-[#059669] grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#059669] block mb-1">
                  Verified Landing Forecast
                </span>
                <span className="text-4xl font-black text-[#0F172A]">$6.15M</span>
                <p className="text-xs text-[#0F172A]/75 mt-1">
                  97% forecast accuracy backed by real buyer engagement
                </p>
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#059669] block mb-1">
                  At-Risk Deals Rescued Early
                </span>
                <span className="text-4xl font-black text-[#059669]">+$1.4M</span>
                <p className="text-xs text-[#0F172A]/75 mt-1">
                  Saved by intervening 3 weeks before quarter-end
                </p>
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#059669] block mb-1">
                  Expansion Pipeline Added
                </span>
                <span className="text-4xl font-black text-[#1D4ED8]">+$680K</span>
                <p className="text-xs text-[#0F172A]/75 mt-1">
                  Triggered from live customer product usage spikes
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 6: INTERACTIVE QUARTERLY PIPELINE PROTECTION & EXPANSION CALCULATOR */}
      <section className="py-24 px-6 border-b border-[#0F172A]/12">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-[#1D4ED8] text-xs font-bold uppercase tracking-widest block mb-3">
              Interactive Revenue Impact Estimator
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-[#0F172A] tracking-tight mb-4">
              See how much revenue Nailli protects and uncovers in your pipeline.
            </h2>
            <p className="text-lg text-[#0F172A]/70 max-w-2xl mx-auto">
              Move the slider to match your active sales pipeline and estimate the deals saved, expansion revenue found, and manager hours reclaimed.
            </p>
          </div>

          <div className="bg-white rounded-3xl border border-[#0F172A]/15 p-8 sm:p-10 shadow-xl">
            <div className="mb-10">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                <span className="text-xs font-bold uppercase tracking-widest text-[#0F172A]/60">
                  Your Active Sales Pipeline
                </span>
                <span className="text-4xl font-black text-[#1D4ED8]">
                  ${(quarterlyPipeline / 1000000).toFixed(1)}M
                </span>
              </div>

              <input
                type="range"
                min="3000000"
                max="50000000"
                step="500000"
                value={quarterlyPipeline}
                onChange={(e) => setQuarterlyPipeline(Number(e.target.value))}
                className="w-full h-3 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#1D4ED8]"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl bg-[#FAF8F5] border border-[#0F172A]/10">
                <span className="text-xs font-bold uppercase tracking-wider text-[#0F172A]/55 block mb-2">
                  At-Risk Pipeline Rescued
                </span>
                <span className="text-3xl sm:text-4xl font-black text-[#059669]">
                  ${rescuedRevenue.toLocaleString()}
                </span>
                <span className="text-xs text-[#0F172A]/65 font-semibold block mt-1">
                  Early intervention on slipping deals
                </span>
              </div>

              <div className="p-6 rounded-2xl bg-[#FAF8F5] border border-[#0F172A]/10">
                <span className="text-xs font-bold uppercase tracking-wider text-[#0F172A]/55 block mb-2">
                  Hidden Expansion Uncovered
                </span>
                <span className="text-3xl sm:text-4xl font-black text-[#1D4ED8]">
                  ${uncoveredExpansion.toLocaleString()}
                </span>
                <span className="text-xs text-[#0F172A]/65 font-semibold block mt-1">
                  Triggered from live customer usage &amp; contracts
                </span>
              </div>

              <div className="p-6 rounded-2xl bg-[#FAF8F5] border border-[#0F172A]/10">
                <span className="text-xs font-bold uppercase tracking-wider text-[#0F172A]/55 block mb-2">
                  Pipeline Review Hours Saved
                </span>
                <span className="text-3xl sm:text-4xl font-black text-[#0F172A]">
                  {managerHoursSaved.toLocaleString()} hrs
                </span>
                <span className="text-xs text-[#059669] font-bold block mt-1">
                  Skip status-check interrogations
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: OVER-EXAGGERATED 7-PILLAR SALES OPERATIONS COMMAND GRID */}
      <section className="py-24 px-6 bg-white border-b border-[#0F172A]/12">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-16">
            <span className="text-[#1D4ED8] text-xs font-bold uppercase tracking-widest block mb-3">
              Total Revenue Command
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-[#0F172A] tracking-tight mb-4">
              Seven capabilities that give sales leadership total pipeline vision.
            </h2>
            <p className="text-lg text-[#0F172A]/70">
              Nailli transforms raw activity across your CRM, inbox, calendar, product, support desk, and contracts into clear daily guidance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            <div className="command-card p-8 rounded-3xl">
              <ShieldAlert className="h-8 w-8 text-[#DC2626] mb-5" />
              <h3 className="text-xl font-black text-[#0F172A] mb-2">Live Deal Risk Scoring</h3>
              <p className="text-sm text-[#0F172A]/75 leading-relaxed">
                Spots silent buyers, missing decision-makers, and open support issues before a deal slips—even when the rep’s CRM note says everything is fine.
              </p>
            </div>

            <div className="command-card p-8 rounded-3xl">
              <BarChart3 className="h-8 w-8 text-[#1D4ED8] mb-5" />
              <h3 className="text-xl font-black text-[#0F172A] mb-2">Reality-Backed Forecasting</h3>
              <p className="text-sm text-[#0F172A]/75 leading-relaxed">
                Delivers dependable weekly and quarterly revenue forecasts grounded in real buyer momentum rather than rep guesswork.
              </p>
            </div>

            <div className="command-card p-8 rounded-3xl">
              <MailWarning className="h-8 w-8 text-[#D97706] mb-5" />
              <h3 className="text-xl font-black text-[#0F172A] mb-2">Missing Follow-Up Detection</h3>
              <p className="text-sm text-[#0F172A]/75 leading-relaxed">
                Catches every unanswered prospect email, unscheduled next meeting, and delayed pricing proposal before hot deals go cold.
              </p>
            </div>

            <div className="command-card p-8 rounded-3xl">
              <FileText className="h-8 w-8 text-[#0F172A] mb-5" />
              <h3 className="text-xl font-black text-[#0F172A] mb-2">Instant Customer Summaries</h3>
              <p className="text-sm text-[#0F172A]/75 leading-relaxed">
                Gives executives a crisp, plain-English brief of every email thread, meeting, support ticket, and contract detail before any call.
              </p>
            </div>

            <div className="command-card p-8 rounded-3xl">
              <TrendingUp className="h-8 w-8 text-[#059669] mb-5" />
              <h3 className="text-xl font-black text-[#0F172A] mb-2">Automatic Expansion Detection</h3>
              <p className="text-sm text-[#0F172A]/75 leading-relaxed">
                Monitors product usage surges and seat limits across existing accounts—alerting reps the exact week a customer is ready to expand.
              </p>
            </div>

            <div className="command-card p-8 rounded-3xl">
              <Layers className="h-8 w-8 text-[#1D4ED8] mb-5" />
              <h3 className="text-xl font-black text-[#0F172A] mb-2">Sales Activity Analysis</h3>
              <p className="text-sm text-[#0F172A]/75 leading-relaxed">
                Shows which rep behaviors actually move deals forward—so managers can coach with concrete deal examples instead of vague activity quotas.
              </p>
            </div>

            <div className="command-card p-8 rounded-3xl md:col-span-2 lg:col-span-3">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                  <Sparkles className="h-8 w-8 text-[#059669] mb-4" />
                  <h3 className="text-2xl font-black text-[#0F172A] mb-2">
                    Plain-English AI Recommendations
                  </h3>
                  <p className="text-base text-[#0F172A]/75 max-w-3xl leading-relaxed">
                    Never leaves managers staring at charts wondering what to do next. Every alert comes with a specific, practical action step—who to call, what issue to unblock, and which expansion package to pitch today.
                  </p>
                </div>
                <a
                  href="#early-access"
                  className="px-7 py-4 bg-[#0F172A] hover:bg-[#1D4ED8] text-white text-xs font-black uppercase tracking-widest rounded-xl whitespace-nowrap transition-colors self-start md:self-center"
                >
                  Request Private Access
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: 3-STEP ZERO-FRICTION CRM OVERLAY SETUP */}
      <section className="py-24 px-6 border-b border-[#0F172A]/12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[#1D4ED8] text-xs font-bold uppercase tracking-widest block mb-3">
              Zero Rep Behavior Change
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-[#0F172A] tracking-tight">
              Keep your CRM. Upgrade what leadership sees.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-3xl bg-white border border-[#0F172A]/12 shadow-sm">
              <span className="inline-block px-3.5 py-1 rounded-full bg-[#0F172A] text-blue-300 text-xs font-black uppercase tracking-widest mb-6">
                Step 01
              </span>
              <h3 className="text-xl font-black text-[#0F172A] mb-3">Connect Your CRM &amp; Signals</h3>
              <p className="text-sm text-[#0F172A]/75 leading-relaxed">
                Link your existing CRM, team email, calendar, support desk, product usage, and contract records in minutes—no migration or data cleanup required.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-white border border-[#0F172A]/12 shadow-sm">
              <span className="inline-block px-3.5 py-1 rounded-full bg-[#0F172A] text-blue-300 text-xs font-black uppercase tracking-widest mb-6">
                Step 02
              </span>
              <h3 className="text-xl font-black text-[#0F172A] mb-3">Nailli Audits Every Deal</h3>
              <p className="text-sm text-[#0F172A]/75 leading-relaxed">
                Our platform continuously reads real buyer momentum across every account—scoring deal risk, catching missed follow-ups, and spotting expansion triggers.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-white border border-[#0F172A]/12 shadow-sm">
              <span className="inline-block px-3.5 py-1 rounded-full bg-[#0F172A] text-blue-300 text-xs font-black uppercase tracking-widest mb-6">
                Step 03
              </span>
              <h3 className="text-xl font-black text-[#0F172A] mb-3">Act on What Matters Today</h3>
              <p className="text-sm text-[#0F172A]/75 leading-relaxed">
                Sales managers wake up to a clear, prioritized action list—rescuing at-risk deals and closing expansion revenue weeks ahead of schedule.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9: BLIND CRM REVIEWS VS. NAILLI TABLE + BUILT FOR REVENUE LEADERS */}
      <section className="py-24 px-6 bg-white border-b border-[#0F172A]/12">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-[#1D4ED8] text-xs font-bold uppercase tracking-widest block mb-3">
              Why Revenue Leaders Switch
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-[#0F172A] tracking-tight">
              Traditional CRM pipeline reviews vs. Nailli.
            </h2>
          </div>

          <div className="overflow-x-auto rounded-3xl border-2 border-[#0F172A] shadow-xl mb-20">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#0F172A] text-white text-xs uppercase tracking-widest">
                  <th className="p-5 font-bold">Sales Leadership Challenge</th>
                  <th className="p-5 font-bold text-rose-300">Standard CRM Only</th>
                  <th className="p-5 font-bold text-emerald-300">With Nailli On Top</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#0F172A]/10 bg-white">
                <tr>
                  <td className="p-5 font-black text-[#0F172A]">Deal Health Visibility</td>
                  <td className="p-5 text-[#0F172A]/65">Relies on optimistic rep stage updates</td>
                  <td className="p-5 font-bold text-[#059669]">Verified from emails, meetings, support &amp; usage</td>
                </tr>
                <tr className="bg-[#FAF8F5]">
                  <td className="p-5 font-black text-[#0F172A]">Missing Follow-Ups</td>
                  <td className="p-5 text-[#0F172A]/65">Unnoticed until the prospect goes dark</td>
                  <td className="p-5 font-bold text-[#059669]">Flagged automatically before momentum dies</td>
                </tr>
                <tr>
                  <td className="p-5 font-black text-[#0F172A]">Account Expansion</td>
                  <td className="p-5 text-[#0F172A]/65">Discovered by accident once a year at renewal</td>
                  <td className="p-5 font-bold text-[#059669]">Instant alerts when product usage spikes</td>
                </tr>
                <tr className="bg-[#FAF8F5]">
                  <td className="p-5 font-black text-[#0F172A]">Quarterly Forecasting</td>
                  <td className="p-5 text-[#0F172A]/65">Last-week surprises and slipped deals</td>
                  <td className="p-5 font-bold text-[#059669]">Predictable numbers backed by real buyer signals</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* 4 Buyer Personas */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="command-card p-8 rounded-3xl bg-[#FAF8F5]">
              <Target className="h-8 w-8 text-[#1D4ED8] mb-5" />
              <h3 className="text-lg font-black text-[#0F172A] mb-2">Chief Revenue Officers</h3>
              <p className="text-sm text-[#0F172A]/70 leading-relaxed">
                Walk into board meetings with accurate forecasts, early risk warnings, and clear expansion upside.
              </p>
            </div>

            <div className="command-card p-8 rounded-3xl bg-[#FAF8F5]">
              <Users className="h-8 w-8 text-[#059669] mb-5" />
              <h3 className="text-lg font-black text-[#0F172A] mb-2">VPs of Sales</h3>
              <p className="text-sm text-[#0F172A]/70 leading-relaxed">
                Know every morning which deals need executive support instead of wasting hours on status calls.
              </p>
            </div>

            <div className="command-card p-8 rounded-3xl bg-[#FAF8F5]">
              <Award className="h-8 w-8 text-[#D97706] mb-5" />
              <h3 className="text-lg font-black text-[#0F172A] mb-2">Frontline Sales Managers</h3>
              <p className="text-sm text-[#0F172A]/70 leading-relaxed">
                Catch missing follow-ups immediately and coach reps on live deals with plain-English customer summaries.
              </p>
            </div>

            <div className="command-card p-8 rounded-3xl bg-[#FAF8F5]">
              <Briefcase className="h-8 w-8 text-[#0F172A] mb-5" />
              <h3 className="text-lg font-black text-[#0F172A] mb-2">Revenue Operations</h3>
              <p className="text-sm text-[#0F172A]/70 leading-relaxed">
                Unify CRM, product usage, support, and contract data without forcing reps to fill out extra fields.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10: BOTTOM PRIVATE TESTING INVITATION & FOOTER */}
      <section id="early-access" className="py-28 px-6 bg-[#0F172A] text-white relative">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white/10 border border-blue-400/30 text-blue-300 text-xs font-bold uppercase tracking-widest mb-8">
            <Clock className="h-4 w-4" />
            <span>Private Early Access Cohort</span>
          </div>

          <h2 className="text-4xl sm:text-6xl font-black tracking-tight mb-6">
            Know what actually needs attention across your entire pipeline.
          </h2>

          <p className="text-lg text-white/75 mb-12 max-w-xl mx-auto">
            Join VPs of Sales, CROs, and Revenue Operations leaders in our private testing group. Put Nailli on top of your CRM and protect every dollar of your quarter.
          </p>

          <div className="max-w-lg mx-auto">
            {!submittedBottom ? (
              <form onSubmit={handleBottomSubmit} className="flex flex-col space-y-4">
                <input
                  type="email"
                  required
                  value={bottomEmail}
                  onChange={(e) => setBottomEmail(e.target.value)}
                  placeholder="Enter your work email address..."
                  className="w-full px-6 py-4 rounded-2xl bg-white text-[#0F172A] placeholder-[#0F172A]/45 font-bold text-center text-base focus:outline-none focus:ring-4 focus:ring-[#1D4ED8]"
                />
                <button
                  type="submit"
                  className="w-full py-4 rounded-2xl bg-[#1D4ED8] hover:bg-blue-600 text-white font-black uppercase tracking-widest text-sm transition-colors flex items-center justify-center cursor-pointer shadow-xl"
                >
                  Join Private Testing <ArrowRight className="ml-2 h-5 w-5" />
                </button>
              </form>
            ) : (
              <div className="p-8 rounded-3xl bg-white text-[#0F172A] text-center border-2 border-[#059669] shadow-2xl">
                <CheckCircle2 className="h-12 w-12 text-[#059669] mx-auto mb-4" />
                <h4 className="font-black text-xl uppercase tracking-wide mb-2">
                  Early Access Request Confirmed
                </h4>
                <p className="text-sm text-[#0F172A]/80">
                  Your Sales Operations radar preview is queued. Our onboarding specialists will follow up with your team shortly.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      <footer className="py-12 px-6 bg-[#FAF8F5] border-t border-[#0F172A]/12 text-xs text-[#0F172A]/60">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2.5">
            <Compass className="h-4 w-4 text-[#1D4ED8]" />
            <span className="font-black uppercase tracking-widest text-[#0F172A]">Nailli</span>
          </div>
          <p className="font-medium">
            &copy; 2026 Nailli Inc. Sales Operations Intelligence &amp; Pipeline Attention Radar.
          </p>
        </div>
      </footer>

    </div>
  );
}