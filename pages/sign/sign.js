// 签到页面
const app = getApp()

const REWARD_MAP = { 1: 1, 2: 1, 3: 2, 4: 2, 5: 3, 6: 3, 7: 5 }

// 获取今天日期字符串 YYYY-MM-DD
function todayStr() {
  const d = new Date()
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return y + '-' + m + '-' + day
}

// 获取本周一日期字符串
function mondayStr() {
  const d = new Date()
  const day = d.getDay() // 0=周日
  const diff = day === 0 ? -6 : 1 - day
  d.setDate(d.getDate() + diff)
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const dd = String(d.getDate()).padStart(2, '0')
  return y + '-' + m + '-' + dd
}

// 计算本周7天日历数据
function buildWeekDays() {
  const today = todayStr()
  const monday = mondayStr()
  const cfg = app.globalData.signIn || {}
  const signDates = cfg.signDates || []
  const mondayDate = new Date(monday.replace(/-/g, '/'))

  const weekDays = []
  for (let i = 0; i < 7; i++) {
    const dd = new Date(mondayDate)
    dd.setDate(mondayDate.getDate() + i)
    const y = dd.getFullYear()
    const m = String(dd.getMonth() + 1).padStart(2, '0')
    const dstr = String(dd.getDate()).padStart(2, '0')
    const dateStr = y + '-' + m + '-' + dstr
    weekDays.push({
      dateStr,
      isSigned: signDates.includes(dateStr),
      isToday: dateStr === today,
      isFuture: dateStr > today,
      reward: REWARD_MAP[i + 1] || 0,
      day: ['一', '二', '三', '四', '五', '六', '日'][i],
      showNum: i >= 5,
      canShowDayNum: !signDates.includes(dateStr) && i >= 5,
      rewardText: (REWARD_MAP[i + 1] || 0) > 0 ? '+' + (REWARD_MAP[i + 1] || 0) + '抽' : ''
    })
  }
  return weekDays
}

// 计算当前周期已签天数
function calcStreak() {
  const cfg = app.globalData.signIn || {}
  const today = todayStr()
  const monday = mondayStr()
  const dates = (cfg.signDates || []).filter(d => d >= monday && d <= today)
  return dates.length
}

Page({
  data: {
    signed: false,
    streak: 0,
    hasStreak: false,
    totalReward: 0,
    todayReward: 0,
    showReward: false,
    rewardText: '',
    weekDays: [],
    totalDays: 0,
    freeDraws: 0,
    ruleList: [
      '每周一为签到周期起点，共7天',
      '每天签到可获得1~5次免费抽卡',
      '签到周期结束后重置进度',
      '免费抽卡次数可在抽卡页使用',
      '累计签到天数越多奖励越丰厚'
    ]
  },

  onLoad() {
    app.loadCollection()
    this.refresh()
  },

  onShow() {
    this.refresh()
  },

  refresh() {
    const cfg = app.globalData.signIn || {}
    const today = todayStr()
    const signed = cfg.lastDate === today
    const streak = calcStreak()
    const todayReward = REWARD_MAP[signed ? streak : streak + 1] || 1

    this.setData({
      signed,
      streak,
      hasStreak: streak > 0,
      totalReward: cfg.totalReward || 0,
      todayReward,
      showReward: false,
      weekDays: buildWeekDays(),
      totalDays: cfg.totalStreak || 0,
      freeDraws: app.globalData.freeDraws || 0
    })
  },

  doSign() {
    if (this.data.signed) return
    const today = todayStr()
    const cfg = app.globalData.signIn || {}
    const signDates = cfg.signDates || []

    // 防重复签到
    if (signDates[signDates.length - 1] === today) {
      this.setData({ signed: true })
      return
    }

    signDates.push(today)
    const streak = calcStreak() + 1
    const reward = REWARD_MAP[streak] || 1

    app.globalData.signIn = {
      lastDate: today,
      signDates,
      totalReward: (cfg.totalReward || 0) + reward,
      totalStreak: (cfg.totalStreak || 0) + 1
    }
    app.globalData.freeDraws = (app.globalData.freeDraws || 0) + reward
    app.saveCollection()

    this.setData({
      signed: true,
      streak,
      hasStreak: streak > 0,
      totalReward: app.globalData.signIn.totalReward,
      todayReward: reward,
      showReward: true,
      rewardText: '+' + reward + '次免费抽卡',
      weekDays: buildWeekDays(),
      totalDays: app.globalData.signIn.totalStreak,
      freeDraws: app.globalData.freeDraws
    })
  },

  useReward() {
    this.setData({ showReward: false })
    wx.switchTab({ url: '/pages/draw/draw' })
  }
})
