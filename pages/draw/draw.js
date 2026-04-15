// 抽卡页面
const app = getApp()
const cards = require('../../data/cards.js')

const TYPE_TEXT = { role: '【角色】', weapon: '【装备】', skill: '【技能】' }
const TYPE_ICON = { role: 'R', weapon: 'W', skill: 'S' }

function decorateCard(card) {
  return { ...card, typeText: TYPE_TEXT[card.type] || '?', typeIcon: TYPE_ICON[card.type] || '?' }
}

Page({
  data: {
    isDrawing: false,
    showResult: false,
    drawResult: null,
    tenDrawResult: null,
    showTenDraw: false,
    guaranteeCount: 0,
    ssrGuaranteeCount: 0,
    guaranteeActive: false,
    freeDraws: 0,
    hasFreeDraws: false
  },

  onLoad() {
    app.loadCollection()
    this.updateGuarantee()
  },

  onShow() {
    this.updateGuarantee()
  },

  updateGuarantee() {
    const free = app.globalData.freeDraws || 0
    this.setData({
      guaranteeCount: app.globalData.guaranteeCount,
      ssrGuaranteeCount: app.globalData.starGuaranteeCount,
      guaranteeActive: app.globalData.starGuaranteeCount >= cards.SSR_GUARANTEE - 1,
      freeDraws: free,
      hasFreeDraws: free > 0
    })
  },

  doDrawOne() {
    if (this.data.isDrawing) return
    const free = app.globalData.freeDraws || 0
    if (free > 0) {
      app.globalData.freeDraws = free - 1
      this.setData({ freeDraws: app.globalData.freeDraws })
    }
    this.setData({ isDrawing: true, showResult: false, showTenDraw: false })
    this.playDrawSound()

    setTimeout(() => {
      const result = cards.drawOne(
        app.globalData.guaranteeCount,
        app.globalData.starGuaranteeCount
      )

      app.globalData.guaranteeCount++
      app.globalData.starGuaranteeCount++

      if (result.rarity === 'SR') app.globalData.guaranteeCount = 0
      if (result.rarity === 'SSR' || result.rarity === 'UR') app.globalData.starGuaranteeCount = 0

      app.globalData.drawHistory.push(result)
      app.globalData.totalDraws++
      app.addToCollection(result)

      this.setData({
        drawResult: decorateCard(result),
        showResult: true,
        isDrawing: false,
        guaranteeCount: app.globalData.guaranteeCount,
        ssrGuaranteeCount: app.globalData.starGuaranteeCount,
        guaranteeActive: app.globalData.starGuaranteeCount >= cards.SSR_GUARANTEE - 1
      })
    }, 1500)
  },

  doDrawTen() {
    if (this.data.isDrawing) return
    const free = app.globalData.freeDraws || 0
    if (free >= 10) {
      app.globalData.freeDraws = free - 10
      this.setData({ freeDraws: app.globalData.freeDraws })
    }
    this.setData({ isDrawing: true })
    this.playDrawSound()

    setTimeout(() => {
      const result = cards.drawTen(
        app.globalData.guaranteeCount,
        app.globalData.starGuaranteeCount
      )

      app.globalData.guaranteeCount = result.newSrCount
      app.globalData.starGuaranteeCount = result.newSsrCount

      const decorated = result.cards.map(decorateCard)
      decorated.forEach(card => {
        app.globalData.drawHistory.push(card)
        app.globalData.totalDraws++
        app.addToCollection(card)
      })

      this.setData({
        tenDrawResult: { cards: decorated },
        showTenDraw: true,
        isDrawing: false,
        guaranteeCount: app.globalData.guaranteeCount,
        ssrGuaranteeCount: app.globalData.starGuaranteeCount,
        guaranteeActive: app.globalData.starGuaranteeCount >= cards.SSR_GUARANTEE - 1
      })
    }, 3000)
  },

  playDrawSound() {
    // 音效占位
  },

  closeResult() {
    this.setData({ showResult: false, showTenDraw: false, isDrawing: false })
  },

  viewDetail(e) {
    const card = e.currentTarget.dataset.card
    wx.showModal({
      title: card.name + ' [' + card.rarity + ']',
      content: card.desc + '\n\n类型：' + card.typeText,
      showCancel: false,
      confirmText: '知道了'
    })
  },

  onShareAppMessage() {
    const name = this.data.drawResult ? this.data.drawResult.name : '稀有卡牌'
    return { title: '我抽到了 ' + name + '！', path: '/pages/home/home' }
  }
})
