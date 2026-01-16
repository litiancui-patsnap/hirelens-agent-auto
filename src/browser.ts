import { chromium, Browser as PWBrowser, Page } from 'playwright';

interface Candidate {
  name: string;
  years?: string;
  edu?: string;
  city?: string;
  position?: string;
  advantages?: string;
}

export class Browser {
  private browser?: PWBrowser;
  private page?: Page;
  private seen = new Set<string>();

  async open(url: string): Promise<void> {
    console.log('🌐 打开浏览器...');
    this.browser = await chromium.launch({ headless: false });
    this.page = await this.browser.newPage();
    await this.page.goto(url);
    await this.wait(3000);

    // 检测是否需要登录
    const currentUrl = this.page.url();
    if (currentUrl === 'about:blank' || !currentUrl.includes('zhipin.com')) {
      console.log('⚠️  检测到空白页，跳转到登录页...');
      await this.page.goto('https://www.zhipin.com/web/user/?ka=header-login');
      await this.wait(2000);
    }
  }

  async waitForLogin(): Promise<void> {
    if (!this.page) return;

    // 检查当前URL，如果不在登录页则跳转
    const currentUrl = this.page.url();
    if (!currentUrl.includes('/user/') && !currentUrl.includes('login')) {
      console.log('⚠️  未登录，跳转到登录页...');
      await this.page.goto('https://www.zhipin.com/web/user/?ka=header-login');
      await this.wait(2000);
    }

    console.log('\n⏳ 请在浏览器中扫码登录 Boss 直聘');
    console.log('💡 登录完成后，程序将自动继续...\n');

    for (let i = 15; i > 0; i--) {
      process.stdout.write(`\r⏱️  等待登录... ${i}秒 `);

      // 非阻塞方式关闭弹窗
      this.closePopups().catch(() => {});

      await this.wait(1000);
    }
    console.log('\n✅ 继续执行\n');
  }

  async goto(url: string): Promise<void> {
    if (!this.page) return;

    try {
      // 尝试点击推荐牛人菜单
      const menuRecommend = await this.page.$('dl.menu-recommend');
      if (menuRecommend) {
        await menuRecommend.click();
        await this.wait(2000);
        return;
      }
    } catch {
      // 如果点击失败，使用 URL 跳转
    }

    // 降级方案：直接跳转 URL
    await this.page.goto(url);
    await this.wait(2000);
  }

  private async closePopups(): Promise<void> {
    if (!this.page) return;

    try {
      // 优先尝试 .icon-close
      const iconClose = await this.page.$('.icon-close');
      if (iconClose) {
        await iconClose.click();
        return;
      }

      // 其他关闭按钮
      const selectors = ['.dialog-close', '.close-btn', 'button:has-text("关闭")'];
      for (const selector of selectors) {
        const btn = await this.page.$(selector);
        if (btn) {
          await btn.click();
          return;
        }
      }
    } catch {
      // 忽略错误
    }
  }

  async getCandidates(): Promise<Candidate[]> {
    if (!this.page) return [];

    const candidates: Candidate[] = [];

    // 查找 iframe
    const frame = this.page.frames().find(f => f.url().includes('/web/frame/recommend/'));
    if (!frame) {
      console.log('⚠️  未找到候选人 iframe');
      return [];
    }

    // 在 iframe 中查找候选人卡片
    const elements = await frame.$$('li.card-item');

    for (const el of elements) {
      const text = await el.textContent() || '';
      if (text.length > 50) {
        const candidate = this.parse(text);
        if (candidate && !this.seen.has(candidate.name)) {
          this.seen.add(candidate.name);
          candidates.push(candidate);
        }
      }
    }

    return candidates;
  }

  private parse(text: string): Candidate | null {
    const lines = text.split('\n').map(l => l.trim()).filter(Boolean);
    if (lines.length === 0) return null;

    // 必须包含学历信息才是有效候选人
    if (!text.match(/博士|硕士|本科|大专/)) return null;

    // 查找姓名（通常是第一个短文本，2-10个字符）
    let name = '';
    for (const line of lines) {
      if (line.length >= 2 && line.length <= 10 &&
          !line.includes('年') && !line.includes('经验') &&
          !line.includes('学历') && !line.match(/\d/) &&
          !line.includes('打招呼') && !line.includes('活跃')) {
        name = line;
        break;
      }
    }

    if (!name) return null;

    return {
      name,
      years: text.match(/(\d+)年/)?.[0],
      edu: text.match(/博士|硕士|本科|大专/)?.[0],
      city: ['北京', '上海', '深圳', '广州', '杭州', '成都', '南京', '武汉', '西安', '苏州'].find(c => text.includes(c)),
      position: text.match(/期望[：:]\s*([^\n]{2,30})/)?.[1] || text.match(/视觉|设计|平面|UI|交互/)?.[0],
      advantages: text.match(/优势[：:]\s*([^\n]{5,100})/)?.[1]
    };
  }

  async scroll(): Promise<void> {
    if (!this.page) return;

    // 在 iframe 中滚动
    const frame = this.page.frames().find(f => f.url().includes('/web/frame/recommend/'));
    if (frame) {
      await frame.evaluate(() => window.scrollBy(0, 500));
    } else {
      await this.page.evaluate(() => window.scrollBy(0, 500));
    }

    await this.wait(1500);
  }

  async close(): Promise<void> {
    await this.browser?.close();
  }

  private wait(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}
