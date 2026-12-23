import { createContext, useContext, useEffect, useState } from 'react'
import { projects, achievements, certifications } from './data'

// Counted from data.js so the hero terminal never goes stale when work is added.
const PROJECT_COUNT = projects.length
const CREDENTIAL_COUNT = achievements.length + certifications.length
const YEAR = new Date().getFullYear()

const T = {
  en: {
    resume: '/assets/P.HARIKRISHNAN Resume.pdf',
    meta: {
      title: 'Harikrishnan P — Portfolio',
      description:
        'Harikrishnan P — AI Application Engineer at Thirdwave Corporation, Japan. Building RAG pipelines and intelligent applications.',
    },
    nav: {
      about: 'about',
      projects: 'projects',
      experience: 'experience',
      skills: 'skills',
      credentials: 'credentials',
      contact: 'contact',
      menu: 'menu',
    },
    hero: {
      status: 'open to interesting problems — tokyo, japan',
      nameKana: '',
      roles: ['AI Application Engineer', 'RAG Engineer', 'Full Stack Developer', 'ML Systems Builder'],
      pitch:
        'I build AI systems that ship — Retrieval-Augmented Generation pipelines and LLM-powered applications at Thirdwave Corporation, with a full-stack background across web and mobile.',
      viewWork: 'view work',
      downloadCv: 'download cv',
      kbdPre: 'press',
      kbdPost: 'to navigate',
      termTitle: 'hari@thirdwave — zsh',
      script: [
        { type: 'cmd', text: 'whoami' },
        { type: 'out', text: 'Harikrishnan P — AI Application Engineer @ Thirdwave Corporation 🇯🇵' },
        { type: 'cmd', text: 'cat ./current-focus', pause: 500 },
        { type: 'out', text: '▸ RAG pipelines · LLM workflows · production AI systems' },
        { type: 'cmd', text: 'uptime --career', pause: 500 },
        { type: 'out', text: `AI dev @ Tokyo since 2025 · ${PROJECT_COUNT} projects · ${CREDENTIAL_COUNT} credentials` },
      ],
    },
    about: {
      title: 'About',
      cmd: 'cat ./about.md',
      modulesCmd: 'modules --loaded',
      p1: [
        "I'm an AI Application Engineer in the Digital Innovation Division at ",
        'Thirdwave Corporation, Tokyo',
        ', where I build Retrieval-Augmented Generation systems and intelligent applications. With hands-on experience across AI, web, and mobile, I specialize in building solutions that are technically robust and genuinely pleasant to use.',
      ],
      p2: 'Before Tokyo: a B.Tech in Information Technology from MSEC, internships in software development and networking, and real products shipped for real organizations while still a student.',
      trustedBy: 'trusted by',
      moduleNames: {
        'ai.development': 'ai.development',
        'web.development': 'web.development',
        'mobile.apps': 'mobile.apps',
      },
      modules: {
        'ai.development': 'RAG pipelines and intelligent applications powered by large language models.',
        'web.development': 'Fast, responsive, scalable web applications built at a professional level.',
        'mobile.apps': 'Cross-platform mobile applications with clean UI and smooth UX.',
      },
    },
    projects: {
      title: 'Selected Work',
      cmd: 'ls ./projects --filter=',
      filters: { all: 'all', web: 'web', mobile: 'mobile' },
      workBadge: 'work',
      titles: {},
      desc: {
        'regs-qa': 'RAG-powered internal AI chatbot answering questions about company regulations, used across Thirdwave (Dec 2025).',
        't-atlas': 'File management system for internal operations — proof of concept in active development (2026).',
        digixcare: 'AI telemedicine app: CLIP image analysis + BioGPT symptom understanding, LLaMA consistency checks, and BioClinicalBERT severity triage — ~87% diagnosis accuracy.',
        nutrimate: 'Nutrition and fitness app: deep-learning food classifier (healthy/unhealthy), Groq-powered meal plans and chatbot, plus workout tutorials.',
        myvaravuselavu: 'Personal-finance PWA tracking JPY/INR income, expenses, and Japan-India remittances without ever summing the two currencies, plus commuter reimbursements, expense splitting, payslip parsing, and a natural-language quick-add. Opt-in Gemini features (conversational entry, receipt/payslip scanning, spoken insights) are scoped so the AI only classifies or rephrases — every figure is computed locally and checked against 1,500+ tests.',
        eyenavi: 'Eyes-free walking assistant for blind/low-vision pedestrians — on-device YOLOv11 segmentation detects obstacles, crosswalks, traffic signals and tactile paving, guiding users via TTS, spatial audio and haptics. Kotlin/Compose port of the iOS "EyeNavi" app, built on secondment at Computer Science Laboratory, Kitakyushu.',
        adminxpert: 'Administrative management platform with custom workflows powering day-to-day school operations.',
        examcell: 'Examination cell management system used by Meenakshi Sundararajan Engineering College.',
        empoweringvoters: 'Voter education and awareness platform with interactive learning features.',
        nestsecurity: 'Cross-platform security and monitoring app for The Nest School campus.',
        serviceregister: 'Digital service registration and tracking system for operational management.',
        medscan: 'Medical document scanning and intelligent management application.',
      },
    },
    experience: {
      title: 'Experience',
      cmd: 'cat ./experience.log',
      eduCmd: 'cat ./education.log',
      current: 'current',
      items: {
        'Thirdwave Corporation': {
          role: 'AI Application Engineer · Digital Innovation Div. 3',
          place: 'Tokyo, Japan 🇯🇵',
          period: '2025 — present',
          points: [
            'Built the internal regulations Q&A system — a RAG-powered AI chatbot for company-wide use (Dec 2025).',
            'Developing "T-ATLAS", a file management system PoC for internal operations (Jun 2026 — present).',
            'Seconded to Computer Science Laboratory (Kitakyushu) to build "EyeNaviGo" — an on-device YOLOv11 eyes-free walking assistant for blind/low-vision pedestrians (Jul–Sep 2026).',
          ],
        },
        'The Nest School': {
          role: 'Software Development Intern',
          place: 'Chennai, India',
          period: 'jun 2023',
          points: [
            'Solved operational problems through custom web application development.',
            'Designed and shipped websites facilitating school operations and communication.',
            'Gathered requirements directly from educators and administrative staff.',
          ],
        },
        'Eagle-Tech IT Solutions': {
          role: 'Computer Networking Intern',
          place: 'Chennai, India',
          period: 'feb 2023',
          points: [
            'Assisted in setup and configuration of network hardware and software.',
            'Monitored network performance using Wireshark and Nagios.',
            'Documented configurations and created network diagrams.',
          ],
        },
      },
      edu: {
        'Meenakshi Sundararajan Engineering College': 'B.Tech Information Technology · CGPA 7.85',
        'Lalchand Milapchand Dadha Sr. Sec. School': 'AISSCE · Computer Science · 74.6%',
        'Jawahar Vidyalaya': 'AISSE · 66%',
      },
    },
    skills: {
      title: 'Skills',
      cmd: 'pkg list --installed',
      groups: {
        'ai & ml': 'ai & ml',
        languages: 'languages',
        frontend: 'frontend',
        'backend & db': 'backend & db',
        'mobile & tools': 'mobile & tools',
      },
    },
    credentials: {
      title: 'Credentials',
      cmds: { achievements: 'open ./achievements', certifications: 'open ./certifications' },
      achievements: 'achievements',
      certifications: 'certifications',
      filePrefix: { achievements: 'achievement', certifications: 'certification' },
      verify: 'verify',
      titles: {},
    },
    carousel: {
      preview: 'preview',
      auto: 'auto',
    },
    contact: {
      title: 'Get In Touch',
      cmd: './contact --send',
      email: 'email',
      phone: 'phone',
      location: 'location',
      localTime: 'local time',
      locationValue: 'Tokyo, Japan 🇯🇵',
      fullname: 'full name',
      emailPh: 'email address',
      messagePh: 'your message…',
      send: 'send message',
      sending: 'sending…',
      error: 'error: something went wrong — try again',
      successTitle: 'message sent — exit 0',
      successBody: "Thanks for reaching out. I'll get back to you soon.",
      sendAnother: 'send another',
    },
    footer: {
      name: `© ${YEAR} Harikrishnan P`,
    },
    palette: {
      placeholder: 'type a command…',
      notFound: 'command not found:',
      goto: {
        about: 'go to: about',
        projects: 'go to: projects',
        experience: 'go to: experience',
        skills: 'go to: skills',
        credentials: 'go to: credentials',
        contact: 'go to: contact',
      },
      label: 'command palette',
      copied: 'email copied',
      cv: 'download cv',
      email: 'copy email address',
      github: 'open github',
      linkedin: 'open linkedin',
      hintNav: '↑↓ navigate',
      hintRun: '↵ run',
      hintClose: 'esc close',
    },
  },

  ja: {
    resume: '/assets/Harikrishnan_Rirekisho.pdf',
    meta: {
      title: 'ハリクリシュナン・P — ポートフォリオ',
      description:
        'ハリクリシュナン・P — 株式会社サードウェーブグループ（東京）のAIアプリケーションエンジニア。RAGパイプラインとインテリジェントなアプリケーションを開発しています。',
    },
    nav: {
      about: '自己紹介',
      projects: 'プロジェクト',
      experience: '経歴',
      skills: 'スキル',
      credentials: '資格・実績',
      contact: 'お問い合わせ',
      menu: 'メニュー',
    },
    hero: {
      status: '面白い課題を探しています — 東京、日本',
      nameKana: 'ハリクリシュナン・P',
      roles: ['AIアプリケーションエンジニア', 'RAGエンジニア', 'フルスタック開発者', 'MLシステム構築者'],
      pitch:
        '株式会社サードウェーブグループ（東京）で、RAGパイプラインやLLMを活用したアプリケーションを開発しています。Webからモバイルまでのフルスタック経験を持ち、「実際に届くAIシステム」を作ることにこだわっています。',
      viewWork: '作品を見る',
      downloadCv: '履歴書をダウンロード',
      kbdPre: '',
      kbdPost: 'でナビゲート',
      termTitle: 'hari@サードウェーブ — zsh',
      script: [
        { type: 'cmd', text: 'whoami' },
        { type: 'out', text: 'ハリクリシュナン・P — AIアプリケーションエンジニア @ 株式会社サードウェーブグループ 🇯🇵' },
        { type: 'cmd', text: 'cat ./いまの注力分野', pause: 500 },
        { type: 'out', text: '▸ RAGパイプライン · LLMワークフロー · 本番AIシステム' },
        { type: 'cmd', text: 'cat ./経歴まとめ', pause: 500 },
        { type: 'out', text: `2025年〜 東京でAI開発 · プロジェクト${PROJECT_COUNT}件 · 資格・実績${CREDENTIAL_COUNT}件` },
      ],
    },
    about: {
      title: '自己紹介',
      cmd: 'cat ./自己紹介.md',
      modulesCmd: 'ls ./できること',
      p1: [
        '',
        '株式会社サードウェーブグループ（東京）',
        'のデジタルイノベーション部で、AIアプリケーションエンジニアとしてRAG（検索拡張生成）システムやインテリジェントなアプリケーションの開発に携わっています。AI・Web・モバイル領域での実務経験を活かし、技術力と使いやすさを両立したソリューションの構築を得意としています。',
      ],
      p2: '東京に来る前は、MSECで情報技術の学士号（B.Tech）を取得。ソフトウェア開発とネットワークのインターンシップを経験し、学生時代から実在の組織のためにプロダクトを開発・納品してきました。',
      trustedBy: '信頼いただいている組織',
      moduleNames: {
        'ai.development': 'AI開発',
        'web.development': 'Web開発',
        'mobile.apps': 'モバイルアプリ開発',
      },
      modules: {
        'ai.development': '大規模言語モデルを活用したRAGパイプラインとインテリジェントなアプリケーションの構築。',
        'web.development': '高速・レスポンシブでスケーラブルなWebアプリケーションをプロフェッショナル水準で開発。',
        'mobile.apps': 'クリーンなUIと滑らかなUXを備えたクロスプラットフォームのモバイルアプリ開発。',
      },
    },
    projects: {
      title: '制作実績',
      cmd: 'ls ./プロジェクト --絞り込み=',
      filters: { all: 'すべて', web: 'Web', mobile: 'モバイル' },
      workBadge: '実務',
      titles: {
        'regs-qa': '社内規定QAシステム',
        't-atlas': 'T-ATLAS',
        eyenavi: 'EyeNaviGo（Android版）',
      },
      desc: {
        'regs-qa': 'RAGを活用した社内向けAIチャットボット。社内規定に関する質問に回答（2025年12月）。',
        't-atlas': '社内業務向けファイル管理システムの概念実証（PoC）。現在開発中（2026年）。',
        digixcare: 'AI遠隔医療アプリ。CLIPによる画像解析とBioGPTによる症状分析を組み合わせ、LLaMAで整合性を検証、BioClinicalBERTで重症度を分類（診断精度 約87%）。',
        nutrimate: '栄養・フィットネスアプリ。深層学習による食品の健康判定、Groq APIを活用した食事プラン生成とチャットボット、ワークアウト動画も提供。',
        myvaravuselavu: '個人向け家計管理PWA。円建て・ルピー建ての収支と日本→インドの送金を通貨を混同せず記録し、交通費精算、割り勘、給与明細の解析、自然文の「クイック追加」も対応。オプトインのGemini機能（対話式入力、レシート・給与明細の読み取り、音声インサイト）はAIが金額を計算しない設計に限定 — 数値はすべてローカルで算出し、1,500件超のテストで検証。',
        eyenavi: '視覚障がい者向け歩行支援アプリ。オンデバイスのYOLOv11セグメンテーションで障害物・横断歩道・信号・点字ブロックを検出し、音声・立体音響・振動でガイド。株式会社コンピュータサイエンス研究所（北九州市）への出向で担当した、iOSアプリ「Eye Navi」のKotlin/Compose移植版。',
        adminxpert: '学校運営の日常業務を支える、カスタムワークフロー付き管理プラットフォーム。',
        examcell: 'Meenakshi Sundararajan Engineering College で使用されている試験管理システム。',
        empoweringvoters: 'インタラクティブな学習機能を備えた有権者教育・啓発プラットフォーム。',
        nestsecurity: 'The Nest School キャンパス向けのクロスプラットフォーム警備・監視アプリ。',
        serviceregister: '業務管理のためのデジタルサービス登録・追跡システム。',
        medscan: '医療文書のスキャンとインテリジェント管理アプリケーション。',
      },
    },
    experience: {
      title: '職務経歴',
      cmd: 'cat ./職務経歴.log',
      eduCmd: 'cat ./学歴.log',
      current: '現職',
      items: {
        'Thirdwave Corporation': {
          company: '株式会社サードウェーブグループ',
          role: 'AIアプリケーションエンジニア · デジタルイノベーション３部',
          place: '東京、日本 🇯🇵',
          period: '2025年 — 現在',
          points: [
            '「社内規定QAシステム」を開発 — RAGを活用した社内向けAIチャットボット（2025年12月）。',
            '「T-ATLAS」（ファイル管理システム・PoC）を開発中（2026年6月〜現在）。',
            '株式会社コンピュータサイエンス研究所（北九州市）に出向し、視覚障がい者向け歩行支援アプリ「EyeNaviGo」（オンデバイスYOLOv11）の開発を担当（2026年7月〜9月）。',
          ],
        },
        'The Nest School': {
          company: 'The Nest School（ザ・ネスト・スクール）',
          role: 'ソフトウェア開発インターン',
          place: 'チェンナイ、インド',
          period: '2023年6月',
          points: [
            'カスタムWebアプリケーション開発による業務課題の解決。',
            '学校運営とコミュニケーションを支援するWebサイトの設計・公開。',
            '教職員への直接ヒアリングによる要件定義とソリューション提供。',
          ],
        },
        'Eagle-Tech IT Solutions': {
          company: 'Eagle-Tech ITソリューションズ',
          role: 'ネットワークインターン',
          place: 'チェンナイ、インド',
          period: '2023年2月',
          points: [
            'ネットワーク機器・ソフトウェアの設置と設定を支援。',
            'WiresharkとNagiosによるネットワーク性能の監視。',
            '構成のドキュメント化とネットワーク図の作成。',
          ],
        },
      },
      edu: {
        'Meenakshi Sundararajan Engineering College': '情報技術学士（B.Tech）· CGPA 7.85',
        'Lalchand Milapchand Dadha Sr. Sec. School': 'AISSCE · コンピュータサイエンス · 74.6%',
        'Jawahar Vidyalaya': 'AISSE · 66%',
      },
    },
    skills: {
      title: 'スキル',
      cmd: 'ls ./スキル一覧',
      groups: {
        'ai & ml': 'AI・機械学習',
        languages: 'プログラミング言語',
        frontend: 'フロントエンド',
        'backend & db': 'バックエンド・DB',
        'mobile & tools': 'モバイル・ツール',
      },
    },
    credentials: {
      title: '資格・実績',
      cmds: { achievements: 'open ./実績', certifications: 'open ./資格' },
      achievements: '実績',
      certifications: '資格',
      filePrefix: { achievements: '実績', certifications: '資格' },
      verify: '証明書を確認',
      // Only where the Japanese title should differ; certificate names stay in English
      titles: {
        'mcadroit-23': '1位 — テクニカルクイズ',
        'geekitrix-23': '3位 — Innosquad Challengers',
        'xplore-23': '2位 — Hackwarts',
        'flair-23': '3位 — Constellations',
        'ecube-24': '2位 — E-Cube プロジェクト発表',
        'ubertech-22': '3位 — Coders Elite',
        'award-adminxpert': 'プロジェクト賞 — AdminXpert',
        'award-attendance': 'プロジェクト賞 — 出欠・休暇管理システム',
      },
    },
    carousel: {
      preview: 'プレビュー',
      auto: '自動再生',
    },
    contact: {
      title: 'お問い合わせ',
      cmd: './お問い合わせ --送信',
      email: 'メール',
      phone: '電話',
      location: '所在地',
      localTime: '現地時間',
      locationValue: '東京、日本 🇯🇵',
      fullname: 'お名前',
      emailPh: 'メールアドレス',
      messagePh: 'メッセージをどうぞ…',
      send: '送信する',
      sending: '送信中…',
      error: 'エラー：送信に失敗しました。もう一度お試しください。',
      successTitle: '送信完了 — exit 0',
      successBody: 'お問い合わせありがとうございます。できるだけ早くご返信いたします。',
      sendAnother: 'もう一度送信する',
    },
    footer: {
      name: `© ${YEAR} ハリクリシュナン・P`,
    },
    palette: {
      placeholder: 'コマンドを入力…',
      notFound: 'コマンドが見つかりません:',
      goto: {
        about: '移動: 自己紹介',
        projects: '移動: プロジェクト',
        experience: '移動: 経歴',
        skills: '移動: スキル',
        credentials: '移動: 資格・実績',
        contact: '移動: お問い合わせ',
      },
      label: 'コマンドパレット',
      copied: 'メールアドレスをコピーしました',
      cv: '履歴書をダウンロード',
      email: 'メールアドレスをコピー',
      github: 'GitHubを開く',
      linkedin: 'LinkedInを開く',
      hintNav: '↑↓ 移動',
      hintRun: '↵ 実行',
      hintClose: 'esc 閉じる',
    },
  },
}

const LangContext = createContext(null)

export function LangProvider({ children }) {
  const [lang, setLang] = useState(() => {
    const stored = localStorage.getItem('lang')
    if (stored === 'en' || stored === 'ja') return stored
    return navigator.language?.startsWith('ja') ? 'ja' : 'en'
  })

  useEffect(() => {
    localStorage.setItem('lang', lang)
    document.documentElement.lang = lang
    document.title = T[lang].meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', T[lang].meta.description)
  }, [lang])

  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>
}

export function useLang() {
  return useContext(LangContext)
}

export function useT() {
  const { lang } = useContext(LangContext)
  return T[lang]
}

// English text, used as the fallback when a Japanese entry has not been written yet
export const EN = T.en
