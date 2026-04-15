// 结果页
Page({
  data: {
    card: null,
    cardTypeText: ''
  },

  onLoad(options) {
    if (options.card) {
      try {
        const card = JSON.parse(decodeURIComponent(options.card))
        const typeMap = { role: '👤 角色', weapon: '⚔️ 装备', skill: '✨ 技能' }
        this.setData({
          card: card,
          cardTypeText: typeMap[card.type] || card.type
        })
      } catch (e) {
        console.error('解析卡牌数据失败', e)
      }
    }
  },

  goHome() {
    wx.switchTab({ url: '/pages/home/home' })
  },

  goDraw() {
    wx.switchTab({ url: '/pages/draw/draw' })
  }
})
