// 卡牌数据库
// 稀有度概率（标准十连保底）
// N: 40%, R: 30%, SR: 20%, SSR: 8%, UR: 2%

// 单抽保底：10抽内必出SR
// 星穹保底：90抽内必出SSR

const CARDS = [
  // ==================== 角色系列 ====================
  // N 级（普通）
  { id: 1001, name: '见习骑士', rarity: 'N', type: 'role', series: 'basic', desc: '刚入伍的新手，潜力无限' },
  { id: 1002, name: '森林精灵', rarity: 'N', type: 'role', series: 'basic', desc: '隐居森林的古老种族' },
  { id: 1003, name: '矿工矮人', rarity: 'N', type: 'role', series: 'basic', desc: '精通锻造技艺' },
  { id: 1004, name: '流浪诗人', rarity: 'N', type: 'role', series: 'basic', desc: '吟游四方，记录传说' },
  { id: 1005, name: '草帽海贼', rarity: 'N', type: 'role', series: 'basic', desc: '梦想成为海贼王的男人' },

  // R 级（稀有）
  { id: 2001, name: '白银剑士', rarity: 'R', type: 'role', series: 'knight', desc: '守护王国的忠诚剑客' },
  { id: 2002, name: '森林游侠', rarity: 'R', type: 'role', series: 'knight', desc: '箭无虚发的森林守护者' },
  { id: 2003, name: '火焰法师', rarity: 'R', type: 'role', series: 'knight', desc: '操控烈焰的法师' },
  { id: 2004, name: '冰霜术士', rarity: 'R', type: 'role', series: 'knight', desc: '冰系魔法的掌控者' },
  { id: 2005, name: '暗影刺客', rarity: 'R', type: 'role', series: 'knight', desc: '来无影去无踪' },
  { id: 2006, name: '圣光牧师', rarity: 'R', type: 'role', series: 'knight', desc: '神圣之力的代言人' },

  // SR 级（超稀有）
  { id: 3001, name: '龙裔骑士', rarity: 'SR', type: 'role', series: 'legend', desc: '拥有龙之血脉的战士' },
  { id: 3002, name: '月光精灵', rarity: 'SR', type: 'role', series: 'legend', desc: '银月之力的传承者' },
  { id: 3003, name: '星辰法师', rarity: 'SR', type: 'role', series: 'legend', desc: '掌握星象魔法的智者' },
  { id: 3004, name: '暗夜领主', rarity: 'SR', type: 'role', series: 'legend', desc: '黑暗世界的统治者' },
  { id: 3005, name: '圣殿骑士', rarity: 'SR', type: 'role', series: 'legend', desc: '圣殿的守护者' },

  // SSR 级（超稀有）
  { id: 4001, name: '龙神后裔', rarity: 'SSR', type: 'role', series: 'myth', desc: '远古龙神的血脉传承' },
  { id: 4002, name: '永恒女王', rarity: 'SSR', type: 'role', series: 'myth', desc: '统治永恒领域的女王' },
  { id: 4003, name: '深渊之主', rarity: 'SSR', type: 'role', series: 'myth', desc: '来自深渊的恐怖存在' },

  // UR 级（终极稀有）
  { id: 5001, name: '创世神使', rarity: 'UR', type: 'role', series: 'ultimate', desc: '开创世界的至高神使' },
  { id: 5002, name: '时空管理者', rarity: 'UR', type: 'role', series: 'ultimate', desc: '掌管时空秩序的存在' },

  // ==================== 装备系列 ====================
  // N 级
  { id: 1006, name: '木剑', rarity: 'N', type: 'weapon', series: 'weapon', desc: '最基础的武器' },
  { id: 1007, name: '布衣', rarity: 'N', type: 'weapon', series: 'weapon', desc: '简单的防护装备' },
  { id: 1008, name: '铁戒指', rarity: 'N', type: 'weapon', series: 'weapon', desc: '增加少量生命值' },

  // R 级
  { id: 2007, name: '精钢长剑', rarity: 'R', type: 'weapon', series: 'weapon', desc: '锋利耐用的精钢武器' },
  { id: 2008, name: '魔法法杖', rarity: 'R', type: 'weapon', series: 'weapon', desc: '增幅魔法伤害' },
  { id: 2009, name: '皮甲套装', rarity: 'R', type: 'weapon', series: 'weapon', desc: '轻便且有效的防护' },
  { id: 2010, name: '魔法戒指', rarity: 'R', type: 'weapon', series: 'weapon', desc: '增强魔力回复' },

  // SR 级
  { id: 3006, name: '龙鳞长剑', rarity: 'SR', type: 'weapon', series: 'weapon', desc: '由龙鳞锻造的神器' },
  { id: 3007, name: '圣者之袍', rarity: 'SR', type: 'weapon', series: 'weapon', desc: '蕴含神圣之力' },
  { id: 3008, name: '月华项链', rarity: 'SR', type: 'weapon', series: 'weapon', desc: '月光凝聚的结晶' },

  // SSR 级
  { id: 4004, name: '永劫之剑', rarity: 'SSR', type: 'weapon', series: 'weapon', desc: '传说中永不磨损的神剑' },
  { id: 4005, name: '星辉战甲', rarity: 'SSR', type: 'weapon', series: 'weapon', desc: '以星辰之力铸成' },

  // UR 级
  { id: 5003, name: '混沌本源', rarity: 'UR', type: 'weapon', series: 'weapon', desc: '混沌初开时的原初之力' },

  // ==================== 技能系列 ====================
  // N 级
  { id: 1009, name: '普通攻击', rarity: 'N', type: 'skill', series: 'skill', desc: '基础的攻击技能' },
  { id: 1010, name: '防御姿态', rarity: 'N', type: 'skill', series: 'skill', desc: '减少受到的伤害' },

  // R 级
  { id: 2011, name: '火焰冲击', rarity: 'R', type: 'skill', series: 'skill', desc: '释放一团火焰攻击' },
  { id: 2012, name: '治疗术', rarity: 'R', type: 'skill', series: 'skill', desc: '恢复友方生命值' },
  { id: 2013, name: '疾风步', rarity: 'R', type: 'skill', series: 'skill', desc: '大幅提升移动速度' },

  // SR 级
  { id: 3009, name: '龙息', rarity: 'SR', type: 'skill', series: 'skill', desc: '召唤巨龙吐息' },
  { id: 3010, name: '神圣审判', rarity: 'SR', type: 'skill', series: 'skill', desc: '神圣力量的终极制裁' },

  // SSR 级
  { id: 4006, name: '时空裂隙', rarity: 'SSR', type: 'skill', series: 'skill', desc: '撕裂空间制造裂隙' },
  { id: 4007, name: '元素风暴', rarity: 'SSR', type: 'skill', series: 'skill', desc: '召唤元素之力形成风暴' },

  // UR 级
  { id: 5004, name: '创世之书', rarity: 'UR', type: 'skill', series: 'skill', desc: '记载创世奥秘的禁书' },
]

