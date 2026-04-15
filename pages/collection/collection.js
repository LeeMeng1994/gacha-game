// 图鉴页面
const app = getApp()
const cards = require('../../data/cards.js')

Page({
  data: {
    filteredCards: [],
    collection: [],
    rarityFilter: 'all',
    typeFilter: 'all',
    hasFiltered: false,
    filteredCount: 0,
    stats: {
      total: 0,
      owned: 0,
      missing: 0,
      ssrOwned: 0,
      srOwned: 0,
      collectRate: '0'
    }
  },

  onLoad() {
    app.loadCollection()
    this.loadData()
  },

  onShow() {
    app.loadCollection()
    this.loadData()
  },

  filterCards() {
    const { allCards, rarityFilter, typeFilter } = this._data
    return allCards.filter(card => {
      const matchRarity = rarityFilter === 'all' || card.rarity === rarityFilter
      const matchType = typeFilter === 'all' || card.type === typeFilter
      return matchRarity && matchType
    })
  },

  loadData() {
    const allCards = cards.getAllCards()
    const collection = app.globalData.collection

    const merged = allCards.map(card => {
      const owned = collection.find(c => c.id === card.id)
      const count = owned ? owned.count : 0
      const typeMap = { role: '👤', weapon: '⚔️', skill: '✨' }
      const typeText = typeMap[card.type] || '?'
      return {
        ...card,
        owned: !!owned,
        count: count,
        hasMultiple: count > 1,
        isOwned: !!owned,
        typeIcon: typeText
      }
    })

    const ssrOwned = collection.filter(c => c.rarity === 'SSR' || c.rarity === 'UR').length
    const srOwned = collection.filter(c => c.rarity === 'SR').length
    const collectRate = allCards.length > 0
      ? ((collection.length / allCards.length) * 100).toFixed(0)
      : '0'

    // 先存 allCards 用于筛选
    this._data = { allCards: merged }

    this.setData({
      allCards: merged,
      filteredCards: merged,
      filteredCount: merged.length,
      hasFiltered: true,
      collection,
      stats: {
        total: allCards.length,
        owned: collection.length,
        missing: allCards.length - collection.length,
        ssrOwned,
        srOwned,
        collectRate
      }
    })
  },

  setRarityFilter(e) {
    const rarity = e.currentTarget.dataset.rarity
    this._data.rarityFilter = rarity
    const filtered = this.filterCards()
    this.setData({ rarityFilter: rarity, filteredCards: filtered, filteredCount: filtered.length, hasFiltered: filtered.length > 0 })
  },

  setTypeFilter(e) {
    const type = e.currentTarget.dataset.type
    this._data.typeFilter = type
    const filtered = this.filterCards()
    this.setData({ typeFilter: type, filteredCards: filtered, filteredCount: filtered.length, hasFiltered: filtered.length > 0 })
  },

  showCardDetail(e) {
    const card = e.currentTarget.dataset.card
    const typeMap = { role: '角色', weapon: '装备', skill: '技能' }
    wx.showModal({
      title: card.name + ' [' + card.rarity + ']',
      content: card.desc + '\n\n类型：' + (typeMap[card.type] || card.type) + (card.owned ? '\n拥有数量：' + card.count : '\n尚未获得'),
      showCancel: false,
      confirmText: '知道了'
    })
  }
})
