import type { GrammarChapter } from './types';

export const GRAMMAR_CHAPTERS: GrammarChapter[] = [
  {
    id: 'grammar-01',
    number: '第 01 讲',
    title: '冠词体系全解（定冠词 · 不定冠词 · 部分冠词 · 缩合与零冠词）',
    subtitle: '第13课《Le client est roi !》核心 + Grammaire progressive 拓展 + 基础必补',
    lessons: '第13课 (p.6) / 第14课 (p.16–17) / Mémento p.136',
    examTypes: ['四、冠词填空 (10×1=10分)', '一、单选 (15×1=15分)'],
    overview:
      '第4大题“冠词填空”单独占10分且明确聚焦第13课。考试不仅考餐厅点餐中的三类冠词基本分工，更高频考察“否定降级为 de”、“数量副词/量词后用 de”、“être 后否定不降级”、“ne...que 限定不降级”以及第13–14课常见食材的阴阳性。',
    quickTakeaways: [
      {
        id: 'g1-q1',
        tag: '三类冠词分工',
        memoryLine: '总称/特指/喜好用定冠词；可数单个用不定冠词；不可数一部分用部分冠词。',
        formula: 'le / un / du',
        targetId: 'g1-s1',
      },
      {
        id: 'g1-q2',
        tag: '四大降级变 de',
        memoryLine: '否定零数量、数量词/量词后、复数前置形容词前、ni...ni 零数量，一律改 de / d’。',
        formula: '→ de / d’',
        targetId: 'g1-s2',
      },
      {
        id: 'g1-q3',
        tag: '四大绝对不变',
        memoryLine: 'être 否定、对比否定、定冠词否定、限定 ne...que，冠词绝对保持原形不变 de。',
        formula: '≠ de',
        targetId: 'g1-s2',
      },
      {
        id: 'g1-q4',
        tag: '缩合与零冠词',
        memoryLine: 'à/de 遇 le/les 缩合为 au/aux/du/des；表职业、en/sans 短语与固定搭配常用零冠词。',
        formula: 'au / aux / du / des',
        targetId: 'g1-ext',
      },
    ],
    sections: [
      {
        id: 'g1-s1',
        title: '一、三类核心冠词的本质分工',
        badge: '第13课核心',
        ruleItems: [
          {
            id: 'g1-s1-r1',
            tag: '定冠词',
            tone: 'core',
            summary: '表总称、特指或喜好对象',
            formula: 'le / la / l’ / les',
            detail:
              '① 表示某一类人或事物的总称，尤与 aimer, adorer, préférer, détester 等情感动词连用；② 指前文已提及、双方已知或有明确限定成分特指的事物。',
            quickExample: 'J’aime le poisson. / C’est le restaurant de Fernand.',
          },
          {
            id: 'g1-s1-r2',
            tag: '不定冠词',
            tone: 'core',
            summary: '表可数人或事物中的一个 / 若干个',
            formula: 'un / une / des',
            detail:
              '表示同类可数人或事物中的一个或若干个，强调数量“一个 / 一份 / 一整条”（如点一整份牛排或一整条鱼，而非泛泛取用一部分食材）。',
            quickExample: 'une entrecôte（一块牛排）/ un poisson（一整条鱼）',
          },
          {
            id: 'g1-s1-r3',
            tag: '部分冠词',
            tone: 'core',
            summary: '表不可数名词或抽象概念的一部分',
            formula: 'du / de la / de l’ / des',
            detail:
              '表示不可数名词或无法/无需计数的事物的一部分（“一些、若干”），常用于饮食食材、天气现象以及抽象品质。',
            quickExample: 'du poisson, de la viande, de l’eau / du soleil, du vent, de la patience, du courage',
          },
        ],
        tables: [
          {
            caption: '三类冠词形式与用法速查矩阵',
            headers: ['冠词类型', '阳性单数', '阴性单数', '元音/哑音h开头单数', '复数', '核心语义'],
            rows: [
              ['定冠词 (défini)', 'le', 'la', 'l’', 'les', '总称 / 特指 / 喜好对象'],
              ['不定冠词 (indéfini)', 'un', 'une', 'un / une', 'des', '可数单个（一份/一条）'],
              ['部分冠词 (partitif)', 'du', 'de la', 'de l’', 'des', '不可数部分（食物/抽象/天气）'],
            ],
          },
          {
            caption: '第13–14课高频易错食材与餐桌名词阴阳性表',
            headers: ['阳性单数 (le / un / du)', '阴性单数 (la / une / de la)', '元音/哑音h (l’ / de l’)', '特殊复数与嘘音 h'],
            rows: [
              ['le poisson（鱼肉）', 'la viande（肉）', 'l’eau (f.)（水）', 'les légumes (m.pl.) 蔬菜'],
              ['le pain（面包）', 'l’entrecôte (f.)（牛排骨肉）', 'l’huile (f.)（油）', 'les pâtes (f.pl.) 面条'],
              ['le fromage（奶酪）', 'la salade（生菜/沙拉）', 'l’œuf (m.)（鸡蛋，复数 œufs）', 'les frites (f.pl.) 炸薯条'],
              ['le beurre（黄油）', 'la crème（奶油）', 'l’oignon (m.)（洋葱）', 'les haricots verts (m.pl.) 嘘音h，不省音'],
              ['le poulet / le veau / le bœuf', 'la soupe（汤）/ la bière（啤酒）', 'l’eau plate / gazeuse（静水/气泡水）', 'les œufs [lezø]（复数联诵）'],
              ['le dessert / le sucre / le sel', 'la farine（面粉）/ la confiture（果酱）', 'l’agneau (m.) / l’orange (f.)', 'les fruits (m.pl.) 水果'],
            ],
          },
        ],
        examples: [
          {
            fr: 'J’aime le poisson, mais aujourd’hui je prends du poulet et de la salade.',
            zh: '我喜欢鱼（总称用定冠词），但今天我点一些鸡肉和沙拉（消费一部分用部分冠词）。',
          },
          {
            fr: 'Apporte le poisson au client !（课本 p.6）',
            zh: '把那条鱼端给客人！（指前文客人已经点了的那份鱼，特指用 le）',
          },
          {
            fr: 'Donnez-moi une entrecôte bleue et une bouteille d’eau minérale.',
            zh: '请给我一份三分熟牛排和一瓶矿泉水。（可数单个/容器用不定冠词）',
          },
          {
            fr: 'Elle a de la patience et du courage.（Grammaire progressive p.80）',
            zh: '她有耐心和勇气。（抽象不可数品质用部分冠词）',
          },
        ],
      },
      {
        id: 'g1-s2',
        title: '二、四大 “de / d’” 降级规则 vs 四大“不变冠词”铁律',
        badge: '考场高危区',
        ruleItems: [
          {
            id: 'g1-s2-r1',
            tag: '降级规则 1',
            tone: 'rule',
            summary: '否定表示“一个/一点也没有（零数量）” → 直接宾语前不定/部分冠词改 de / d’',
            formula: 'ne...pas + de / d’ + N',
            detail:
              '所谓**“零数量”**，是指否定后动作所涉及的对象数量彻底归零（“一点也不吃、一个也没有”）。此时直接宾语前的不定冠词（un, une, des）与部分冠词（du, de la, de l’, des）一律变为 **de / d’**。反过来，若是否定身份/属性（être 后）、对比否定（不是 A 而是 B）或表达喜好（定冠词），都不属于零数量，冠词不变。',
            quickExample: 'Je ne mange pas de pain. / Il n’y a pas d’œufs.',
          },
          {
            id: 'g1-s2-r2',
            tag: '降级规则 2',
            tone: 'rule',
            summary: '数量副词、容器或计量名词之后只用 de / d’',
            formula: '数量词 / 容器 + de / d’ + N',
            detail:
              '数量副词（un peu, beaucoup, assez, peu, trop, pas mal, combien）以及容器/计量名词（un kilo, une bouteille, un paquet, un morceau）之后，只用 **de / d’**，绝不能再用 du / de la / des。特别注意 **haricots** 为嘘音 h，不省音，应写作 **beaucoup de haricots**。',
            quickExample: 'un kilo de pommes / beaucoup de viande / beaucoup de haricots',
          },
          {
            id: 'g1-s2-r3',
            tag: '降级规则 3',
            tone: 'rule',
            summary: '复数名词前有前置品质形容词 → des 常变为 de',
            formula: 'de + 形容词 + 复数名词',
            detail:
              '当复数名词前面直接紧跟前置品质形容词时，复数不定冠词 **des** 常降级变为 **de**（课本练习册 p.5 Ex 10）。',
            quickExample: 'de beaux légumes / de bons fruits',
          },
          {
            id: 'g1-s2-r4',
            tag: '降级规则 4',
            tone: 'rule',
            summary: '并列否定 ni...ni 表零数量 → 省略冠词',
            formula: 'ne... ni N1 ni N2',
            detail:
              '并列否定 **ni... ni...** 中表示零数量时，省略冠词（或理解为 de 合并），如 Ne mangez pas de pain, ni de fromage.（课本 p.16 Ex 4）。注意：若为定冠词类指（表达喜好），则保留定冠词，如 Je n’aime ni le thé ni le café。',
            quickExample: 'Ne mangez pas de pain, ni de fromage.',
          },
          {
            id: 'g1-s2-r5',
            tag: '不变铁律 1',
            tone: 'warning',
            summary: 'être（含 c’est / ce sont）的否定句 → 冠词绝对不变',
            formula: 'Ce n’est pas + un / du',
            detail:
              '动词 **être**（包括 c’est / ce sont）引导的是属性或身份判断而非数量归零，因此否定句中表语前的不定冠词/部分冠词**不变 de**。',
            quickExample: 'Ce n’est pas un roman. / Ce n’est pas de la viande.',
          },
          {
            id: 'g1-s2-r6',
            tag: '不变铁律 2',
            tone: 'warning',
            summary: '对比否定（不是 A 而是 B）→ 冠词不变',
            formula: 'pas + du A, mais + du B',
            detail:
              '对比否定强调选择或排除对象（“不是 A，而是 B”），并非否定数量本身，因此不定冠词和部分冠词**不变 de**（Mémento p.136）。',
            quickExample: 'Ce n’est pas de la bière que je veux, mais de l’eau.',
          },
          {
            id: 'g1-s2-r7',
            tag: '不变铁律 3',
            tone: 'warning',
            summary: '否定句中的定冠词 → 永远不变 de',
            formula: 'ne + aimer + pas + le/la/les',
            detail:
              '定冠词（尤见于 aimer / préférer / détester 后）表达对某类事物的整体喜好，不表示零数量，否定句中**永远保持 le / la / l’ / les**。',
            quickExample: 'Je n’aime pas le poisson.',
          },
          {
            id: 'g1-s2-r8',
            tag: '不变铁律 4',
            tone: 'warning',
            summary: '限制短语 ne...que（仅仅/只）→ 语义肯定，不变 de',
            formula: 'ne... que + un / du / des',
            detail:
              '限制结构 **ne... que**（“仅仅、只”）等价于 seulement，不是真正否定，名词前的部分冠词/不定冠词**保持原形不变 de**。',
            quickExample: 'Je ne bois que du cidre. / Elle ne mange que des légumes.',
          },
        ],
        examples: [
          {
            fr: '– Vous voulez du vin ? – Non merci, je ne bois pas de vin.',
            zh: '——您要葡萄酒吗？——不用了谢谢，我不喝葡萄酒。（零数量，du → de）',
          },
          {
            fr: 'Je n’aime pas beaucoup le poisson. Vous avez de la viande ?（课本 p.6）',
            zh: '我不太喜欢鱼。（aimer 后用定冠词，否定不变）你们有肉吗？',
          },
          {
            fr: 'Ne prends pas de bœuf, prends du veau.（练习册 p.9）',
            zh: '别买牛肉，买点小牛肉。',
          },
          {
            fr: 'Ce n’est pas du fromage, c’est du plâtre ! / Moi, je ne mange que des fruits.',
            zh: '这不是奶酪，这是石膏！（être 后不变）我只吃水果。（ne...que 后不变）',
          },
        ],
      },
    ],
    extendedFoundations: {
      id: 'g1-ext',
      title: '【基础必补】缩合冠词（au / aux / du / des）与零冠词场景',
      ruleItems: [
        {
          id: 'g1-ext-r1',
          tag: 'à 缩合',
          tone: 'core',
          summary: 'à + le → au；à + les → aux（à la / à l’ 不缩合）',
          formula: 'à + le = au / à + les = aux',
          detail:
            '介词 **à** 与定冠词相遇时，仅阳性单数与复数缩合：**à + le → au**（au restaurant, au bureau, au marché, au café）；**à + les → aux**（aux toilettes, aux clients, aux États-Unis）。**à + la** 与 **à + l’** 不缩合。',
        },
        {
          id: 'g1-ext-r2',
          tag: 'de 缩合',
          tone: 'core',
          summary: 'de + le → du；de + les → des（de la / de l’ 不缩合）',
          formula: 'de + le = du / de + les = des',
          detail:
            '介词 **de** 与定冠词相遇时：**de + le → du**（le plat du jour, à côté du bureau, le prix du kilo）；**de + les → des**（en face des toilettes, les affaires des collègues）。**de + la** 与 **de + l’** 不缩合。',
        },
        {
          id: 'g1-ext-r3',
          tag: '零冠词',
          tone: 'exception',
          summary: '表职业身份、en/sans 短语与固定动词短语不用冠词',
          formula: 'être + 职业 / en + N / sans + N',
          detail:
            '零冠词四大高频考点：① 表职业、身份、国籍的词直接作 être 表语时不用冠词：Il est serveur / cuisinier / étudiant.（但有修饰语或用 C’est 时要加：C’est un bon serveur.）；② 介词 **en** + 材质/交通/穿戴/季节（en jeans, en métro, en hiver）；③ 介词 **sans** + 抽象或泛指单数名词（sans sucre, sans ascenseur, sans erreur）；④ 日常固定短语（avoir faim/soif/besoin de, faire du sport/le marché）。',
        },
      ],
      examples: [
        {
          fr: 'Je travaille comme serveur, pas comme cuisinier. (课本 p.2)',
          zh: '我是当服务员，不是当厨师。（comme + 职业名词作身份状语时常用零冠词）',
        },
        {
          fr: 'Le bureau 407 est en face des toilettes, à côté du local de la photocopie.',
          zh: '407 办公室在卫生间对面，复印室旁边。（des = de+les；du = de+le）',
        },
        {
          fr: 'Il prend un café sans sucre et sort en costume.',
          zh: '他喝一杯不加糖的咖啡，穿着西装出门。',
        },
      ],
    },
    pitfalls: [
      {
        wrong: 'Je mange la viande et les pâtes ce soir.',
        right: 'Je mange de la viande et des pâtes ce soir.',
        reason: 'manger / prendre / boire 表示进食部分数量，必须用部分冠词，不能受汉语“吃肉”影响用定冠词（Grammaire progressive p.80）。',
      },
      {
        wrong: 'Beaucoup des étudiants / Il y a beaucoup de l’eau.',
        right: 'Beaucoup d’étudiants / Il y a beaucoup d’eau.',
        reason: '数量副词 beaucoup / un peu / assez / trop 后直接加 de/d’，绝不能保留定冠词或部分冠词（课本 p.17 明确警示）。',
      },
      {
        wrong: 'Je n’aime pas de fromage. / Je ne bois que de vin.',
        right: 'Je n’aime pas le fromage. / Je ne bois que du vin.',
        reason: 'aimer 表喜好用定冠词，否定不变成 de；ne...que 表“仅仅”，语义肯定，不降级为 de。',
      },
      {
        wrong: 'Elle prépare de la légume / du viande.',
        right: 'Elle prépare des légumes / de la viande.',
        reason: 'légume 为阳性（通常用复数 des légumes）；viande 为阴性（de la viande）。',
      },
    ],
    linkedTopicIds: ['topic-01', 'topic-02'],
  },
  {
    id: 'grammar-02',
    number: '第 02 讲',
    title: '数量表达、量词容器与频率表达',
    subtitle: '第13课 (p.7) & 第14课《Faisons le marché》(p.16–17) + 基础拓展',
    lessons: '第13课 (p.7) / 第14课 (p.16–17)',
    examTypes: ['一、单选 (15×1=15分)', '四、冠词填空 (10×1=10分)', '二、选词填空'],
    overview:
      '第14课重点围绕市场采购展开，考察如何对数量提问、用不定数量形容词与数量副词、用具体量词容器限制物质名词、表达单位价格以及描述动作发生的频率。',
    quickTakeaways: [
      {
        id: 'g2-q1',
        tag: '数量提问',
        memoryLine: 'Combien de/d’ 后可数用复数、不可数用单数；省略名词用代词 en。',
        formula: 'Combien de/d’ + N',
        targetId: 'g2-s1',
      },
      {
        id: 'g2-q2',
        tag: '加不加 de',
        memoryLine: '数量副词、量词容器、约数必加 de/d’；quelques / plusieurs / certains 不加 de。',
        formula: 'beaucoup de ≠ quelques',
        targetId: 'g2-s1',
      },
      {
        id: 'g2-q3',
        tag: '单价与频率',
        memoryLine: '单位价格前用定冠词 le/la（不用 par）；频率用 fois par / sur / tous les 三套句式。',
        formula: '5 € le kilo / 2 fois par',
        targetId: 'g2-s2',
      },
      {
        id: 'g2-q4',
        tag: '特例与 demi',
        memoryLine: 'bien des / la plupart des / encore du 留冠词；demi 前不变后配合。',
        formula: 'la plupart des / demi-',
        targetId: 'g2-ext',
      },
    ],
    sections: [
      {
        id: 'g2-s1',
        title: '一、数量提问与四级数量表达',
        badge: '第14课核心',
        ruleItems: [
          {
            id: 'g2-s1-r1',
            tag: '数量提问',
            tone: 'core',
            summary: 'Combien de/d’ 接可数复数或不可数单数；省名词用 en',
            formula: 'Combien de/d’ + N',
            detail:
              '提问数量用 **Combien de / d’ + 名词**：① 修饰可数名词时，名词**永远用复数**；② 修饰不可数名词时，用单数。问数量且动词前省去名词时，必须用副代词 **en** 替代该名词。',
            quickExample: 'Combien d’œufs voulez-vous ? / Vous en voulez combien ? → J’en veux deux kilos.',
          },
          {
            id: 'g2-s1-r2',
            tag: '不加 de 的数量形容词',
            tone: 'warning',
            summary: 'quelques / plusieurs / certains 直接接复数名词，不加 de',
            formula: 'quelques + N(pl.)',
            detail:
              '不定数量形容词（**quelques** 几个、**plusieurs** 好几个、**certain(e)s** 某些）本身就是限定词，直接修饰可数复数名词，中间**严禁加 de**。',
            quickExample: 'quelques oranges / plusieurs jours / certains employés',
          },
          {
            id: 'g2-s1-r3',
            tag: '必加 de 的数量副词',
            tone: 'rule',
            summary: '所有常规数量副词短语后一律加 de / d’（禁带冠词）',
            formula: '副词 + de / d’ + N',
            detail:
              '常见高频数量副词短语：un peu de, peu de, assez de, pas assez de, beaucoup de, pas beaucoup de, trop de, pas mal de（口语“不少”）, pas de（零数量）, plus de, moins de。后方名词前不能出现 du/de la/des/les。',
            quickExample: 'un peu de pain / pas mal de travail / trop de bruit',
          },
          {
            id: 'g2-s1-r4',
            tag: '精确量词与容器',
            tone: 'rule',
            summary: '称量 / 容器 / 形状 / 约数名词后接 de / d’ + 无冠词名词',
            formula: '量词 + de / d’ + N',
            detail:
              '第14课高频量词清单：250 grammes de beurre, un kilo de farine, un demi-litre de lait, une boîte de haricots, une bouteille d’eau, un paquet de café, un pot de crème, une plaquette de beurre, une plaque de chocolat, trois rondelles de citron, cinq tranches de jambon, une douzaine d’œufs, une vingtaine de kilos。',
          },
        ],
        tables: [
          {
            caption: '“量词/数量词 + de” 与 “不确定形容词” 结构对照表',
            headers: ['类别', '结构公式', '高频例词', '常见陷阱'],
            rows: [
              ['数量副词', '副词 + de / d’ + 名词', 'un peu de pain, assez de sucre, beaucoup d’eau, trop de bruit', '后方严禁出现 du/de la/des/les'],
              ['计量/容器/形状', 'un(e)/数词 + 量词 + de + 名词', 'une bouteille de vin, un paquet de thé, une tranche de jambon', 'de 后名词不带冠词'],
              ['约数阴性名词', 'une douzaine / vingtaine / trentaine + de', 'une douzaine d’œufs, une vingtaine de kilos', '前有 une，后接 de + 复数'],
              ['数量形容词', '形容词 + 复数名词（无 de）', 'quelques tomates, plusieurs collègues, certains plats', '不可写成 quelques de tomates'],
            ],
          },
        ],
        examples: [
          {
            fr: 'Il me faut une douzaine d’œufs, un pot de crème et deux plaquettes de beurre.',
            zh: '我需要一打鸡蛋、一罐奶油和两盒黄油。（练习册 p.7–8）',
          },
          {
            fr: 'Voilà dix boîtes de biscuits. Vous en avez trop ? – Oui, je n’en veux que deux.',
            zh: '这是十盒饼干。您嫌太多了吗？——是的，我只要两盒。（课本 p.16 Ex 5）',
          },
          {
            fr: 'Vous avez quelques pommes et beaucoup de haricots verts ?',
            zh: '您有一些苹果和很多四季豆吗？（haricots 嘘音 h 用 de，不用 d’）',
          },
        ],
      },
      {
        id: 'g2-s2',
        title: '二、单位价格与频率表达法',
        badge: '第13–14课考点',
        ruleItems: [
          {
            id: 'g2-s2-r1',
            tag: '单位价格',
            tone: 'core',
            summary: '“多少钱一公斤/一打”用定冠词 le / la / l’，不用 par',
            formula: '价格 + le / la + 单位',
            detail:
              '表示“多少钱一公斤 / 一打 / 一瓶”等单位价格时，法语在单位名词前用**定冠词**（le / la / l’），不能套用英语习惯写 par 或 à。',
            quickExample: '5 euros le kilo / 1 euro 80 la douzaine',
          },
          {
            id: 'g2-s2-r2',
            tag: '频率提问',
            tone: 'core',
            summary: '提问“多久一次”用 Combien de fois 或 Tous les combien',
            formula: 'Combien de fois par... ?',
            detail:
              '对频率提问有两种常见表达：**Combien de fois (par semaine / par mois) ?**（每周/每月几次？）或 **Tous les combien ?**（多久一次？）。',
          },
          {
            id: 'g2-s2-r3',
            tag: '频率三套句式',
            tone: 'rule',
            summary: '① 数词+fois par+单数；② un jour sur deux；③ tous les+复数 / chaque+单数',
            formula: 'par / sur / tous les',
            detail:
              '三套核心句式：① **数词 + fois + par + 单数时间单位**（une fois par semaine, trois fois par mois, deux fois par an）；② **间隔比例**：un jour sur deux（每两天一次/隔天一次）；③ **tous les / toutes les + 复数时间单位**（tous les jours 每天，toutes les semaines 每周，tous les deux jours 每隔一天）或 **chaque + 单数名词**（chaque jour, chaque matin）。',
          },
        ],
        examples: [
          {
            fr: 'Les pommes coûtent 0,80 euro le kilo et les œufs sont à 1,80 euro la douzaine.',
            zh: '苹果每公斤0.8欧元，鸡蛋每打1.8欧元。',
          },
          {
            fr: '– Tu manges du poisson combien de fois ? – J’en mange deux fois par semaine.',
            zh: '——你多久吃一次鱼？——我每周吃两次。',
          },
          {
            fr: 'Elle va au marché un jour sur deux, mais il n’y en a pas le lundi.',
            zh: '她隔天去一次菜市场，但周一不开市。（le + 星期几 = 每逢星期……）',
          },
        ],
      },
    ],
    extendedFoundations: {
      id: 'g2-ext',
      title: '【基础必补】特例“bien des / la plupart des”与“demi-”连词符用法',
      ruleItems: [
        {
          id: 'g2-ext-r1',
          tag: '留冠词三特例',
          tone: 'exception',
          summary: 'bien des / la plupart de+定冠词 / encore du 保留冠词',
          formula: 'bien des / la plupart des',
          detail:
            '虽然绝大多数数量副词后只接 de（beaucoup de, peu de），但有三个经典例外必须保留定冠词缩合 des / de la / du：**bien des**（许多）、**la plupart de + 定冠词**（绝大多数：la plupart des Français）、**encore de/du/des**（还有些）。',
        },
        {
          id: 'g2-ext-r2',
          tag: 'demi 前后配合',
          tone: 'warning',
          summary: 'demi 放名词前加连字符不变；放阴性名词后通过 et 连接需配合',
          formula: 'demi-N vs N(f.) et demie',
          detail:
            '半（demi）：放在名词前加连词符且词形不变（**une demi-douzaine d’huîtres** 半打牡蛎，**un demi-kilo de fraises** 半公斤草莓）；放在阴性名词后通过 et 连接时要性数配合（**une heure et demie** 一小时半）。',
        },
        {
          id: 'g2-ext-r3',
          tag: '约数名词用法',
          tone: 'core',
          summary: 'dizaine / douzaine / vingtaine + de；“一打”优先用 douzaine',
          formula: 'une douzaine d’œufs',
          detail:
            '约数（dizaine, douzaine, vingtaine, trentaine, centaine）+ de 时，后面动词或形容词若依约数主体通常单数，若侧重其后复数成员也可见复数；注意 12 个通常用 **douzaine**（不常说 douze 个装鸡蛋而用 une douzaine d’œufs）。',
        },
      ],
      examples: [
        {
          fr: 'La plupart des clients préfèrent une entrecôte à point.',
          zh: '绝大多数客人都更喜欢五分熟的牛排。',
        },
        {
          fr: 'Donnez-moi une demi-douzaine d’œufs et un kilo et demi de pommes de terre.',
          zh: '请给我半打鸡蛋和一公斤半土豆。',
        },
      ],
    },
    pitfalls: [
      {
        wrong: 'Beaucoup des clients / Il a peu d’amis, mais quelques d’ennemis.',
        right: 'Beaucoup de clients / Il a peu d’amis, mais quelques ennemis.',
        reason: 'beaucoup 后不能加 des；quelques 本身是限定词，直接加名词，中间不加 de。',
      },
      {
        wrong: 'J’achète des pommes 2 euros par kilo. / Il vient chaque les jours.',
        right: 'J’achète des pommes 2 euros le kilo. / Il vient tous les jours (或 chaque jour).',
        reason: '单价用定冠词 le/la，不用 par；chaque 后只能接单数名词，tous/toutes 后接 les + 复数名词。',
      },
    ],
    linkedTopicIds: ['topic-02', 'topic-01'],
  },
  {
    id: 'grammar-03',
    number: '第 03 讲',
    title: '代词全景精讲：副代词 en / y 与直宾 · 间宾 · 重读代词',
    subtitle: '第13课 (p.7) & 第15课《On déménage》(p.26–27) + 基础全补',
    lessons: '第13课 (p.7) / 第15课 (p.26–27)',
    examTypes: ['五、代词填空 (10×1=10分)', '一、单选 (15×1=15分)', '八、命令句/否定句改写'],
    overview:
      '第5大题“合适的代词填空”占10分。考题不仅考察第15课的核心“en 与 y 的辨析”，更会结合基础已学的人称代词（COD le/la/les、COI lui/leur、重读代词 moi/lui/eux），专门测试你是否能严格区分“指人还是指物”、“动词接 à 还是接 de”。',
    quickTakeaways: [
      {
        id: 'g3-q1',
        tag: '副代词 en',
        memoryLine: '替不定/部分冠词、数量词后名词、形容词/动词后的 de+物，以及“从某地来”。',
        formula: 'en = de + 物 / 数量',
        targetId: 'g3-s1',
      },
      {
        id: 'g3-q2',
        tag: '副代词 y',
        memoryLine: '替 à+事物/不定式，以及除 de 外各类地点介词引导的地点状语。',
        formula: 'y = à + 物 / 地点',
        targetId: 'g3-s2',
      },
      {
        id: 'g3-q3',
        tag: '指人禁区铁律',
        memoryLine: 'en / y 严禁指人！à+人分 lui/leur 与 à+重读；de+人一律用 de+重读。',
        formula: 'lui/leur | à/de + 重读',
        targetId: 'g3-s3',
      },
      {
        id: 'g3-q4',
        tag: '五列绝对排序',
        memoryLine: '双代词从左到右：me/te/se/nous/vous → le/la/les → lui/leur → y → en。',
        formula: '1→2→3→y→en',
        targetId: 'g3-ext',
      },
    ],
    sections: [
      {
        id: 'g3-s1',
        title: '一、副代词 en 的五大核心用法（课本 p.26 逐条精解）',
        badge: '第15课重点',
        ruleItems: [
          {
            id: 'g3-s1-r1',
            tag: 'en 用法 1',
            tone: 'core',
            summary: '替代“不定冠词 / 部分冠词 + 名词”作直宾（肯定留 un/une，否定不留）',
            formula: 'un/du/des + N → en',
            detail:
              '替代“不定冠词（un, une, des）或部分冠词（du, de la, de l’, des）+ 名词”作直接宾语（COD）。特别注意：**肯定回答中单数不定冠词 un / une 须留在句尾**；否定回答时去掉 un / une。',
            quickExample: 'Tu as un stylo ? → Oui, j’en ai un. / Non, je n’en ai pas.',
          },
          {
            id: 'g3-s1-r2',
            tag: 'en 用法 2',
            tone: 'rule',
            summary: '替代数词或数量副词后的名词（数词/数量词须留在句尾）',
            formula: 'en ... 数词 / beaucoup',
            detail:
              '替代数词或数量副词后面的名词（作宾语或数量副词的补语）时，具体的**数词或数量词必须保留在句尾**，不能随名词一起被 en 吞掉。',
            quickExample: 'Combien de frères avez-vous ? → J’en ai trois. / Oui, il y en a beaucoup.',
          },
          {
            id: 'g3-s1-r3',
            tag: 'en 用法 3',
            tone: 'core',
            summary: '替代形容词后面的“de + 物 / 不定式”',
            formula: 'être content de + 物 → en',
            detail:
              '替代形容词（content de, satisfait de, fier de 等）后面的“de + 物 / 不定式”（练习册 p.17）。',
            quickExample: 'Êtes-vous contents de ce voyage ? → Oui, nous en sommes très contents.',
          },
          {
            id: 'g3-s1-r4',
            tag: 'en 用法 4',
            tone: 'rule',
            summary: '替代动词后面的“de + 物 / 事”作间接宾语',
            formula: 'V + de + 物 → en',
            detail:
              '高频搭配动词：parler de, s’occuper de, se plaindre de, changer de, avoir besoin de, avoir envie de, rêver de, discuter de。',
            quickExample: 'Il en parle tout le temps. / Ils s’en occupent.',
          },
          {
            id: 'g3-s1-r5',
            tag: 'en 用法 5',
            tone: 'core',
            summary: '替代 de 引导的地点状语（表“从某地来/离开”）',
            formula: 'venir de + 地点 → en',
            detail:
              '当介词 **de** 引导地点状语表示“从某地回来 / 离开某地”时，用副代词 **en** 替代。',
            quickExample: 'Elle est partie en Espagne ? → Elle en est revenue !',
          },
        ],
        examples: [
          {
            fr: '– Vous prenez du fromage ? – Oui, j’en prends un peu. / Non, je n’en prends pas.',
            zh: '——您吃奶酪吗？——是的，我吃一点。（保留 un peu）/ 不，我不吃。（否定不留）',
          },
          {
            fr: 'Ils se plaignent du manque d’espace. → Ils s’en plaignent.',
            zh: '他们抱怨缺少空间。→ 他们对此很不满。（se plaindre de → s’en plaindre）',
          },
          {
            fr: '– Vous revenez de la cafétéria ? – Oui, j’en reviens à l’instant.',
            zh: '——您刚从咖啡厅回来吗？——是的，我刚从那儿回来。',
          },
        ],
      },
      {
        id: 'g3-s2',
        title: '二、副代词 y 的两大核心用法（课本 p.26）',
        badge: '第15课重点',
        ruleItems: [
          {
            id: 'g3-s2-r1',
            tag: 'y 用法 1（à+物）',
            tone: 'core',
            summary: '替代“à + 事物 / 动词不定式”作间接宾语',
            formula: 'V + à + 物 → y',
            detail:
              '常见高频动词包括 penser à, réfléchir à, s’intéresser à, participer à, tenir à, s’attendre à, arriver à, s’opposer à, renoncer à, faire attention à。',
            quickExample: 'Elle pense à son travail. → Elle y pense. / Il y renonce.',
          },
          {
            id: 'g3-s2-r2',
            tag: 'y 用法 2（地点）',
            tone: 'core',
            summary: '替代地点介词（除 de 外）引导的地点状语',
            formula: 'à/dans/sur/en/chez + 地点 → y',
            detail:
              '替代由 à, dans, sur, sous, chez, en, devant, derrière 等地点介词（**de 除外！**）引导的地点状语。',
            quickExample: 'Ils vont à Paris. → Ils y vont. / Elle y range ses dossiers.',
          },
          {
            id: 'g3-s2-r3',
            tag: '情态/将来动词词序',
            tone: 'warning',
            summary: 'aller/pouvoir/devoir + inf. 中，y/en 紧贴不定式之前',
            formula: 'V变位 + y/en + V原形',
            detail:
              '在情态动词/最近将来时结构（aller + inf., pouvoir + inf., devoir + inf.）中，y 和 en 必须紧贴**不定式动词之前**，而不是放在变位动词前面（练习册 p.16 Ex 6）。',
            quickExample: 'Elle ne pourra jamais y ranger ses dossiers.',
          },
        ],
        examples: [
          {
            fr: 'Tu penses à ton nouveau bureau ? – Oui, j’y pense, mais je n’y vais pas encore.',
            zh: '你在想你的新办公室吗？——是的，我在想（y=à mon bureau），但我还没去那儿（y=à/dans mon bureau）。',
          },
          {
            fr: 'Le directeur a renoncé à son projet ? – Oui, il vient d’y renoncer.',
            zh: '经理放弃了他的计划吗？——是的，他刚刚放弃了。（venir de + y + 动词原形）',
          },
        ],
      },
      {
        id: 'g3-s3',
        title: '三、终极决战：“指人 vs 指物”与四大代词辨析矩阵',
        badge: '必考陷阱',
        ruleItems: [
          {
            id: 'g3-s3-r1',
            tag: '指人禁区总则',
            tone: 'exception',
            summary: '书面考试严禁用 en 或 y 代替“指人的补语”',
            formula: 'en / y ≠ 人',
            detail:
              '绝不能用 en 或 y 代替“指人的补语”（除极少数口语化固定表达外，书面语法语考试严格禁止）。指人时务必先看动词介词，再区分是否可以提前。',
          },
          {
            id: 'g3-s3-r2',
            tag: '可提前 à+人 → lui/leur',
            tone: 'rule',
            summary: '一般及物间宾动词 + à + 人 → 动词前用 lui / leur',
            formula: 'lui / leur + V',
            detail:
              '动词 + à + 人，且属于可提前的间接宾语动词（téléphoner à, parler à, demander à, répondre à, écrire à, dire à, offrir à, plaire à, ressembler à）→ 用间接宾语人称代词 **lui（单数）/ leur（复数）**，置动词前。',
          },
          {
            id: 'g3-s3-r3',
            tag: '不可提前 à+人 → à+重读',
            tone: 'warning',
            summary: 'penser / s’intéresser / tenir 等 + à + 人 → 动词后保留 à + 重读代词',
            formula: 'V + à lui/elle/eux/elles',
            detail:
              '动词 + à + 人，但属于不可提前的自反/固定搭配（penser à qn, s’intéresser à qn, faire attention à qn, tenir à qn, s’adresser à qn）→ **既不用 y 也不用 lui**，保留 à + 重读人称代词（à lui, à elle, à eux, à elles）置动词后！',
          },
          {
            id: 'g3-s3-r4',
            tag: 'de+人 → de+重读',
            tone: 'warning',
            summary: '动词/形容词 + de + 人 → 动词后保留 de + 重读代词',
            formula: 'V + de lui/d’elle/d’eux/d’elles',
            detail:
              '动词/形容词 + de + 人（parler de qn, s’occuper de qn, être fier de qn, se plaindre de qn）→ **不用 en**，保留 de + 重读人称代词（de lui, d’elle, d’eux, d’elles）置动词后！',
          },
        ],
        tables: [
          {
            caption: '代词选用终极决策表（指物 vs 指人）',
            headers: ['原结构成分', '指代事物 / 概念 / 地点', '指代人（关键区分！）', '例句对照'],
            rows: [
              ['直接宾语 (定冠词/指示/主有)', 'le / la / l’ / les', 'le / la / l’ / les（含 me/te/nous/vous）', 'Je vois le dossier → Je le vois. / Je vois Paul → Je le vois.'],
              ['直接宾语 (un/une/des/部分冠词)', 'en (+ 数量)', 'en (+ 数量，如 J’en ai deux [frères])', 'Tu as des frères ? → Oui, j’en ai deux.'],
              ['动词 + à + 宾语 (一般及物)', 'y（放动词前）', 'lui / leur（放动词前）', 'Je réponds à la lettre → J’y réponds. / à Julie → Je lui réponds.'],
              ['特定动词 + à + 宾语 (penser/tenir/s’intéresser)', 'y（放动词前）', 'à lui / à elle / à eux / à elles（放动词后）', 'Il pense à son travail → Il y pense. / à ses amis → Il pense à eux.'],
              ['动词/形容词 + de + 宾语', 'en（放动词前）', 'de lui / d’elle / d’eux / d’elles（放动词后）', 'Elle est fière de son projet → Elle en est fière. / de ses élèves → fière d’eux.'],
              ['地点状语 (à/dans/en/chez vs de)', 'y（表在/去）/ en（表来自）', 'chez lui / chez eux（保留 chez + 重读）', 'Il va à Paris → Il y va. / Il vient de Paris → Il en vient.'],
            ],
          },
        ],
        examples: [
          {
            fr: 'Il pense à ses meilleurs amis. → Il pense à eux.（课本 p.26，不可说 Il y pense）',
            zh: '他想念他最好的朋友们。→ 他想念他们。',
          },
          {
            fr: 'Tu vas annoncer la nouvelle à nos collègues ? – Oui, je vais leur annoncer la nouvelle.',
            zh: '你要把这个消息告诉我们的同事们吗？——是的，我要告诉他们。（annoncer qc à qn → leur）',
          },
          {
            fr: 'Les professeurs sont fiers des étudiants. → Les professeurs sont fiers d’eux.（课本 p.26）',
            zh: '老师们为学生们感到骄傲。→ 老师们为他们感到骄傲。',
          },
        ],
      },
    ],
    extendedFoundations: {
      id: 'g3-ext',
      title: '【基础必补】全套人称代词表与双宾语代词排序总规律',
      ruleItems: [
        {
          id: 'g3-ext-r1',
          tag: '四类句型位置与配合',
          tone: 'core',
          summary: '简单时态贴动词前；复合过去时放助动词前（仅直宾提前需性数配合）',
          formula: 'ne + [代词] + 变位V/助V + pas',
          detail:
            '① **简单时态**（现在时/未完成/简单将来）：紧贴变位动词前（Il lui en parle.）；② **否定句**：ne + [所有宾语代词] + 变位动词 + pas（Je n’y ai pas pensé. / Il ne leur en donne pas.）；③ **复合过去时**：放在助动词 avoir/être 前，注意直接宾语 **le/la/l’/les** 提前时过去分词须性数配合（Les lettres, je les ai envoyées），而 **lui/leur/en** 提前时过去分词**不配合**（Il leur a parlé. / Des pommes, j’en ai acheté.）；④ **动词+不定式**（vouloir/pouvoir/aller/devoir + inf.）：放在不定式前（Je vais vous montrer le plan. / Je peux y aller.）。',
        },
        {
          id: 'g3-ext-r2',
          tag: '双宾语五列绝对排序',
          tone: 'rule',
          summary: 'me/te/se/nous/vous → le/la/les → lui/leur → y → en',
          formula: '一二不同行，三后跟 y/en',
          detail:
            '双宾语代词同时出现时的五列绝对排序（从左到右）：第1列 **me / te / se / nous / vous** → 第2列 **le / la / l’ / les** → 第3列 **lui / leur** → 第4列 **y** → 第5列 **en**。（记忆铁证：**il y en a** 就是 y 在 en 前的最好例子！）',
        },
      ],
      examples: [
        {
          fr: 'Je vous les donne demain, mais il ne m’en reste plus beaucoup.',
          zh: '我明天把它们给您，但我自己也剩得不多了。（vous 在 les 前；me 在 en 前）',
        },
        {
          fr: 'Cette histoire, je la lui ai racontée hier, et il y en a déjà parlé.',
          zh: '这个故事我昨天已经讲给他听了。（la 在 lui 前）',
        },
      ],
    },
    pitfalls: [
      {
        wrong: 'Tu parles de Marc ? – Oui, j’en parle souvent.',
        right: 'Tu parles de Marc ? – Oui, je parle souvent de lui.',
        reason: 'Marc 是指人，parler de qn 必须用 de + 重读代词，不能用 en（课本 p.26 重点强调）。',
      },
      {
        wrong: 'Je téléphone à mes parents. → J’y téléphone. / Je pense à Marie. → Je lui pense.',
        right: 'Je leur téléphone. / Je pense à elle.',
        reason: 'téléphoner à qn 用间接宾语 leur；penser à qn 不可提前作 lui，须用 à + 重读代词 à elle。',
      },
      {
        wrong: 'Combien de pommes voulez-vous ? – J’en veux.',
        right: 'Combien de pommes voulez-vous ? – J’en veux deux (kilos).',
        reason: '用 en 替代被数词/数量副词限定的名词时，具体数量词必须保留在句尾。',
      },
    ],
    linkedTopicIds: ['topic-03', 'topic-04'],
  },
  {
    id: 'grammar-04',
    number: '第 04 讲',
    title: '方位介词与高频基础介词全梳理',
    subtitle: '第16课《Benoît s’installe》(p.32–36) + 基础时间/地点/方式介词全补',
    lessons: '第16课 (p.32–36) / 第15课 (p.22–24)',
    examTypes: ['六、介词填空 (10×1=10分)', '一、单选 (15×1=15分)'],
    overview:
      '第6大题为“给出候选介词列表，按句意与搭配填入10个空（10分）”。既重考第16课办公室家具摆放的各类方位介词，也必然囊括基础阶段极易丢分的国家城市介词、店铺人物介词、时间介词、交通穿戴以及常见动词固定介词。',
    quickTakeaways: [
      {
        id: 'g4-q1',
        tag: '空间方位三类',
        memoryLine: '简单方位直接接名词；复合方位自带 de 且遇 le/les 缩合；副词独立置句末不加 de。',
        formula: 'au-dessus du / dessus',
        targetId: 'g4-s1',
      },
      {
        id: 'g4-q2',
        tag: '国家城市与店铺',
        memoryLine: '城市 à，阴/元音国 en，阳辅国 au，复国 aux；找人用 chez，进店用 dans。',
        formula: 'à / en / au / aux | chez / dans',
        targetId: 'g4-s2',
      },
      {
        id: 'g4-q3',
        tag: '时间与交通方式',
        memoryLine: '钟点 à、月季年 en、持续 depuis/pendant、将来 dans；封闭 en、步行骑车 à。',
        formula: 'depuis / pendant / dans',
        targetId: 'g4-s2',
      },
      {
        id: 'g4-q4',
        tag: '高频动词搭配',
        memoryLine: '区分接 à（penser à）、接 de（changer de）和直接及物无介词（chercher）三组。',
        formula: 'V à / V de / V Ø',
        targetId: 'g4-ext',
      },
    ],
    sections: [
      {
        id: 'g4-s1',
        title: '一、第16课空间方位介词与缩合规则',
        badge: '第16课核心',
        ruleItems: [
          {
            id: 'g4-s1-r1',
            tag: '简单方位介词',
            tone: 'core',
            summary: '直接接名词，不自带 de：dans / sur / sous / devant / derrière / entre / contre / chez',
            formula: '介词 + 名词',
            detail:
              '含义速查：**dans**（在…里面）、**sur**（在…上面接触）、**sous**（在…下面）、**devant**（在…前面）、**derrière**（在…后面）、**entre**（在两者之间）、**contre**（靠着/紧贴着）、**chez**（在某人家里/某店/某机构）。',
          },
          {
            id: 'g4-s1-r2',
            tag: '复合方位介词',
            tone: 'rule',
            summary: '自带 de，遇 le/les 必须缩合为 du / des',
            formula: '方位短语 + de (du / des)',
            detail:
              '高频清单：**au-dessus de**（在…正上方悬空）、**au-dessous de**（在…正下方）、**à côté de**（在…旁边）、**en face de**（在…对面）、**près de**（靠近…）、**loin de**（远离…）、**au milieu de**（在…中间）、**au fond de**（在…深处/尽头）、**à gauche de**（在…左边）、**à droite de**（在…右边）、**de l’autre côté de**（在…另一边）、**au coin de**（在…拐角处）。',
          },
          {
            id: 'g4-s1-r3',
            tag: '句末独立副词',
            tone: 'exception',
            summary: 'dessus / dessous / dedans / dehors 独立置句末，不再加 de 和名词',
            formula: '... dessus / dessous',
            detail:
              '方位副词独立使用于句末，不再接 de 和名词：**dessus**（在上面）、**dessous**（在下面）、**dedans**（在里面）、**dehors**（在外面）。',
            quickExample: 'Et on peut mettre cette superbe plante dessus.（课本 p.33）',
          },
        ],
        tables: [
          {
            caption: '易混方位介词语义与缩合对照表',
            headers: ['介词 / 短语', '中文含义', '缩合示范（+ le / la / l’ / les）', '课本/练习册原句'],
            rows: [
              ['sur vs au-dessus de', '接触表面上 vs 悬空上方', 'au-dessus du lit / de l’armoire', 'Je vais les mettre au-dessus de l’armoire.'],
              ['sous vs au-dessous de', '正下方/覆盖下 vs 位置下方', 'au-dessous du tableau', 'Le tableau est sous l’étagère.'],
              ['en face de', '在…对面（面对面）', 'en face des toilettes / du bureau', 'Le 407 est en face des toilettes.'],
              ['à côté de / près de', '在…旁边 / 靠近…', 'à côté du local / près de la table', 'à côté du local de la photocopie'],
              ['au fond de', '在…深处、走廊尽头', 'au fond du couloir / de la rue', 'au fond du couloir, à gauche après l’ascenseur'],
              ['de l’autre côté de', '在…的另一侧', 'de l’autre côté du couloir', 'Le 415 est situé de l’autre côté du couloir.'],
            ],
          },
        ],
        examples: [
          {
            fr: 'Tu mets cette chaise dans le coin, près de l’armoire, le lampadaire derrière la porte, et ma plante devant la fenêtre.（课本 p.33）',
            zh: '你把这把椅子放在角落里、衣柜旁边，落地灯放在门后面，我的植物放在窗前。',
          },
          {
            fr: 'Le nouveau bureau est au quatrième étage, au fond du couloir, à droite de l’ascenseur.',
            zh: '新办公室在四楼，走廊尽头，电梯右边。',
          },
        ],
      },
      {
        id: 'g4-s2',
        title: '二、【基础必补】地点 · 国家 · 店铺 · 时间 · 方式介词全网罗',
        badge: '期末高频考点',
        ruleItems: [
          {
            id: 'g4-s2-r1',
            tag: '城市与国家',
            tone: 'core',
            summary: '城市 à；阴/元音国 en；阳辅国 au；复数国 aux（“来自”用 de/d’/du/des）',
            formula: 'à / en / au / aux',
            detail:
              '① 所有城市前用 **à**（à Paris, à Lyon, à Pékin；例外 au Caire, au Havre）；② 阴性国家/大洲或以元音开头单数国名用 **en**（en France, en Chine, en Argentine, en Espagne, en Europe）；③ 阳性辅音开头单数国名用 **au**（au Japon, au Canada, au Brésil）；④ 复数国名用 **aux**（aux États-Unis）。表示“来自某国/城市”用 de / d’ / du / des（de Paris, de France, d’Argentine, du Japon, des États-Unis）。',
          },
          {
            id: 'g4-s2-r2',
            tag: '商店与专业人士',
            tone: 'rule',
            summary: '找人/店主/医生用 chez + 人；进场所/商店内部用 dans + 冠词 + 场所',
            formula: 'chez + 人 vs dans + 场所',
            detail:
              '去/在“某人”那里或店员/医生那里用 **chez + 人**（chez le boucher, chez le boulanger, chez Nicole, chez le médecin）；进入“某场所/建筑物”内部用 **dans + 冠词 + 场所名词**（dans une boucherie, dans une boulangerie, dans un restaurant）。（练习册 p.2 Ex 4）',
          },
          {
            id: 'g4-s2-r3',
            tag: '六大时间介词',
            tone: 'warning',
            summary: '钟点 à、月季年 en（au printemps）；区分 depuis / pendant / dans / à partir de',
            formula: 'à / en / depuis / pendant / dans',
            detail:
              '① 具体钟点用 **à**（à 6 heures, à midi）；② 月份、季节、年份用 **en**（en juin, en hiver, en 2026；例外 **au printemps** 在春天）；③ **depuis**（自从…以来，动作从过去持续到现在，常配现在时：Il travaille ici depuis un an.）；④ **pendant**（在…期间，强调完整持续的一段时间）；⑤ **dans**（在…之后，常配将来时：dans huit jours 八天后）；⑥ **à partir de**（从某时间点开始：à partir d’aujourd’hui）。',
          },
          {
            id: 'g4-s2-r4',
            tag: '交通·穿戴·比例·楼层',
            tone: 'core',
            summary: '封闭交通/穿戴 en，开放步行 à；频率 par，比例 sur；楼层 à + 序数词',
            formula: 'en métro / à pied / passer de... à...',
            detail:
              '① 封闭乘具用 **en**（en métro, en voiture, en avion, en bus），骑跨/步行用 **à**（à pied, à vélo, à moto）；② 穿着“en + 无冠词服饰”（en jeans, en costume）；③ 频率用 **par**（une fois par semaine），比例/间隔用 **sur**（un actif sur quatre, un jour sur deux）；④ “在几楼”用 **à + 序数词 + étage**（au rez-de-chaussée, au sixième étage），而“从几楼搬到几楼”用 **passer de ... à ...**（Le troisième étage passe au rez-de-chaussée.）。',
          },
        ],
        examples: [
          {
            fr: 'Pour acheter du pain, je vais chez le boulanger, ou dans une boulangerie.（练习册 p.2）',
            zh: '为了买面包，我去面包师那儿，或者去一家面包店。',
          },
          {
            fr: 'Tu l’envoies où ? – En Argentine. / Il habite au Japon depuis trois ans.',
            zh: '你把它发到哪儿？——发往阿根廷。（元音开头阴性国名用 en）他在日本住了三年了。',
          },
          {
            fr: 'En hiver, il fait froid, mais au printemps, il fait beau. On part dans deux jours.',
            zh: '冬天很冷，但春天很暖和。我们两天后出发。',
          },
        ],
      },
    ],
    extendedFoundations: {
      id: 'g4-ext',
      title: '【基础必补】高频动词与介词固定搭配速记（决定第5、6大题准确率）',
      ruleItems: [
        {
          id: 'g4-ext-r1',
          tag: '接 à 的高频动词',
          tone: 'core',
          summary: 'penser à, s’intéresser à, s’adresser à, téléphoner à, renoncer à 等',
          formula: 'V + à',
          detail:
            '完整清单：penser à, réfléchir à, s’intéresser à, participer à, **s’adresser à**（对…说话/向…求助，注意与人连用！）, téléphoner à, demander à, répondre à, s’attendre à, renoncer à, s’opposer à, arriver à, tenir à。',
        },
        {
          id: 'g4-ext-r2',
          tag: '接 de 的高频动词',
          tone: 'rule',
          summary: 'parler de, s’occuper de, changer de, venir de, avoir besoin de, mourir de 等',
          formula: 'V + de',
          detail:
            '完整清单：parler de, s’occuper de, se plaindre de, **changer de**（更换某物，无冠词：changer de bureau / changer de voiture）, avoir besoin de, avoir envie de, avoir peur de, décider de + inf., essayer de + inf., venir de + inf.（刚刚做了某事）, être content/fier/satisfait/désolé de, **mourir de**（饿死/热死/笑死：mourir de chaud/froid/rire/peur，练习册 p.14 Ex 3）。',
        },
        {
          id: 'g4-ext-r3',
          tag: '无介词直接接宾语/不定式',
          tone: 'exception',
          summary: 'chercher / regarder / écouter / attendre 等严禁多加介词',
          formula: 'V + Ø + N / inf.',
          detail:
            '高频清单：aimer, préférer, détester, vouloir, pouvoir, devoir, savoir, espérer, aller, compter + inf., **chercher qn/qc**（注意 chercher 不能加 pour！）, regarder qn/qc, écouter qn/qc, attendre qn/qc。',
        },
      ],
      examples: [
        {
          fr: 'Vous devez vous adresser au service informatique et ne vous inquiétez pas de votre erreur.',
          zh: '您应该联系信息部门，别担心您的失误。（s’adresser à；s’inquiéter de）',
        },
        {
          fr: 'Il meurt de chaud dans ce bureau à côté du local de la chaudière !',
          zh: '他在锅炉房旁边的这个办公室里快热死了！（mourir de chaud）',
        },
      ],
    },
    pitfalls: [
      {
        wrong: 'J’ai mis la plante sur l’étagère, et le casier est en face de les toilettes.',
        right: 'J’ai mis la plante sur l’étagère, et le casier est en face des toilettes.',
        reason: 'en face de 遇到复数定冠词 les 必须缩合为 en face des；遇到阳性单数 le 必须缩合为 en face du。',
      },
      {
        wrong: 'Je vais dans le boucher. / Il part en Japon en vélo.',
        right: 'Je vais chez le boucher. / Il part au Japon à vélo.',
        reason: '人（职业/店主）前用 chez；阳性辅音国名 Japon 用 au；开放式两轮交通工具（自行车/摩托车）及步行用 à。',
      },
    ],
    linkedTopicIds: ['topic-05', 'topic-03'],
  },
  {
    id: 'grammar-05',
    number: '第 05 讲',
    title: '否定句全体系与限定结构 ne...que',
    subtitle: '第15课 (p.27) & 第16课 (p.36) & Mémento grammatical (p.136)',
    lessons: '第15课 (p.27) / 第16课 (p.36) / Mémento p.136',
    examTypes: ['八、改否定句 (2×2=4分)', '一、单选 (15×1=15分)', '四、冠词填空'],
    overview:
      '第8大题“按要求改写句子”明确包含“改成否定句”。考试不会只考简单的 ne...pas，而是重点考察“绝对/词义对应否定（toujours→jamais, encore→plus, déjà→pas encore, quelqu’un→personne, quelque chose→rien）”、“复合过去时中 personne 与 rien 的位置区别”、“否定后冠词变 de”以及“ne...que 限定句与 ne...pas 的区分”。',
    quickTakeaways: [
      {
        id: 'g5-q1',
        tag: '对应否定词',
        memoryLine: 'toujours→jamais；encore→plus；déjà→pas encore；quelqu’un→personne；quelque chose→rien。',
        formula: '禁一律套 ne...pas',
        targetId: 'g5-s1',
      },
      {
        id: 'g5-q2',
        tag: '复合过去时词序',
        memoryLine: 'pas / plus / jamais / rien 夹在助动词与分词之间；唯独 personne 放分词后！',
        formula: 'rien + PP ≠ PP + personne',
        targetId: 'g5-s1',
      },
      {
        id: 'g5-q3',
        tag: 'ne...que 与 ni...ni',
        memoryLine: 'que 紧贴被限定成分（介词前）且不变 de；ni...ni 取消 pas 且零数量省冠词。',
        formula: 'ne V qu’à / ne... ni... ni...',
        targetId: 'g5-s2',
      },
      {
        id: 'g5-q4',
        tag: '不定式与 Si 应答',
        memoryLine: 'ne pas/rien 合并放不定式前（personne 仍在后）；否定疑问肯定答用 Si。',
        formula: 'ne pas inf. / – Si !',
        targetId: 'g5-ext',
      },
    ],
    sections: [
      {
        id: 'g5-s1',
        title: '一、肯定词 ↔ 否定词精准转换对照表',
        badge: '改写必背',
        ruleItems: [
          {
            id: 'g5-s1-r1',
            tag: '一般否定 ne...pas',
            tone: 'core',
            summary: 'ne + 变位动词 + pas；零数量宾语冠词改 de/d’',
            formula: 'ne + V + pas (de)',
            detail:
              '一般否定句型为 **ne + 变位动词 + pas**。注意宾语为不定冠词/部分冠词表示零数量时，冠词降级为 de/d’；être 表语、定冠词不变。',
          },
          {
            id: 'g5-s1-r2',
            tag: '频率对应 ne...jamais',
            tone: 'rule',
            summary: 'toujours / souvent / quelquefois → ne...jamais（从不）',
            formula: 'toujours → ne... jamais',
            detail:
              '原句出现总是/经常/有时等频率副词（toujours / souvent / quelquefois / parfois）时，改否定句必须换用 **ne ... jamais**，而不能简单只用 ne...pas！',
          },
          {
            id: 'g5-s1-r3',
            tag: '持续/完成对应',
            tone: 'rule',
            summary: 'encore/toujours（仍在）→ ne...plus；déjà（已经）→ ne...pas encore',
            formula: 'encore → plus / déjà → pas encore',
            detail:
              '注意时间副词的语义精准对应：① **encore / toujours**（仍然、还在）→ **ne ... plus**（不再）；② **déjà**（已经）→ **ne ... pas encore**（尚未、还没有）。',
          },
          {
            id: 'g5-s1-r4',
            tag: '泛指代词否定',
            tone: 'warning',
            summary: 'quelqu’un → personne；quelque chose / tout → rien（禁再加 pas）',
            formula: 'personne / rien ne...',
            detail:
              'quelqu’un（某人）→ **ne ... personne**（做宾语）或 **personne ne ...**（做主语）；quelque chose / tout（某物/一切）→ **ne ... rien**（做宾语）或 **rien ne ...**（做主语）。注意 personne 和 rien 做主语时，动词永远用**第三人称单数**，且后面绝对不能再加 **pas**！',
          },
          {
            id: 'g5-s1-r5',
            tag: '复合过去时语序铁律',
            tone: 'exception',
            summary: 'rien/pas/plus/jamais 放过去分词前；唯独 personne 放过去分词后',
            formula: 'n’a rien vu ≠ n’a vu personne',
            detail:
              '这是改写题最常丢分的语序考点：在复合过去时中，**rien**（以及 pas / plus / jamais / pas encore）夹在助动词和过去分词中间；唯独 **personne**（含介词+personne，如 à personne）必须放在过去分词**后面**！',
          },
        ],
        tables: [
          {
            caption: '各类否定词词序与冠词变化对照表',
            headers: ['肯定句触发词', '否定结构', '简单时态例句', '复合过去时词序（关键！）'],
            rows: [
              ['一般肯定 / un, du', 'ne ... pas (de)', 'Il ne mange pas de pain.', 'Il n’a pas mangé de pain.'],
              ['toujours / souvent / parfois', 'ne ... jamais', 'Il n’arrive jamais en retard.', 'Il n’est jamais arrivé en retard.'],
              ['encore（还在）', 'ne ... plus', 'Il ne travaille plus ici.', 'Il n’a plus travaillé ici.'],
              ['déjà（已经）', 'ne ... pas encore', 'Ils ne sont pas encore arrivés.', 'Ils ne sont pas encore partis.'],
              ['quelqu’un / tout le monde（宾语）', 'ne ... personne', 'Je ne vois personne. / Je ne parle à personne.', 'Je n’ai vu personne. / Je n’ai parlé à personne.（在过去分词后！）'],
              ['quelque chose / tout（宾语）', 'ne ... rien', 'Je ne comprends rien.', 'Je n’ai rien compris.（在过去分词前！）'],
              ['quelqu’un（主语）', 'personne ne ...', 'Personne ne s’en occupe.', 'Personne n’est venu.'],
              ['quelque chose / tout（主语）', 'rien ne ...', 'Rien ne va dans sa vie.', 'Rien ne lui a plu.'],
            ],
          },
        ],
        examples: [
          {
            fr: '– Tu as vu quelqu’un à ce sujet ? – Non, je n’ai vu personne.（课本 p.27）',
            zh: '——关于这事你见到什么人了吗？——没有，我谁也没见到。（personne 在复合过去分词 vu 之后）',
          },
          {
            fr: '– Tu leur as demandé quelque chose ? – Non, je ne leur ai rien demandé.（课本 p.27）',
            zh: '——你向他们要什么东西了吗？——没有，我什么也没要。（rien 在助动词和过去分词 demandé 之间）',
          },
          {
            fr: 'Personne ne m’a dit de vous téléphoner. / Il n’a besoin de rien d’autre.',
            zh: '没有人告诉我给您打电话。/ 他不需要别的任何东西。（rien d’autre / personne d’autre）',
          },
        ],
      },
      {
        id: 'g5-s2',
        title: '二、限定表达 ne...que（= seulement）与 ni...ni...',
        badge: '第16课重点',
        ruleItems: [
          {
            id: 'g5-s2-r1',
            tag: 'ne...que 位置规则',
            tone: 'core',
            summary: 'ne 放变位动词前，que 紧贴被限定成分（含介词或冠词）之前',
            formula: 'ne + V + que + 介词/冠词',
            detail:
              'ne ... que = seulement（仅仅、只）：**ne 放在变位动词前，que 必须紧贴放在“被限定的那个成分（含介词或冠词）”之前**。特别注意：**que 必须在介词 à / de / dans 等前面**（练习册 p.29 Ex 5）。',
            quickExample: 'Il ne mange que du pain. / Il ne pense qu’aux vacances.',
          },
          {
            id: 'g5-s2-r2',
            tag: 'ne...que 冠词不变',
            tone: 'warning',
            summary: 'ne...que 表肯定限制义，名词前冠词绝对不变 de',
            formula: 'ne... que + un / du',
            detail:
              '重申：ne...que 表达肯定限制义，名词前部分冠词、不定冠词**保持原形不变**。',
            quickExample: 'Il n’y a qu’un dossier. / Il ne boit que du vin français.',
          },
          {
            id: 'g5-s2-r3',
            tag: '并列否定 ne...ni...ni',
            tone: 'rule',
            summary: '取消 pas；零数量省不定/部分冠词，定冠词保留',
            formula: 'ne + V + ni A ni B',
            detail:
              '用来否定两个或多个并列成分，**取消 pas**，且表示零数量时省略不定冠词和部分冠词：Il n’aime ni la viande ni le poisson.（定冠词保留）；Il ne boit ni vin ni bière.（部分冠词省略）；Ne mangez pas de pain, ni de fromage.（课本 p.16）。',
          },
        ],
        examples: [
          {
            fr: 'La chambre d’enfant ne fait que 9 m², mais elle a une jolie vue.（课本 p.36）',
            zh: '儿童房只有9平米，但风景很好。',
          },
          {
            fr: 'Tous les bureaux sont pris. Seul, le placard à balais est encore libre. → Il ne reste que le placard à balais.（练习册 p.23 Ex 9）',
            zh: '所有办公室都占满了，只剩下扫帚间还空着。',
          },
        ],
      },
    ],
    extendedFoundations: {
      id: 'g5-ext',
      title: '【基础必补】不定式否定语序与否定疑问句的 Si / Non 应答',
      ruleItems: [
        {
          id: 'g5-ext-r1',
          tag: '不定式否定语序',
          tone: 'core',
          summary: 'ne pas / plus / jamais / rien 合并放不定式前；personne 仍在后',
          formula: 'ne pas + inf. ≠ ne + inf. + personne',
          detail:
            '不定式动词的否定：**ne pas / ne plus / ne jamais / ne rien** 两个词**合并在一起**放在动词不定式前面（Ne pas marcher sur l’herbe. / Il préfère ne rien dire. / Je te conseille de ne pas partir.）。但 **personne** 依然放在不定式后面（Il préfère ne voir personne.）。',
        },
        {
          id: 'g5-ext-r2',
          tag: 'Si / Non 应答',
          tone: 'warning',
          summary: '否定疑问句若事实肯定必须答 Si，不可答 Oui；事实否定答 Non',
          formula: '否定问句 → 肯定答 Si',
          detail:
            '否定疑问句的回答（第13课练习册 p.2 Ex 5 & p.3 Ex 8 高频）：对方用否定形式提问时（如 Vous n’avez pas bu votre café ? / Tu ne manges pas de viande ?），若事实是**肯定的**（“不，我有喝 / 我吃的！”），必须用 **Si** 而不是 Oui；若事实是否定的（“是的，我没吃”），用 **Non**。',
        },
      ],
      examples: [
        {
          fr: '– Vous n’avez pas fini votre dessert ? – Si, et nous en voulons un autre !（练习册 p.2）',
          zh: '——你们还没吃完甜点吗？——不，吃完了，而且我们还想再来一份！',
        },
        {
          fr: 'Il m’a demandé de ne rien toucher et de ne parler à personne.',
          zh: '他让我什么都别碰，也别跟任何人说话。',
        },
      ],
    },
    pitfalls: [
      {
        wrong: 'Je n’ai personne vu. / Je n’ai compris rien.',
        right: 'Je n’ai vu personne. / Je n’ai rien compris.',
        reason: '复合过去时中，rien（及 pas/plus/jamais）夹在助动词和过去分词中间；唯独 personne 放在过去分词后面。',
      },
      {
        wrong: 'Personne n’est pas venu. / Il ne pense aux qu’examens.',
        right: 'Personne n’est venu. / Il ne pense qu’aux examens.',
        reason: 'personne / rien / jamais / plus 自身已含否定，严禁再加 pas；ne...que 的 que 必须放在介词 aux 前面。',
      },
    ],
    linkedTopicIds: ['topic-06'],
  },
  {
    id: 'grammar-06',
    number: '第 06 讲',
    title: '命令句构成、词尾 -s 规则与代词位置变形',
    subtitle: '第13课 (p.7) & 第15课 (p.26–27) + Mémento grammatical',
    lessons: '第13课 (p.7) / 第15课 (p.26–27)',
    examTypes: ['八、改命令句 (2×2=4分)', '五、代词填空 (10×1=10分)'],
    overview:
      '第8大题必考“将陈述句/对话改为命令句”。命令句只有三个主语人称（tu, nous, vous），考试最爱挖的三个坑是：① tu 人称去 -s 后遇到 en/y 又要加回 -s；② 肯定命令式与否定命令式中代词位置与 me→moi 的互转；③ 四大不规则命令式与代词式动词命令式。',
    quickTakeaways: [
      {
        id: 'g6-q1',
        tag: '-s 去留铁律',
        memoryLine: '-er / aller / 类一变动词在 tu 去 -s；肯定式紧跟 en / y 时必须加回 -s！',
        formula: 'Mange ! / Manges-en !',
        targetId: 'g6-s1',
      },
      {
        id: 'g6-q2',
        tag: '四大不规则',
        memoryLine: 'être → sois/soyons/soyez；avoir → aie；savoir → sache；vouloir → veuillez。',
        formula: 'sois / aie / sache / veuillez',
        targetId: 'g6-s1',
      },
      {
        id: 'g6-q3',
        tag: '肯定 vs 否定代词',
        memoryLine: '肯定代词后置加连字符（me→moi，但 moi+en→m’en）；否定回归动词前。',
        formula: 'Donne-m’en ! / N’y pense pas !',
        targetId: 'g6-s2',
      },
      {
        id: 'g6-q4',
        tag: '正字法与禁止',
        memoryLine: '-ger 复数留 e，acheter/lever 变 è 或双写 l/t；公共标示禁止用不定式。',
        formula: 'Mangeons / Ne pas fumer',
        targetId: 'g6-ext',
      },
    ],
    sections: [
      {
        id: 'g6-s1',
        title: '一、三步构成命令句与“-s”的去留铁律',
        badge: '第13&15课核心',
        ruleItems: [
          {
            id: 'g6-s1-r1',
            tag: '三个人称去主语',
            tone: 'core',
            summary: '只取直陈式现在时 tu / nous / vous 变位，去掉主语代词',
            formula: 'tu / nous / vous（去主语）',
            detail:
              '命令句只有三个主语人称：直接取直陈式现在时 **tu / nous / vous** 三个变位，去掉主语代词即可（特殊不规则见下方变位表）。',
          },
          {
            id: 'g6-s1-r2',
            tag: 'tu 人称去 -s 范围',
            tone: 'rule',
            summary: '-er 动词、aller 及类似第三组动词在 tu 去掉 -s',
            formula: 'Tu manges → Mange !',
            detail:
              '第一组（-er 结尾）动词、**aller** 以及类似第一组变位的第三组动词（ouvrir, offrir, souffrir, cueillir；savoir 除外）在 **tu 人称时去掉词尾的 -s**：Tu manges → Mange ! / Tu vas → Va ! / Tu offres → Offre !（注意 prendre → Prends !, faire → Fais !, finir → Finis ! 仍保留 -s）。',
          },
          {
            id: 'g6-s1-r3',
            tag: '遇 en / y 加回 -s',
            tone: 'exception',
            summary: '去 -s 的动词后紧接 en 或 y → 加回 -s 并用连字符连接',
            formula: 'Manges-en ! / Vas-y !',
            detail:
              '高频必考例外：当去掉 -s 的动词后紧接副代词 **en** 或 **y** 时，为了发音联诵 [z]，**词尾必须加回 -s**，并用连字符“-”连接（课本 p.7 & p.26）。',
            quickExample: 'Manges-en ! / Achètes-en ! / Envoies-en ! / Penses-y ! / Vas-y !',
          },
        ],
        tables: [
          {
            caption: '四大不规则动词命令式变位表（必背）',
            headers: ['动词原形', 'tu（你）', 'nous（我们）', 'vous（您/你们）', '常见用法例句'],
            rows: [
              ['être', 'sois', 'soyons', 'soyez', 'Sois plus précis ! / Soyez attentifs !'],
              ['avoir', 'aie', 'ayons', 'ayez', 'Aie du courage ! / N’ayez pas peur !'],
              ['savoir', 'sache', 'sachons', 'sachez', 'Sachez que c’est urgent !'],
              ['vouloir', 'veuille', '—', 'veuillez', 'Veuillez patienter.（礼貌请求：请您……）'],
            ],
          },
        ],
        examples: [
          {
            fr: 'Tu n’as pas encore envoyé d’invitations ? – Alors, envoies-en !（课本 p.26）',
            zh: '你还没发出邀请吗？——那快发一些吧！（tu 人称 envoies-en 加回 s）',
          },
          {
            fr: 'Tu as réfléchi aux propositions ? – Non. – Alors, réfléchis-y.（课本 p.27）',
            zh: '你考虑这些建议了吗？——没有。——那好好想想它们。（-ir 第二组动词本来就有 s）',
          },
          {
            fr: 'Sois plus précis dans tes commandes !（课本 p.3）',
            zh: '你写菜单的时候再准确一点！（être 命令式 sois）',
          },
        ],
      },
      {
        id: 'g6-s2',
        title: '二、肯定命令式 vs 否定命令式中的代词位置与变形',
        badge: '改写压轴考点',
        ruleItems: [
          {
            id: 'g6-s2-r1',
            tag: '肯定命令式代词后置',
            tone: 'core',
            summary: '代词放动词后加连字符“-”；me → moi，te → toi',
            formula: 'V-moi ! / Lève-toi !',
            detail:
              '肯定命令式中，所有宾语代词（含自反代词）一律放在**动词后面**，用连字符“-”连接；此时 **me 变为 moi，te 变为 toi**。',
            quickExample: 'Regarde-moi ! / Explique-moi ! / Lève-toi ! / Asseyez-vous !',
          },
          {
            id: 'g6-s2-r2',
            tag: '双代词排序与 m’en 缩合',
            tone: 'exception',
            summary: 'moi/toi 遇 en/y 还原为 m’en / t’en；双代词顺序“直宾 + 间宾”',
            formula: 'Donne-m’en ! / Donnez-le-moi !',
            detail:
              '当 moi 或 toi 后面紧跟 en 或 y 时，还原为缩合形式 **m’en / t’en**（绝不能说 Donne-moi-en！）；同样，肯定命令式双代词排序变为“**直宾 (le/la/les) + 间宾 (moi/lui/nous/vous/leur)**”：Donnez-le-moi ! / Passe-les-lui !',
          },
          {
            id: 'g6-s2-r3',
            tag: '否定命令式回归动词前',
            tone: 'warning',
            summary: 'ne + [代词] + 动词 + pas（无连字符，用 me/te，s 仍去掉）',
            formula: 'Ne + 代词 + V + pas !',
            detail:
              '否定命令式结构恢复与普通否定陈述句完全一致：**Ne + [代词] + 动词 + pas**（无连字符，me/te 不变 moi/toi，tu 人称 -er 动词也不再加回 -s）。',
            quickExample: 'Ne me regarde pas ! / Ne t’inquiète pas ! / N’y pense plus ! / Ne lui en parle pas !',
          },
        ],
        tables: [
          {
            caption: '肯定命令式与否定命令式结构对比表',
            headers: ['原句意图', '肯定命令式（动词后加连字符）', '否定命令式（回到动词前）'],
            rows: [
              ['给我面包', 'Donne-moi du pain ! / Donne-m’en !', 'Ne me donne pas de pain ! / Ne m’en donne pas !'],
              ['考虑这件事', 'Penses-y !（加回 s）', 'N’y pense pas !（s 仍去掉）'],
              ['不要担心（vous）', 'Inquiétez-vous !', 'Ne vous inquiétez pas !'],
              ['起床（tu）', 'Lève-toi !', 'Ne te lève pas !'],
              ['把这些文件给我', 'Passe-les-moi !', 'Ne me les passe pas !'],
            ],
          },
        ],
        examples: [
          {
            fr: 'Ne vous inquiétez pas, je vais en chercher une autre.（课本 p.3）',
            zh: '您别担心，我再去给您拿一份。',
          },
          {
            fr: 'Non, mais regardez-moi ça ! / Tu me passes ces dossiers ? → Passe-les-moi !',
            zh: '哎呀，快看看这像什么话！/ 把这些文件递给我！',
          },
        ],
      },
    ],
    extendedFoundations: {
      id: 'g6-ext',
      title: '【基础必补】动词词干正字法与礼貌命令式替代',
      ruleItems: [
        {
          id: 'g6-ext-r1',
          tag: '特殊拼写第一组命令式',
          tone: 'core',
          summary: 'manger → Mangeons（留 e）；acheter/lever/appeler/jeter 仅单数变 è 或双写',
          formula: 'Mangeons / Achète / Appelle',
          detail:
            '第一组特殊拼写动词变命令式（tu / nous / vous）：manger → Mange / **Mangeons**（保留 e 使 g 读 [ʒ]）/ Mangez；acheter → **Achète**（变开口音 è）/ Achetons / Achetez；se lever → **Lève-toi** / Levons-nous / Levez-vous；appeler → **Appelle** / Appelons / Appelez；jeter → **Jette** / Jetons / Jetez；préférer → **Préfère** / Préférons / Préférez（练习册 p.11 Ex 11）。',
        },
        {
          id: 'g6-ext-r2',
          tag: '第三人称指令与公共禁止',
          tone: 'rule',
          summary: '第三人称用虚拟式 Qu’il entre !；公共标示禁止用不定式 Ne pas fumer',
          formula: 'Qu’il + subj. / Ne pas + inf.',
          detail:
            '若主语是第三人称（“让他进来”），命令式无法直接表达，用虚拟式（**Qu’il entre !**）；而公共标示中的禁止或指令常用不定式：**Ne pas fumer.**（禁止吸烟）。',
        },
      ],
      examples: [
        {
          fr: 'Mangeons des légumes tous les jours, mais n’en achetons pas trop !',
          zh: '我们每天吃些蔬菜吧，但别买太多！',
        },
      ],
    },
    pitfalls: [
      {
        wrong: 'Mange-en ! / Va-y ! / Ne penses-y pas !',
        right: 'Manges-en ! / Vas-y ! / N’y pense pas !',
        reason: '肯定命令式遇 en/y 需加回 s 并用连字符；一旦变成否定命令式，代词回到动词前，动词恢复去 s 且无连字符。',
      },
      {
        wrong: 'Donne-moi-en ! / Ne t’en va pas → Ne toi en va pas !',
        right: 'Donne-m’en ! / Ne t’en va pas !',
        reason: '在 en 前 moi 缩合为 m’；否定命令式中代词放动词前，使用 te/t’，不用 toi。',
      },
    ],
    linkedTopicIds: ['topic-07', 'topic-03'],
  },
  {
    id: 'grammar-07',
    number: '第 07 讲',
    title: '疑问句三种形式与主谓倒装全解',
    subtitle: '第16课 (p.37) & Mémento grammatical (p.135–136)',
    lessons: '第16课 (p.37) / Mémento p.135–136',
    examTypes: ['八、改疑问句 (2×2=4分)', '一、单选 (15×1=15分)'],
    overview:
      '第16课重磅语法及第8大题必考项目：在书面与正式语体中用“主谓倒装”改写疑问句。需要熟练掌握代词主语简单倒装、名词主语“复指代词倒装”、第三人称元音尾动词加“-t-”、复合过去时倒装，以及特殊疑问词（Qui/Que/Quel/Combien/Où/Quand/Comment/Pourquoi）的精准替换。',
    quickTakeaways: [
      {
        id: 'g7-q1',
        tag: '简单 vs 复合倒装',
        memoryLine: '代词主语直接互换；名词主语留在前面不动，动词后补性数一致第三人称代词。',
        formula: 'V-代词 | N + V-il/elle',
        targetId: 'g7-s1',
      },
      {
        id: 'g7-q2',
        tag: '-t- 增音与复合时态',
        memoryLine: '-e/-a 尾接 il/elle/on 必加 -t-；复合时态只倒助动词，代词式 se 不拆开。',
        formula: 'V-t-il / s’est-elle PP',
        targetId: 'g7-s1',
      },
      {
        id: 'g7-q3',
        tag: '特殊疑问 2×2 矩阵',
        memoryLine: '物作主语只能用 Qu’est-ce qui；介词后指物用 quoi（绝不能用 que）。',
        formula: 'Qu’est-ce qui / 介词+quoi',
        targetId: 'g7-s2',
      },
      {
        id: 'g7-q4',
        tag: 'Pourquoi 与否定倒装',
        memoryLine: 'Pourquoi 后必用复合倒装；est-ce que 与倒装禁并用；否定 ne V-代词 pas。',
        formula: 'Pourquoi + N + V-il ?',
        targetId: 'g7-ext',
      },
    ],
    sections: [
      {
        id: 'g7-s1',
        title: '一、一般疑问句三式与主谓倒装核心规则',
        badge: '第16课核心',
        ruleItems: [
          {
            id: 'g7-s1-r1',
            tag: '一般疑问句三式',
            tone: 'core',
            summary: '语调句 / Est-ce que / 主谓倒装三种正式度递进形式',
            formula: '语调 / Est-ce que / 倒装',
            detail:
              '以 Tu veux partir. 为例：① 语调句（Tu veux partir ?）；② Est-ce que 句（Est-ce que tu veux partir ?）；③ 主谓倒装（Veux-tu partir ?）。注意 est-ce que 与倒装绝不能并用。',
          },
          {
            id: 'g7-s1-r2',
            tag: '简单倒装（代词主语）',
            tone: 'rule',
            summary: '人称代词 / ce / on 直接与变位动词互换，中间加连字符“-”',
            formula: '变位动词 - 代词',
            detail:
              '当主语为人称代词、ce 或 on 时，把变位动词与主语代词位置互换，中间用连字符“-”连接（课本 p.37 Ex 6）。',
            quickExample: 'Prenez-vous le 215 ? / Peut-on mettre la table devant la fenêtre ?',
          },
          {
            id: 'g7-s1-r3',
            tag: '复合倒装（名词主语）',
            tone: 'warning',
            summary: '名词主语留前面不动，动词后复指对应第三人称代词',
            formula: '名词 + 动词(-t)-il/elle/ils/elles',
            detail:
              '**名词主语留在句首（或在疑问副词之后）不动**，在变位动词后面加上与该名词**性数一致的第三人称代词（il, elle, ils, elles）**并用连字符连接（练习册 p.28）。',
            quickExample: 'À quel étage le nouveau bureau se trouve-t-il ?',
          },
          {
            id: 'g7-s1-r4',
            tag: '“-t-”增音铁律',
            tone: 'exception',
            summary: '动词以 -e / -a 结尾且倒装 il/elle/on → 中间必加 -t-',
            formula: '动词-t-il / elle / on',
            detail:
              '当倒装的主语代词为 **il, elle, on**，且变位动词以元音字母 **-e** 或 **-a**（最常见如 parle, reste, habite, a, va）结尾时，必须在动词和代词之间加 **-t-**。特别牢记 **il y a → y a-t-il !**',
            quickExample: 'Où va-t-on ? / Que regarde-t-il ? / Y a-t-il du fromage ?',
          },
          {
            id: 'g7-s1-r5',
            tag: '复合时态与代词式倒装',
            tone: 'rule',
            summary: '复合时态只倒助动词（分词留后）；代词式动词不拆开 se',
            formula: 'se + 助V-代词 + PP',
            detail:
              '复合时态与代词式动词倒装时，只倒装**助动词**（及前置的代词），过去分词留在后面！',
            quickExample: 'Avec qui s’est-elle fiancée ? / Comment les femmes s’en vont-elles ?',
          },
        ],
        tables: [
          {
            caption: '不同主语与时态的倒装模板表',
            headers: ['原句结构', '倒装规则', '标准倒装范例'],
            rows: [
              ['代词主语（辅音尾）', '动词-代词', 'Tu veux en changer. → Veux-tu en changer ?'],
              ['il / elle / on + -e / -a 尾动词', '动词-t-il/elle/on', 'Elle préfère ce bureau. → Que préfère-t-elle ? / On va où ? → Où va-t-on ?'],
              ['名词主语（单/复）', '名词 + 动词(-t)-il/elle/ils/elles', 'Fernand rencontre Pascal. → Où Fernand rencontre-t-il Pascal ?'],
              ['复合过去时（avoir/être）', '助动词-代词 + 过去分词', 'Vous lui avez donné 15 €. → Combien lui avez-vous donné ?'],
              ['代词式动词（se...）', 'se + 动词-代词（不可拆开 se）', 'Ils se voient demain. → Quand se voient-ils ?'],
              ['第一人称 je 特殊倒装', '尽量避免，特例可用 Puis-je / Ai-je / Suis-je / Dois-je', 'Je peux entrer ? → Puis-je entrer ? / Où dois-je m’adresser ?'],
            ],
          },
        ],
        examples: [
          {
            fr: 'Est-ce que tu sais où est le bureau de Nicole ? → Sais-tu où est le bureau de Nicole ?',
            zh: '你知道尼科尔的办公室在哪儿吗？',
          },
          {
            fr: 'Depuis combien de temps Benoît travaille-t-il dans cette agence ?（练习册 p.28）',
            zh: '伯努瓦在这家旅行社工作多久了？（疑问词组+名词主语+动词-t-il）',
          },
          {
            fr: 'Les jeunes rentrent à la maison quand ? → Quand les jeunes rentrent-ils à la maison ?',
            zh: '年轻人们什么时候回家？',
          },
        ],
      },
      {
        id: 'g7-s2',
        title: '二、特殊疑问词系统与“主语/宾语”辨析（课本 p.37 & p.135）',
        badge: '高分关键',
        ruleItems: [
          {
            id: 'g7-s2-r1',
            tag: '指人主语 vs 宾语',
            tone: 'core',
            summary: '人作主语用 Qui（不倒装三单）；人作宾语用 Qui est-ce que / Qui + 倒装',
            formula: 'Qui V ? ≠ Qui N V-il ?',
            detail:
              '• 提问**人作主语**：**Qui ... ? / Qui est-ce qui ... ?**（动词永远三单，**不倒装**！如 Qui cherche Pascal ? 谁在找帕斯卡尔？）\n• 提问**人作宾语**：**Qui est-ce que ... ? / Qui + 倒装？**（如 Qui Pascal cherche-t-il ? 帕斯卡尔在找谁？——有另一主语且倒装，故 Qui 为宾语）。',
          },
          {
            id: 'g7-s2-r2',
            tag: '指物主语 vs 宾语',
            tone: 'warning',
            summary: '物作主语只能用 Qu’est-ce qui；物作宾语用 Qu’est-ce que / Que + 倒装',
            formula: 'Qu’est-ce qui (主) ≠ Que (宾)',
            detail:
              '• 提问**物作主语**：**Qu’est-ce qui ... ?**（动词永远三单，绝不能单独用 Que 或 Quoi 做主语！）如 Qu’est-ce qui met Nicole en colère ?\n• 提问**物作宾语**：**Qu’est-ce que ... ? / Que + 倒装？**（不能用 quoi 放句首直接倒装！）如 Que fait-on ? / Qu’est-ce qu’il a choisi ?',
          },
          {
            id: 'g7-s2-r3',
            tag: '介词后疑问词',
            tone: 'exception',
            summary: '介词后指人用 qui，指物必须用 quoi（严禁用 que）',
            formula: '介词 + qui / quoi',
            detail:
              '介词 + **qui**（指人：À qui penses-tu ? / Avec qui travaille-t-il ?）或介词 + **quoi**（指物，**不可用 que**！：De quoi demain sera-t-il fait ? / À quoi tu joues ?）。',
          },
          {
            id: 'g7-s2-r4',
            tag: '疑问形容词 quel 配合',
            tone: 'core',
            summary: 'quel / quelle / quels / quelles 须与所修饰名词性数一致',
            formula: 'quel(le)(s) + N',
            detail:
              '须与所修饰名词性数配合：Quel bureau choisit-elle ? / Quelle robe préfères-tu ? / Quels plats commandez-vous ? / À quelle heure la réunion aura-t-elle lieu ?',
          },
        ],
        tables: [
          {
            caption: '特殊疑问句 2×2 核心矩阵（Mémento p.135 + 练习册 p.21）',
            headers: ['提问语义', '指人 (Personne)', '指物 (Chose)'],
            rows: [
              ['作主语 (Sujet)', 'Qui + 动词(三单) / Qui est-ce qui + 动词', 'Qu’est-ce qui + 动词(三单)（仅此形式！）'],
              ['作直接宾语 (COD)', 'Qui est-ce que ... / Qui + 倒装', 'Qu’est-ce que ... / Que + 倒装 / ... quoi ?'],
              ['介词后 (COI/状语)', '介词 + qui（À qui... ? De qui... ?）', '介词 + quoi（À quoi... ? De quoi... ?）'],
            ],
          },
        ],
        examples: [
          {
            fr: 'La taille de son bureau met Nicole en colère. → Qu’est-ce qui met Nicole en colère ?（练习册 p.21）',
            zh: '办公室的大小让尼科尔生气。→ 是什么让尼科尔生气？（物作主语只能用 Qu’est-ce qui）',
          },
          {
            fr: 'Qui cherche Pascal ?（谁找帕斯卡尔？）≠ Qui Pascal cherche-t-il ?（帕斯卡尔找谁？）（课本 p.37）',
            zh: '区分谁是主语：无倒装则 Qui 是主语；后面有 Pascal 且倒装，则 Qui 是宾语。',
          },
        ],
      },
    ],
    extendedFoundations: {
      id: 'g7-ext',
      title: '【基础必补】疑问副词与名词主语的位置细节',
      ruleItems: [
        {
          id: 'g7-ext-r1',
          tag: 'Pourquoi 必用复合倒装',
          tone: 'warning',
          summary: '“疑问词 + 名词 + 动词-代词”永远正确；Pourquoi 后严禁“动词+名词”',
          formula: 'Pourquoi + N + V-il/ils ?',
          detail:
            '使用特殊疑问词（Où, Quand, Comment, Pourquoi, Combien）且主语为名词时：① **疑问词 + 名词主语 + 动词-代词**（Où Fernand rencontre-t-il Pascal ?）在所有情况下都 100% 正确；② 仅部分简短句且谓语无直接宾语时，疑问词（除 Pourquoi 外）也可直接“疑问词 + 动词 + 名词主语”（Où est le bureau ? / Quand partent tes parents ?）。**特别是 Pourquoi 后绝对不能直接“动词+名词”**（只能说 Pourquoi ces gens partent-ils ?）。',
        },
        {
          id: 'g7-ext-r2',
          tag: 'Que 倒装与否定倒装',
          tone: 'core',
          summary: 'Que 可直接接动词+名词（Que fait Benoît ?）；否定倒装 ne V-代词 pas',
          formula: 'ne + V-代词 + pas ?',
          detail:
            'Que 倒装时若动词后紧跟长名词主语且无宾语，可将名词放后面（Que fait Benoît ?），但若用 Qu’est-ce que 则不倒装（Qu’est-ce que Benoît fait ?）。否定倒装词序：ne 在动词前，pas 在倒装代词后。',
        },
      ],
      examples: [
        {
          fr: 'Pourquoi le client n’est-il pas content ?（练习册 p.28，含否定倒装：ne 在动词前，pas 在倒装代词后！）',
          zh: '为什么客人不高兴？（否定倒装词序：ne + 动词-代词 + pas）',
        },
      ],
    },
    pitfalls: [
      {
        wrong: 'Pourquoi partent ces gens ? / Où habite-il ?',
        right: 'Pourquoi ces gens partent-ils ? / Où habite-t-il ?',
        reason: 'Pourquoi 后必须使用复合倒装（名词+动词-代词）；动词以 -e 结尾接 il 时必须加 -t-。',
      },
      {
        wrong: 'Que met Nicole en colère ?（想问“什么让尼科尔生气”）/ De que parles-tu ?',
        right: 'Qu’est-ce qui met Nicole en colère ? / De quoi parles-tu ?',
        reason: '物作主语只能用 Qu’est-ce qui；介词后指物用 quoi，不用 que。',
      },
      {
        wrong: 'Quand est-ce que partent-ils ? / Il va où-t-il ?',
        right: 'Quand partent-ils ? (或 Quand est-ce qu’ils partent ?)',
        reason: 'est-ce que 和主谓倒装绝不能同时使用！二选一。',
      },
    ],
    linkedTopicIds: ['topic-08'],
  },
  {
    id: 'grammar-08',
    number: '第 08 讲',
    title: '第13–16课核心动词变位与高频时态全梳理',
    subtitle: 'boire / manger / prendre / mourir + être en train de + 过去/将来时态',
    lessons: '第13课 (p.6) / 第15课 / 第16课 (p.37) / Mémento p.137–138',
    examTypes: ['一、单选 (15×1=15分)', '二、选词填空 (10×1=10分)', '八、改写句子'],
    overview:
      '词汇选填与单项选择极度依赖动词变位精准拼写，特别是第13课强调的 boire（三词干）与 manger（保留 e），练习册第15课强调的 mourir，以及第16课的 être en train de + inf.。同时附上期末必备的基础四大时态对照。',
    quickTakeaways: [
      {
        id: 'g8-q1',
        tag: '六大必考动词族',
        memoryLine: 'boire 三词干、-ger nous 留 e、acheter 变 è、mourir 配 être、prendre 与 servir 族。',
        formula: 'buvons / mangeons / mort(e)',
        targetId: 'g8-s1',
      },
      {
        id: 'g8-q2',
        tag: 'être en train de',
        memoryLine: '表“此时此刻正在做”，只用现在时或未完成过去时，严禁用于复合过去时！',
        formula: 'est / était en train de',
        targetId: 'g8-s2',
      },
      {
        id: 'g8-q3',
        tag: '近将 · 近过 · 复过',
        memoryLine: 'aller+inf. / venir de+inf. / avoir·être+PP（全部代词式+14位移词用 être）。',
        formula: 'aller / venir de / être PP',
        targetId: 'g8-s2',
      },
      {
        id: 'g8-q4',
        tag: '无人称与配合',
        memoryLine: 'il faut/reste/y a 动词永单数；代词式 se 作直宾配合，作间宾不配合。',
        formula: 'il reste ≠ ils restent',
        targetId: 'g8-ext',
      },
    ],
    sections: [
      {
        id: 'g8-s1',
        title: '一、本学期必考不规则与特殊拼写动词变位表',
        badge: '单选/选词高频',
        ruleItems: [
          {
            id: 'g8-s1-r1',
            tag: 'boire 三词干',
            tone: 'core',
            summary: 'boi-（单数）/ buv-（nous, vous）/ boiv-（三复）；过去分词 bu',
            formula: 'bois / buvons / boivent',
            detail:
              'boire（喝）现在时有**三种词干**：boi-（je bois, tu bois, il boit）、buv-（nous buvons, vous buvez）、boiv-（ils/elles boivent）；复合过去分词 **bu**（J’ai bu）。',
          },
          {
            id: 'g8-s1-r2',
            tag: '-ger 动词 nous 留 e',
            tone: 'warning',
            summary: 'manger / déménager / changer / ranger 在 nous 加 -ons 前保留 e',
            formula: 'nous mangeons',
            detail:
              '以 **-ger** 结尾的动词在 nous 人称后加 -ons 时必须保留字母 **e**，使 g 保持 [ʒ] 音（未完成过去时 je mangeais 亦然）。同类动词：**déménager** → nous déménageons, **changer** → nous changeons, **ranger** → nous rangeons。',
          },
          {
            id: 'g8-s1-r3',
            tag: '开口音 è 与双写 l/t',
            tone: 'rule',
            summary: '单数与三复改 è 或双写 l/t；nous / vous 保持原样',
            formula: 'j’achète / nous achetons',
            detail:
              'acheter / se lever / préférer / répéter / appeler / jeter（练习册 p.11 Ex 11）：单数与三复人称（开口音节）需要加音符 è 或双写 l/t，而 **nous / vous** 保持原样：j’achète / nous achetons；je me lève / nous nous levons；je préfère / nous préférons；j’appelle / nous appelons；je jette / nous jetons。',
          },
          {
            id: 'g8-s1-r4',
            tag: 'mourir 变位与 être',
            tone: 'exception',
            summary: 'je meurs / nous mourons / ils meurent；复合过去时用 être + mort(e)(s)',
            formula: 'il est mort / mourir de chaud',
            detail:
              'mourir（死；练习册 p.14 Ex 3：mourir de chaud/froid/rire/peur）：je meurs, tu meurs, il meurt, nous mourons, vous mourez, ils meurent；复合过去时用助动词 **être**，过去分词 **mort(e)(s)**（Il est mort.）。',
          },
          {
            id: 'g8-s1-r5',
            tag: 'prendre 族',
            tone: 'core',
            summary: '单数去 d 留 s；nous prenons；ils prennent；过去分词 pris',
            formula: 'prends / prenons / prennent',
            detail:
              'prendre 族（prendre, apprendre, comprendre）：je prends, tu prends, il prend, nous prenons, vous prenez, ils prennent；过去分词 **pris**。',
          },
          {
            id: 'g8-s1-r6',
            tag: 'servir / partir 族',
            tone: 'core',
            summary: '单数去掉词干末尾辅音，复数恢复',
            formula: 'je sers / nous servons',
            detail:
              'servir / partir / sortir / dormir 族：单数去掉词干末尾辅音（je sers, tu sers, il sert；je pars, il part；je sors, il sort；je dors, il dort），复数恢复（nous servons, vous servez, ils servent）。',
          },
        ],
        tables: [
          {
            caption: '第13–16课高频不规则动词直陈式现在时 & 过去分词速查',
            headers: ['动词原形', 'je / tu / il(elle)', 'nous / vous', 'ils / elles', '过去分词 & 助动词'],
            rows: [
              ['boire', 'bois / bois / boit', 'buvons / buvez', 'boivent', '(avoir) bu'],
              ['manger', 'mange / manges / mange', 'mangeons / mangez', 'mangent', '(avoir) mangé'],
              ['prendre', 'prends / prends / prend', 'prenons / prenez', 'prennent', '(avoir) pris'],
              ['mourir', 'meurs / meurs / meurt', 'mourons / mourez', 'meurent', '(être) mort(e)'],
              ['servir', 'sers / sers / sert', 'servons / servez', 'servent', '(avoir) servi'],
              ['mettre', 'mets / mets / met', 'mettons / mettez', 'mettent', '(avoir) mis'],
              ['se plaindre', 'me plains / te plains / se plaint', 'nous plaignons / vous plaignez', 'se plaignent', '(être) plaint(e)'],
              ['pouvoir / vouloir', 'peux(veux) / peux / peut(veut)', 'pouvons(voulons) / pouvez(voulez)', 'peuvent(veulent)', '(avoir) pu / voulu'],
              ['savoir / devoir', 'sais(dois) / sais / sait(doit)', 'savons(devons) / savez(devez)', 'savent(doivent)', '(avoir) su / dû'],
              ['venir / revenir', 'viens / viens / vient', 'venons / venez', 'viennent', '(être) venu(e)'],
            ],
          },
        ],
        examples: [
          {
            fr: 'Nous mangeons souvent du poisson, mais ils ne boivent pas de vin.（课本 p.6）',
            zh: '我们经常吃鱼，但他们不喝酒。',
          },
          {
            fr: 'Avec cette chaleur, nous mourons de chaud dans le bureau !（练习册 p.14）',
            zh: '这么热，我们在办公室里快热死了！',
          },
        ],
      },
      {
        id: 'g8-s2',
        title: '二、正在进行 être en train de 与四大基础时态',
        badge: '第16课 & Mémento',
        ruleItems: [
          {
            id: 'g8-s2-r1',
            tag: '正在进行 être en train de',
            tone: 'exception',
            summary: '强调正在进行，严禁用于复合过去时（过去进行用未完成过去时）',
            formula: 'être en train de + inf.',
            detail:
              '**être en train de + 动词不定式**（第16课 p.37）：强调“此时此刻正在进行的动作”（相当于英语进行时）。可用在直陈式现在时或未完成过去时中：Nicole est en train de ranger des dossiers. / Pascal et Julie sont en train de déplacer des meubles. **课本硬性警示：“être en train de” 不能用于复合过去时！**（不能说 *J’ai été en train de faire...）',
          },
          {
            id: 'g8-s2-r2',
            tag: '最近将来时',
            tone: 'core',
            summary: 'aller（现在时）+ 动词不定式，表马上或计划要做',
            formula: 'aller + inf.',
            detail:
              '最近将来时（futur proche）：Je vais prendre du poisson. / Tu vas bien t’amuser.',
          },
          {
            id: 'g8-s2-r3',
            tag: '最近过去时',
            tone: 'core',
            summary: 'venir（现在时）+ de + 动词不定式，表刚刚发生',
            formula: 'venir de + inf.',
            detail:
              '最近过去时（passé récent）：Le directeur vient de renoncer à son projet.',
          },
          {
            id: 'g8-s2-r4',
            tag: '复合过去时与 être',
            tone: 'rule',
            summary: '全部代词式动词 + 14 个位移/状态动词用 être 且过去分词性数配合',
            formula: 'être + PP(性数配合)',
            detail:
              '复合过去时（passé composé）：avoir / être + 过去分词。使用 **être** 作助动词的动词包括：**全部代词式动词**（se lever, s’installer, s’occuper, se plaindre 等）以及 **14 个位移/状态动词及其衍生词**（aller, venir, revenir, devenir, arriver, partir, entrer, rentrer, sortir, monter, descendre, rester, tomber, naître, mourir, passer [不及物]）。用 être 时过去分词要与主语性数配合（Elle est arrivée. / Ils se sont rencontrés.）。',
          },
        ],
        examples: [
          {
            fr: '– Tu as envoyé le fax ? – Non, je suis en train de l’envoyer.（练习册 p.21 Ex 4）',
            zh: '——你发传真了吗？——没有，我正在发。（代词放在不定式 l’envoyer 前，合并缩合 de l’）',
          },
          {
            fr: 'Je viens de finir mon travail et je vais aller au marché.',
            zh: '我刚干完活，马上要去菜市场。',
          },
        ],
      },
    ],
    extendedFoundations: {
      id: 'g8-ext',
      title: '【基础必补】动词词类与无人称结构（Mémento p.137）',
      ruleItems: [
        {
          id: 'g8-ext-r1',
          tag: '无人称动词永远单数',
          tone: 'warning',
          summary: 'il faut / il reste / il y a / il fait 即使后接复数，动词也永远单数',
          formula: 'il reste + 复数名词',
          detail:
            '无人称动词（永远只用第三人称单数 il）：Il faut + inf./nom（必须/需要：Il faut du pain. / Il faut toujours faire le 00.）；Il reste + nom（还剩下：Il ne reste que trois bureaux.）；Il y a（有：Il y a du monde. / Il n’y a pas de fromage.）；Il fait chaud / froid（天气冷暖）。注意：即使后面名词是复数，il faut / il reste / il y a 中的动词**永远保持单数**！',
        },
        {
          id: 'g8-ext-r2',
          tag: '代词式过去分词配合',
          tone: 'rule',
          summary: 'se 作直宾配合；se 作间宾（或后有直宾）不配合',
          formula: 'se sont vues ≠ se sont téléphoné',
          detail:
            '代词式动词复合过去时配合细分（Mémento p.138）：当自反代词作**直接宾语**时配合（Elles se sont vues. 她们互相看见了）；当自反代词作**间接宾语**（如后面还有直接宾语）时不配合（Elles se sont téléphoné. / Elles se sont acheté des robes. 她们给自己买了裙子）。',
        },
      ],
      examples: [
        {
          fr: 'Il ne reste que trois bureaux libres et il faut tout ranger aujourd’hui.',
          zh: '只剩下三间空办公室了，今天必须把一切整理好。',
        },
      ],
    },
    pitfalls: [
      {
        wrong: 'Hier, j’ai été en train de manger quand il a téléphoné. / Nous mangons du fromage.',
        right: 'Hier, j’étais en train de manger quand il est arrivé. / Nous mangeons du fromage.',
        reason: 'être en train de 不能用于复合过去时（过去正在进行用未完成过去时 étais）；manger 变 nous 时需保留 e。',
      },
      {
        wrong: 'Il restent trois places libres. / Elles se sont téléphonées.',
        right: 'Il reste trois places libres. / Elles se sont téléphoné.',
        reason: '无人称 il reste 动词永远单数；se téléphoner 中 se 是间接宾语（téléphoner à qn），过去分词不配合。',
      },
    ],
    linkedTopicIds: ['topic-09', 'topic-10'],
  },
];