// 稀有度权重配置
const RARITY_RATES = {
  N:  40,
  R:  30,
  SR: 20,
  SSR: 8,
  UR: 2
}

// 保底计数器（SSR保底90抽）
const SSR_GUARANTEE = 90
// SR保底（10抽内必出SR）
const SR_GUARANTEE = 10

// 根据权重随机获取一张卡
function drawOne(srGuaranteeCount = 0, ssrGuaranteeCount = 0) {
  let roll = Math.random() * 100

  // SSR保底
  if (ssrGuaranteeCount >= SSR_GUARANTEE - 1) {
    return drawByRarity('SSR')
  }

  // SR保底（10连保底）
  if (srGuaranteeCount >= SR_GUARANTEE - 1) {
    return drawByRarity('SR')
  }

  // 普通概率抽取
  if (roll < RARITY_RATES.UR) {
    return drawByRarity('UR')
  } else if (roll < RARITY_RATES.UR + RARITY_RATES.SSR) {
    return drawByRarity('SSR')
  } else if (roll < RARITY_RATES.UR + RARITY_RATES.SSR + RARITY_RATES.SR) {
    return drawByRarity('SR')
  } else if (roll < RARITY_RATES.UR + RARITY_RATES.SSR + RARITY_RATES.SR + RARITY_RATES.R) {
    return drawByRarity('R')
  } else {
    return drawByRarity('N')
  }
}

// 在指定稀有度中随机抽取
function drawByRarity(rarity) {
  const pool = CARDS.filter(c => c.rarity === rarity)
  if (pool.length === 0) return null
  const card = pool[Math.floor(Math.random() * pool.length)]
  return { ...card, uid: Date.now() + Math.random() }
}

// 十连抽（保底机制）
function drawTen(srGuaranteeCount = 0, ssrGuaranteeCount = 0) {
  const results = []
  let newSrCount = srGuaranteeCount
  let newSsrCount = ssrGuaranteeCount

  for (let i = 0; i < 10; i++) {
    newSrCount++
    newSsrCount++

    const card = drawOne(newSrCount, newSsrCount)

    // 抽到SR/SSR时重置对应保底
    if (card.rarity === 'SR') newSrCount = 0
    if (card.rarity === 'SSR') newSsrCount = 0
    if (card.rarity === 'UR') newSsrCount = 0

    results.push(card)
  }

  return { cards: results, newSrCount, newSsrCount }
}

// 根据ID获取卡牌信息
function getCard(id) {
  return CARDS.find(c => c.id === id)
}

// 获取图鉴中所有卡牌
function getAllCards() {
  return CARDS
}

// 获取指定稀有度的所有卡牌
function getByRarity(rarity) {
  return CARDS.filter(c => c.rarity === rarity)
}

module.exports = {
  CARDS,
  RARITY_RATES,
  drawOne,
  drawTen,
  drawByRarity,
  getCard,
  getAllCards,
  getByRarity,
  SSR_GUARANTEE,
  SR_GUARANTEE
}
