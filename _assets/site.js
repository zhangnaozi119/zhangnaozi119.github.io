/* ===========================================================
   长脑子 · 双语 + 主题引擎
   用法：页面定义 window.PAGE_DICT = {zh:{...},en:{...}} 再引入本文件
   元素标记：data-i18n="key" / data-i18n-ph="key" / data-i18n-title="key"
   =========================================================== */
(function () {
  'use strict';

  const COMMON = {
    zh: {
      nav_home: '首页', nav_website: '网站', nav_books: '书库', nav_knowledge: '知识库',
      nav_software: '智能体', nav_reading: '读书笔记',
      nav_hardware: '多模态', nav_business: '思路', nav_github: 'GitHub',
      nav_works: '作品架', nav_lab: '实验室', nav_insights: '思考', nav_about: '关于',
      nav_kids: '儿童乐园', nav_search: '搜索', nav_topics: '专题', nav_tools: '在线工具',
      theme_light: '☀ 浅色', theme_dark: '☾ 深色', lang_label: 'EN',
      back_home: '← 返回首页', read_book: '开始阅读', view_grid: '网格', view_list: '列表',
      footer_about: '关于本站', footer_slogan: '把想法做成东西，把日子过成作品。',
      footer_modules: '站点模块', footer_elsewhere: ' elsewhere', foot_made: '伐檀 · hy4flash 合著',
      foot_rights: '保留所有权利', up: '回到顶部', site_name: '长脑子',
      site_sub: 'ZHANGNAOZI · PERSONAL SITE'
    },
    en: {
      nav_home: 'Home', nav_website: 'Website', nav_books: 'Library', nav_knowledge: 'Knowledge',
      nav_software: 'Agents', nav_reading: 'Reading notes',
      nav_hardware: 'Multimodal', nav_business: 'Ideas', nav_github: 'GitHub',
      nav_works: 'Works Shelf', nav_lab: 'Lab', nav_insights: 'Insights', nav_about: 'About',
      nav_kids: 'Kids', nav_search: 'Search', nav_topics: 'Topics', nav_tools: 'Tools',
      theme_light: '☀ Light', theme_dark: '☾ Dark', lang_label: '中',
      back_home: '← Back home', read_book: 'Read now', view_grid: 'Grid', view_list: 'List',
      footer_about: 'About', footer_slogan: 'Turn ideas into things, and days into work.',
      footer_modules: 'Modules', footer_elsewhere: 'Elsewhere', foot_made: 'By Fatan & hy4flash',
      foot_rights: 'All rights reserved', up: 'Back to top', site_name: 'Zhang Naozi',
      site_sub: 'ZHANGNAOZI · PERSONAL SITE'
    }
  };

  function dict(lang) {
    return Object.assign({}, COMMON[lang] || {}, (window.PAGE_DICT && window.PAGE_DICT[lang]) || {});
  }

  function currentLang() {
    const q = new URLSearchParams(location.search).get('lang');
    if (q === 'zh' || q === 'en') return q;
    const saved = localStorage.getItem('zn-lang');
    if (saved === 'zh' || saved === 'en') return saved;
    return 'zh';
  }

  function apply(lang) {
    const d = dict(lang);
    document.documentElement.lang = lang;
    document.title = d.page_title || document.title;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      const v = d[el.getAttribute('data-i18n')];
      if (v !== undefined) el.textContent = v;
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(function (el) {
      const v = d[el.getAttribute('data-i18n-ph')];
      if (v !== undefined) el.setAttribute('placeholder', v);
    });
    document.querySelectorAll('[data-i18n-title]').forEach(function (el) {
      const v = d[el.getAttribute('data-i18n-title')];
      if (v !== undefined) el.setAttribute('title', v);
    });
    localStorage.setItem('zn-lang', lang);
    document.querySelectorAll('[data-lang-toggle]').forEach(function (b) {
      b.textContent = d.lang_label;
      b.setAttribute('aria-label', lang === 'zh' ? 'Switch to English' : '切换到中文');
    });
    document.dispatchEvent(new CustomEvent('langchange', { detail: { lang: lang, dict: d } }));
  }

  function initTheme() {
    const saved = localStorage.getItem('zn-theme');
    const theme = saved || (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', theme);
    updateThemeBtn(theme);
  }

  function updateThemeBtn(theme) {
    const d = dict(currentLang());
    document.querySelectorAll('[data-theme-toggle]').forEach(function (b) {
      b.textContent = theme === 'dark' ? d.theme_light : d.theme_dark;
    });
  }

  function initMenu() {
    const btn = document.querySelector('[data-menu]');
    const links = document.querySelector('.nav-links');
    if (btn && links) btn.addEventListener('click', function () { links.classList.toggle('open'); });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initTheme();
    initMenu();
    apply(currentLang());

    document.querySelectorAll('[data-lang-toggle]').forEach(function (b) {
      b.addEventListener('click', function () {
        const next = currentLang() === 'zh' ? 'en' : 'zh';
        const u = new URL(location.href);
        u.searchParams.set('lang', next);
        history.replaceState(null, '', u);
        apply(next);
        updateThemeBtn(document.documentElement.getAttribute('data-theme'));
      });
    });

    document.querySelectorAll('[data-theme-toggle]').forEach(function (b) {
      b.addEventListener('click', function () {
        const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('zn-theme', next);
        updateThemeBtn(next);
      });
    });

    document.addEventListener('langchange', function () {
      updateThemeBtn(document.documentElement.getAttribute('data-theme'));
    });
  });

  window.ZN = { apply: apply, dict: dict, lang: currentLang };
})();
