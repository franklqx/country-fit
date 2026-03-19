import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextRequest, NextResponse } from "next/server";

const answerLabels: Record<string, Record<string, string>> = {
  climate: {
    tropical: "热带温暖气候",
    temperate: "四季分明气候",
    cold: "凉爽偏冷气候",
    mediterranean: "地中海气候",
  },
  lifestyle: {
    fast: "快节奏高效生活",
    balanced: "工作生活平衡",
    slow: "慢节奏悠闲生活",
    adventure: "充满探险与变化",
  },
  cost: {
    low: "低生活成本优先",
    medium: "中等生活成本",
    high: "不在乎成本要最好的",
    flexible: "看整体价值灵活考量",
  },
  culture: {
    eastern: "偏好东方文化",
    western: "偏好西方文化",
    mixed: "喜欢东西方文化融合",
    unique: "喜欢独特小众文化",
  },
  nature: {
    ocean: "靠近海洋",
    mountain: "山川环绕",
    city: "繁华都市",
    countryside: "田园乡村",
  },
  social: {
    friendly: "友善热情易交友的环境",
    private: "尊重隐私保持距离",
    expat: "国际社区外籍人士多",
    local: "融入本地深度体验",
  },
  work: {
    remote: "远程办公地点自由",
    local_job: "本地就业稳定发展",
    business: "做生意/创业",
    retired: "财务自由/退休",
  },
  priority: {
    safety: "安全稳定治安良好",
    opportunity: "发展机会职业前景",
    quality: "高生活品质医疗教育",
    freedom: "个人自由签证便利",
  },
};

export async function POST(req: NextRequest) {
  const { name, answers } = await req.json();

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ result: "API Key 未配置，请联系管理员。" }, { status: 500 });
  }

  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

  const answerSummary = Object.entries(answers)
    .map(([key, val]) => answerLabels[key]?.[val as string] || val)
    .join("、");

  const prompt = `你是一位专业的全球生活方式顾问。根据以下用户的偏好，为${name ? name : "这位用户"}生成一份专属的"最适合居住国家"分析报告。

用户偏好：${answerSummary}

请按以下格式输出报告（使用 emoji，生动有趣，不超过 500 字）：

🏆 最适合你的国家：[国家名]

✨ 为什么是这里？
[3-4句话解释为什么这个国家最匹配用户偏好]

🌟 第二推荐：[国家名]
[2句话简介]

🎯 第三推荐：[国家名]
[2句话简介]

💡 给你的建议
[1-2句个性化建议，结合用户的工作方式和优先考量]

要求：
- 分析要有针对性，明确结合用户的每个偏好
- 语气温暖、有共鸣感
- 推荐国家要多样化（不要全是东南亚或欧洲）
- 内容要实用，不要泛泛而谈`;

  try {
    const result = await model.generateContent(prompt);
    const text = result.response.text();
    return NextResponse.json({ result: text });
  } catch (error) {
    console.error("Gemini API error:", error);
    return NextResponse.json({ result: "AI 分析失败，请稍后重试。" }, { status: 500 });
  }
}
