import { Browser } from './browser.js';
import { score } from './scoring.js';
import * as fs from 'fs/promises';

interface Config {
  bossUrl: string;
  maxCount: number;
  rule: {
    name: string;
    keywords: string[];
    minYears?: number;
    minEdu?: string;
    city?: string;
  };
}

async function main() {
  console.log('\n╔═══════════════════════════════════════╗');
  console.log('║  HireLens Agent - 自动筛选候选人     ║');
  console.log('╚═══════════════════════════════════════╝\n');

  // 加载配置
  let config: Config;
  try {
    const data = await fs.readFile('config.json', 'utf-8');
    config = JSON.parse(data);
  } catch {
    console.error('❌ 未找到 config.json，使用默认配置\n');
    config = {
      bossUrl: 'https://www.zhipin.com/web/geek/recommend',
      maxCount: 20,
      rule: {
        name: '前端开发',
        keywords: ['React', 'Vue', 'JavaScript'],
        minYears: 3,
        minEdu: '本科',
        city: '北京'
      }
    };
  }

  console.log(`📋 岗位: ${config.rule.name}`);
  console.log(`🔑 关键词: ${config.rule.keywords.join(', ')}`);
  console.log(`📊 目标: ${config.maxCount} 人\n`);

  const browser = new Browser();
  const results: any[] = [];

  try {
    // 打开浏览器
    await browser.open(config.bossUrl);

    // 等待登录
    await browser.waitForLogin();

    // 跳转到推荐牛人页面
    console.log('🔄 跳转到推荐牛人页面...\n');
    await browser.goto(config.bossUrl);

    // 开始扫描
    console.log('🔍 开始扫描候选人...\n');

    let count = 0;
    let emptyCount = 0;

    while (count < config.maxCount && emptyCount < 3) {
      const candidates = await browser.getCandidates();

      if (candidates.length === 0) {
        emptyCount++;
        console.log('⚠️  未找到新候选人，滚动页面...');
        await browser.scroll();
        continue;
      }

      emptyCount = 0;

      for (const candidate of candidates) {
        if (count >= config.maxCount) break;

        const result = score(candidate, config.rule);

        console.log(`\n👤 ${candidate.name}`);
        console.log(`   ${candidate.years || '未知'} | ${candidate.edu || '未知'} | ${candidate.city || '未知'}`);
        console.log(`   ⭐ ${result.score}分 | ${result.level}`);
        if (result.matches.length > 0) {
          console.log(`   ✅ ${result.matches.join(', ')}`);
        }
        if (result.risks.length > 0) {
          console.log(`   ⚠️  ${result.risks.join(', ')}`);
        }

        results.push({ candidate, result });
        count++;
      }

      if (count < config.maxCount) {
        await browser.scroll();
      }
    }

    // 生成报告
    console.log('\n\n📝 生成报告...');

    await fs.mkdir('reports', { recursive: true });
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);

    const report = {
      config: config.rule,
      summary: {
        total: results.length,
        priority: results.filter(r => r.result.level === '优先联系').length,
        consider: results.filter(r => r.result.level === '可考虑').length,
        reject: results.filter(r => r.result.level === '不匹配').length
      },
      results
    };

    await fs.writeFile(`reports/report-${timestamp}.json`, JSON.stringify(report, null, 2));

    const csv = [
      '姓名,年限,学历,城市,岗位,评分,等级,匹配,风险',
      ...results.map(r => [
        r.candidate.name,
        r.candidate.years || '',
        r.candidate.edu || '',
        r.candidate.city || '',
        r.candidate.position || '',
        r.result.score,
        r.result.level,
        r.result.matches.join(';'),
        r.result.risks.join(';')
      ].map(c => `"${c}"`).join(','))
    ].join('\n');

    await fs.writeFile(`reports/report-${timestamp}.csv`, '\ufeff' + csv);

    console.log('\n📊 统计:');
    console.log(`   总计: ${report.summary.total}`);
    console.log(`   优先联系: ${report.summary.priority}`);
    console.log(`   可考虑: ${report.summary.consider}`);
    console.log(`   不匹配: ${report.summary.reject}`);
    console.log(`\n✅ 报告已保存到 reports/ 目录\n`);

  } catch (error: any) {
    console.error('\n❌ 错误:', error.message);
  } finally {
    await browser.close();
  }
}

main();
