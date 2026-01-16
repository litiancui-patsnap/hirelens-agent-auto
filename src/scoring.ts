interface Candidate {
  name: string;
  years?: string;
  edu?: string;
  city?: string;
  position?: string;
  advantages?: string;
}

interface Rule {
  name: string;
  keywords: string[];
  minYears?: number;
  minEdu?: string;
  city?: string;
}

interface Result {
  score: number;
  level: string;
  matches: string[];
  risks: string[];
}

const eduRank: Record<string, number> = { '大专': 3, '本科': 4, '硕士': 5, '博士': 6 };

export function score(candidate: Candidate, rule: Rule): Result {
  let points = 50;
  const matches: string[] = [];
  const risks: string[] = [];

  // 工作年限
  const years = parseInt(candidate.years || '0');
  if (years >= 5) points += 20;
  else if (years >= 3) points += 15;
  else if (years >= 1) points += 8;

  if (rule.minYears && years < rule.minYears) {
    points -= 15;
    risks.push(`年限不足(${years}年)`);
  }

  // 学历
  if (candidate.edu) {
    const rank = eduRank[candidate.edu] || 0;
    if (rank >= 6) points += 20;
    else if (rank >= 5) points += 16;
    else if (rank >= 4) points += 12;
    else points += 6;

    if (rule.minEdu && eduRank[candidate.edu] < eduRank[rule.minEdu]) {
      points -= 10;
      risks.push(`学历不足(${candidate.edu})`);
    }
  }

  // 城市
  if (rule.city && candidate.city) {
    if (candidate.city === rule.city) {
      points += 5;
    } else {
      points -= 5;
      risks.push(`城市不匹配(${candidate.city})`);
    }
  }

  // 关键词
  const text = [candidate.position, candidate.advantages].join(' ').toLowerCase();
  const matched = rule.keywords.filter(k => text.includes(k.toLowerCase()));

  if (matched.length > 0) {
    points += Math.min(matched.length * 5, 30);
    matches.push(...matched);
  } else {
    points -= 40;
    risks.push('关键词不匹配');
  }

  points = Math.max(0, Math.min(100, points));

  let level = '不匹配';
  if (points >= 70) level = '优先联系';
  else if (points >= 50) level = '可考虑';

  return { score: points, level, matches, risks };
}
