"use client";

import { useState } from "react";

const questions = [
  {
    id: "climate",
    question: "你喜欢什么样的气候？",
    options: [
      { value: "tropical", label: "🌴 热带温暖，全年阳光" },
      { value: "temperate", label: "🍂 四季分明，春秋最美" },
      { value: "cold", label: "❄️ 凉爽偏冷，清新宜人" },
      { value: "mediterranean", label: "☀️ 地中海式，干燥温和" },
    ],
  },
  {
    id: "lifestyle",
    question: "你理想的生活节奏是？",
    options: [
      { value: "fast", label: "⚡ 高效快节奏，机会多" },
      { value: "balanced", label: "⚖️ 工作生活平衡" },
      { value: "slow", label: "🌿 慢生活，享受当下" },
      { value: "adventure", label: "🏔️ 充满探险与变化" },
    ],
  },
  {
    id: "cost",
    question: "你能接受的生活成本？",
    options: [
      { value: "low", label: "💚 越低越好，性价比优先" },
      { value: "medium", label: "💛 中等水平，舒适即可" },
      { value: "high", label: "💎 不在乎成本，要最好的" },
      { value: "flexible", label: "🔄 看整体价值，灵活考量" },
    ],
  },
  {
    id: "culture",
    question: "你对文化环境的偏好？",
    options: [
      { value: "eastern", label: "🏮 东方文化，熟悉亲切" },
      { value: "western", label: "🗽 西方文化，开放多元" },
      { value: "mixed", label: "🌏 东西方交融，多元包容" },
      { value: "unique", label: "✨ 独特小众，与众不同" },
    ],
  },
  {
    id: "nature",
    question: "你希望居住地的自然环境？",
    options: [
      { value: "ocean", label: "🌊 靠近海洋，听海的声音" },
      { value: "mountain", label: "🏔️ 山川环绕，壮美风光" },
      { value: "city", label: "🏙️ 都市繁华，便利生活" },
      { value: "countryside", label: "🌾 田园乡村，宁静自然" },
    ],
  },
  {
    id: "social",
    question: "对当地社交环境的期待？",
    options: [
      { value: "friendly", label: "😊 友善热情，容易交友" },
      { value: "private", label: "🤫 尊重隐私，保持距离" },
      { value: "expat", label: "🌍 国际社区，外籍人士多" },
      { value: "local", label: "🏘️ 融入本地，深度体验" },
    ],
  },
  {
    id: "work",
    question: "你的工作方式是？",
    options: [
      { value: "remote", label: "💻 远程办公，地点自由" },
      { value: "local_job", label: "🏢 本地就业，稳定发展" },
      { value: "business", label: "📊 做生意/创业" },
      { value: "retired", label: "🌅 已财务自由/退休" },
    ],
  },
  {
    id: "priority",
    question: "你最看重的是什么？",
    options: [
      { value: "safety", label: "🛡️ 安全稳定，治安良好" },
      { value: "opportunity", label: "🚀 发展机会，职业前景" },
      { value: "quality", label: "✨ 生活品质，医疗教育" },
      { value: "freedom", label: "🦅 个人自由，签证便利" },
    ],
  },
];

export default function Home() {
  const [started, setStarted] = useState(false);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const handleAnswer = (value: string) => {
    const newAnswers = { ...answers, [questions[current].id]: value };
    setAnswers(newAnswers);
    if (current < questions.length - 1) {
      setCurrent(current + 1);
    } else {
      submitAnswers(newAnswers);
    }
  };

  const submitAnswers = async (finalAnswers: Record<string, string>) => {
    setLoading(true);
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, answers: finalAnswers }),
      });
      const data = await res.json();
      setResult(data.result);
    } catch {
      setResult("生成失败，请刷新重试。");
    } finally {
      setLoading(false);
    }
  };

  const progress = Math.round((current / questions.length) * 100);

  if (result) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
        <div className="max-w-2xl w-full">
          <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 shadow-2xl">
            <div className="text-center mb-6">
              <div className="text-5xl mb-3">🌍</div>
              <h2 className="text-2xl font-bold text-white">你的专属分析报告</h2>
              {name && <p className="text-purple-300 mt-1">为 {name} 定制</p>}
            </div>
            <div className="bg-white/5 rounded-2xl p-6 text-white/90 leading-relaxed whitespace-pre-wrap text-sm">
              {result}
            </div>
            <button
              onClick={() => {
                setStarted(false);
                setCurrent(0);
                setAnswers({});
                setName("");
                setResult(null);
              }}
              className="mt-6 w-full py-3 rounded-2xl bg-purple-600 hover:bg-purple-500 text-white font-semibold transition-all"
            >
              再测一次
            </button>
          </div>
        </div>
      </main>
    );
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="text-center text-white">
          <div className="text-6xl mb-6 animate-bounce">🌍</div>
          <p className="text-xl font-semibold">AI 正在为你分析最适合的国家...</p>
          <p className="text-purple-300 mt-2 text-sm">通常需要 10-15 秒</p>
        </div>
      </main>
    );
  }

  if (!started) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
        <div className="max-w-md w-full text-center">
          <div className="text-7xl mb-6">🌍</div>
          <h1 className="text-4xl font-bold text-white mb-3">你最适合住哪国？</h1>
          <p className="text-purple-200 mb-8 text-lg">
            8道题，AI深度分析，找到真正适合你的国家
          </p>
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 mb-6 border border-white/20">
            <input
              type="text"
              placeholder="输入你的名字（可选）"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-white/10 border border-white/30 rounded-xl px-4 py-3 text-white placeholder-white/40 outline-none focus:border-purple-400 transition-all"
            />
          </div>
          <button
            onClick={() => setStarted(true)}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white text-lg font-bold shadow-lg transition-all transform hover:scale-105"
          >
            开始测试 →
          </button>
          <p className="text-white/30 text-xs mt-4">约 2 分钟完成 · AI 个性化报告</p>
        </div>
      </main>
    );
  }

  const q = questions[current];

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
      <div className="max-w-lg w-full">
        {/* Progress */}
        <div className="mb-6">
          <div className="flex justify-between text-white/60 text-sm mb-2">
            <span>第 {current + 1} / {questions.length} 题</span>
            <span>{progress}%</span>
          </div>
          <div className="h-2 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Question */}
        <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 shadow-2xl">
          <h2 className="text-xl font-bold text-white mb-6 text-center">{q.question}</h2>
          <div className="space-y-3">
            {q.options.map((opt) => (
              <button
                key={opt.value}
                onClick={() => handleAnswer(opt.value)}
                className="w-full text-left px-5 py-4 rounded-2xl bg-white/5 hover:bg-white/15 border border-white/10 hover:border-purple-400 text-white transition-all duration-200 transform hover:scale-[1.02]"
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
