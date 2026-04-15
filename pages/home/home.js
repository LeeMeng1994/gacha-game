// 首页
const app = getApp()
const cards = require('../../data/cards.js')

Page({
  data: {
    totalDraws: 0,
    ssrRate: '0.00',
    guaranteeProgress: 0,
    guaranteeCount: 0,
    guaranteeResetCount: 0,
    recentCards: [],
    newCards: [],
    newCardCount: 0,
    hasRecent: false,
    signed: false,
    freeDraws: 0,
    todayReward: 0
  },

  onLoad() {
    app.loadCollection()
    this.updateStats()
  },

  onShow() {
    this.updateStats()
  },

  goSign() {
    wx.switchTab({ url: '/pages/sign/sign' })
  },

  updateStats() {
    const total = app.globalData.totalDraws
    const ssrCount = app.globalData.drawHistory.filter(c => c.rarity === 'SSR' || c.rarity === 'UR').length
    const ssrRate = total > 0 ? ((ssrCount / total) * 100).toFixed(2) : '0.00'
    const guaranteeCount = app.globalData.starGuaranteeCount || 0
    const guaranteeProgress = Math.min(100, (guaranteeCount / cards.SSR_GUARANTEE) * 100)
    const guaranteeResetCount = Math.floor(guaranteeCount / cards.SSR_GUARANTEE)

    const recentCards = app.globalData.drawHistory.slice(-5).reverse()

    const seen = new Set()
    const newCards = app.globalData.drawHistory.slice(-10).filter(c => {
      if (seen.has(c.id)) return false
      seen.add(c.id)
      return true
    }).slice(-3)

    const signed = this.checkSignedToday()
    const freeDraws = app.globalData.freeDraws || 0
    const signedBanner = signed
      ? (freeDraws > 0 ? freeDraws + '次免费抽卡待使用' : '已领取奖励')
      : ''

    this.setData({
      totalDraws: total,
      ssrRate,
      guaranteeProgress,
      guaranteeCount,
      guaranteeResetCount,
      recentCards,
      newCards,
      newCardCount: newCards.length,
      hasRecent: recentCards.length > 0,
      signed,
      freeDraws,
      todayReward: this.calcTodayReward(),
      signedBanner
    })
  },

  goDraw() {
    wx.switchTab({ url: '/pages/draw/draw' })
  },

  checkSignedToday() {
    const cfg = app.globalData.signIn || {}
    const today = this.getTodayStr()
    return cfg.lastDate === today
  },

  calcTodayReward() {
    const cfg = app.globalData.signIn || {}
    const today = this.getTodayStr()
    if (cfg.lastDate === today) return 0
    const REWARD = [0, 1, 1, 2, 2, 3, 3, 5]
    const cycleStart = this.getCycleStart(today)
    const recentDates = (cfg.signDates || []).filter(d => d >= cycleStart && d <= today)
    const streak = recentDates.length
    return REWARD[streak + 1] || 1
  },

  getTodayStr() {
    const d = new Date()
    return d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0')
  },

  getCycleStart(dateStr) {
    const d = new Date(dateStr.replace(/-/g, '/'))
    const day = d.getDay()
    d.setDate(d.getDate() - (day === 0 ? 6 : day - 1))
    const y = d.getFullYear()
    const m = String(d.getMonth()+1).padStart(2,'0')
    const dd = String(d.getDate()).padStart(2,'0')
    return y + '-' + m + '-' + dd
  }
})
