import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: '脚本使用教程',
  description: '脚本使用说明',
  lang: 'zh-CN',
  base: '/aitap-auth-pages/',
  srcExclude: ['**/README.md'],
  themeConfig: {
    nav: [
      { text: '教程', link: '/guide/' },
    ],
    sidebar: {
      '/guide/': [
        {
          items: [
            { text: '简介', link: '/guide/' },

          ],
        },
        {
          text: '使用说明',
          items: [
            { text: '软件下载以及脚本导入', link: '/guide/download' },
            { text: '电脑端使用教程', link: '/guide/pc' },
            { text: '安卓端使用教程', link: '/guide/android' },
            { text: '模拟器&虚拟机教程', link: '/guide/emulator' },
            { text: '辅助脚本使用教程', link: '/guide/helper' },
            { text: '脚本参数详情', link: '/guide/params' },
            { text: '附加功能', link: '/guide/extras' },
            { text: '注意事项', link: '/guide/notices' },
            { text: '常见问题', link: '/guide/faq' },
          ],
        },
        {
          text: '辅助工具',
          items: [
            { text: 'LSPosed 模块', link: '/guide/tools/lsposed' },
          ],
        },
        {
          text: '示例',
          items: [
            { text: '聚光灯模式', link: '/guide/examples/spotlight' },
            { text: '每日赛事', link: '/guide/examples/daily-events' },
            { text: '特赛（特寻）', link: '/guide/examples/special-race' },
            { text: '多人模式', link: '/guide/examples/multiplayer' },
            { text: '稳定刷广告包', link: '/guide/examples/ad-pack' },
          ],
        },
      ],
    },
    outline: {
      label: '本页目录',
      level: [2, 3],
    },
    docFooter: {
      prev: false,
      next: false,
    },
    search: {
      provider: 'local',
    },
  },
})
