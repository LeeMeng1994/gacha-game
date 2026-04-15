Component({
  data: {
    selected: 0,
    list: [
      { text: '首页', iconText: '🏠' },
      { text: '抽卡', iconText: '🎰' },
      { text: '签到', iconText: '📅' },
      { text: '图鉴', iconText: '📖' }
    ]
  },

  methods: {
    onTabTap(e) {
      const index = Number(e.currentTarget.dataset.index)
      if (index === this.data.selected) return
      const paths = [
        'pages/home/home',
        'pages/draw/draw',
        'pages/sign/sign',
        'pages/collection/collection'
      ]
      wx.setStorageSync('currentTab', index)
      wx.switchTab({ url: `/${paths[index]}` })
    }
  },

  attached() {
    const saved = wx.getStorageSync('currentTab')
    if (typeof saved === 'number') {
      this.setData({ selected: saved })
    }
  },

  show() {
    const saved = wx.getStorageSync('currentTab')
    if (typeof saved === 'number') {
      this.setData({ selected: saved })
    }
  }
})
