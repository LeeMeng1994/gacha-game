App({
  globalData: {
    collection: [],
    drawHistory: [],
    totalDraws: 0,
    guaranteeCount: 0,
    starGuaranteeCount: 0,
    freeDraws: 0,
    signIn: null
  },

  saveCollection() {
    const gd = this.globalData
    wx.setStorageSync('gacha_collection', gd.collection)
    wx.setStorageSync('gacha_history', gd.drawHistory)
    wx.setStorageSync('gacha_total', gd.totalDraws)
    wx.setStorageSync('guarantee', gd.guaranteeCount)
    wx.setStorageSync('starGuarantee', gd.starGuaranteeCount)
    wx.setStorageSync('freeDraws', gd.freeDraws || 0)
    wx.setStorageSync('signIn', gd.signIn || null)
  },

  loadCollection() {
    const gd = this.globalData
    gd.collection = wx.getStorageSync('gacha_collection') || []
    gd.drawHistory = wx.getStorageSync('gacha_history') || []
    gd.totalDraws = wx.getStorageSync('gacha_total') || 0
    gd.guaranteeCount = wx.getStorageSync('guarantee') || 0
    gd.starGuaranteeCount = wx.getStorageSync('starGuarantee') || 0
    gd.freeDraws = wx.getStorageSync('freeDraws') || 0
    gd.signIn = wx.getStorageSync('signIn') || null
  },

  addToCollection(card) {
    const exist = this.globalData.collection.find(c => c.id === card.id)
    if (exist) {
      exist.count = (exist.count || 1) + 1
    } else {
      this.globalData.collection.push({ ...card, count: 1 })
    }
    this.saveCollection()
  }
})
