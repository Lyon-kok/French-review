import type { LessonUnit } from './types';

export const LESSONS: LessonUnit[] = [
  {
    lessonNum: 13,
    dossier: 'Dossier 7 · 餐饮文化与点餐',
    titleFr: 'Le client est roi !',
    titleZh: '顾客就是上帝！',
    pageRef: '第 13 课核心情景与句型精编（对应教材 p.2–11）',
    summary:
      '帕斯卡尔（Pascal）在新餐厅 Le Sybarite 当服务员，一边在家里和朱莉（Julie）、伯努瓦（Benoît）模拟点餐，一边在餐厅闹出牛排熟度与卡芒贝尔奶酪误当石膏的趣事。核心考察三类冠词（定/不定/部分冠词）、否定零数量 de、boire/manger 变位与 en 的初步引入。',
    grammarFocus: ['定冠词/不定冠词/部分冠词', '否定句零数量 de', '动词 boire / manger', '代词 en 与频率表达'],
    scenes: [
      {
        sceneTitle: '情景一：餐桌角色扮演（点餐与三类冠词对比）',
        lines: [
          {
            id: 'l13-s1-1',
            speaker: 'Pascal',
            stageDirection: '假装端着盘子为朋友上菜',
            fr: 'Le poisson pour Madame… et la viande pour Monsieur !',
            zh: '女士的鱼……以及先生的肉！',
            highlights: [
              {
                phrase: 'Le poisson',
                category: 'article',
                note: '特指眼前已点好/端上桌的那份鱼，用定冠词 le（阴性 viande 用 la）。',
                grammarChapterId: 'grammar-01',
              },
              {
                phrase: 'la viande',
                category: 'article',
                note: 'viande 为阴性单数，此处指已确认的那份肉，用定冠词 la。',
                grammarChapterId: 'grammar-01',
              },
            ],
          },
          {
            id: 'l13-s1-2',
            speaker: 'Pascal',
            fr: 'Du pain pour Madame ? – Ah non, Madame ne mange pas de pain.',
            zh: '女士要些面包吗？——啊不，女士不吃面包。',
            highlights: [
              {
                phrase: 'Du pain',
                category: 'article',
                note: '提供不可数食物的一部分，用阳性部分冠词 du（de + le）。',
                grammarChapterId: 'grammar-01',
              },
              {
                phrase: 'ne mange pas de pain',
                category: 'negation',
                note: '否定句表示零数量时，部分冠词 du 降级为 de。',
                grammarChapterId: 'grammar-05',
              },
            ],
          },
          {
            id: 'l13-s1-3',
            speaker: 'Benoît & Julie',
            fr: 'Monsieur prend de l’eau gazeuse ? – Oui, un peu d’eau gazeuse, et pour moi, de l’eau plate.',
            zh: '先生喝气泡水吗？——是的，来一点气泡水；我要静水（无气矿泉水）。',
            highlights: [
              {
                phrase: 'de l’eau',
                category: 'article',
                note: 'eau（水，阴性）以元音开头，部分冠词用 de l’。',
                grammarChapterId: 'grammar-01',
              },
              {
                phrase: 'un peu d’eau',
                category: 'article',
                note: '数量副词 un peu 后直接加 de/d’，不保留部分冠词。',
                grammarChapterId: 'grammar-02',
              },
            ],
          },
          {
            id: 'l13-s1-4',
            speaker: 'Julie & Pascal',
            fr: 'Il y a des légumes ? – Non, il n’y a pas de légumes. J’ai oublié d’en faire.',
            zh: '有蔬菜吗？——哎呀没有，没有蔬菜，我忘了做了。',
            highlights: [
              {
                phrase: 'des légumes',
                category: 'article',
                note: '复数部分/不定冠词 des（légume 为阳性）。',
                grammarChapterId: 'grammar-01',
              },
              {
                phrase: 'pas de légumes',
                category: 'negation',
                note: '否定零数量 il n’y a pas de + 复数名词。',
                grammarChapterId: 'grammar-05',
              },
              {
                phrase: 'd’en faire',
                category: 'pronoun',
                note: 'en 替代前面的 des légumes，放在不定式 faire 之前。',
                grammarChapterId: 'grammar-03',
              },
            ],
          },
          {
            id: 'l13-s1-5',
            speaker: 'Benoît & Pascal',
            fr: 'Et le pourboire, c’est compris dans le menu ? – Pas besoin de pourboire, mais il y a la vaisselle à faire !',
            zh: '那小费包含在套餐里吗？——不需要小费，不过还有碗要洗！',
            highlights: [
              {
                phrase: 'dans le menu',
                category: 'preposition',
                note: '表示“包含在套餐/菜单内”，用介词 dans。',
                grammarChapterId: 'grammar-04',
              },
            ],
          },
        ],
      },
      {
        sceneTitle: '情景二：餐厅实战（牛排熟度、重做与主厨老板的争论）',
        lines: [
          {
            id: 'l13-s2-1',
            speaker: 'Un client & Pascal',
            fr: 'Garçon, ce n’est pas de la viande, ça ! – Mais si, c’est une entrecôte, Monsieur !',
            zh: '服务员，这哪算肉啊！——怎么不是呢，先生，这是一块牛排骨肉！',
            highlights: [
              {
                phrase: 'ce n’est pas de la viande',
                category: 'negation',
                note: 'être 动词（c’est）否定句中，表语前部分冠词 de la 保持不变，不降级为 de！',
                grammarChapterId: 'grammar-01',
              },
              {
                phrase: 'une entrecôte',
                category: 'article',
                note: 'entrecôte 为阴性可数名词，指一整块牛排用不定冠词 une。',
                grammarChapterId: 'grammar-01',
              },
            ],
          },
          {
            id: 'l13-s2-2',
            speaker: 'Le client & Pascal',
            fr: 'J’ai demandé une entrecôte bleue ! – Ne vous inquiétez pas, je vais en chercher une autre.',
            zh: '我要的是三分熟（极生）的牛排！——您别担心，我马上去给您换一份。',
            highlights: [
              {
                phrase: 'Ne vous inquiétez pas',
                category: 'negation',
                note: '代词式动词否定命令式：代词 vous 回到动词前，不用 toi/vous 在后。',
                grammarChapterId: 'grammar-06',
              },
              {
                phrase: 'en chercher une autre',
                category: 'pronoun',
                note: 'en 替代 entrecôte，数量/单数修饰成分 une autre 留在后面。',
                grammarChapterId: 'grammar-03',
              },
            ],
          },
          {
            id: 'l13-s2-3',
            speaker: 'Le cuisinier & Pascal',
            fr: 'Sois plus précis dans tes commandes ! Tu écris bleu, à point ou bien cuit, d’accord ? – D’accord, mais tu en prépares une autre.',
            zh: '写点菜单时要更准确些！标明极生、五分熟还是全熟，好吗？——好，不过你再重做一份吧。',
            highlights: [
              {
                phrase: 'Sois plus précis',
                category: 'negation',
                note: 'être 的 tu 人称不规则命令式：sois！',
                grammarChapterId: 'grammar-06',
              },
            ],
          },
          {
            id: 'l13-s2-4',
            speaker: 'Fernand（老板）',
            fr: 'Du poisson, de la viande, du fromage ! Quel gâchis ! Le client est roi, et moi, je suis le roi des pigeons ?',
            zh: '又是鱼、又是肉、又是奶酪！多大的浪费！顾客是上帝，那我就是头号冤大头吗？',
            highlights: [
              {
                phrase: 'Du poisson, de la viande, du fromage',
                category: 'article',
                note: '连续列举三类典型餐饮部分冠词：阳性 du poisson/fromage，阴性 de la viande。',
                grammarChapterId: 'grammar-01',
              },
            ],
          },
        ],
      },
    ],
    notes: [
      {
        num: 1,
        title: '法国餐厅小费 (le pourboire) 制度',
        content: '法国餐馆和咖啡馆的账单通常已包含 15% 服务费（service compris），因此不强制另付小费；如对服务非常满意可酌情留零钱。',
      },
      {
        num: 2,
        title: '法式牛排四种熟度表达',
        content: '由生到熟依次为：bleu(e)（极生/一分熟）、saignant(e)（带血/三分熟）、à point（适中/五分熟）、bien cuit(e)（全熟）。注意形容词随 entrecôte（阴性）或 steak（阳性）配合。',
      },
      {
        num: 3,
        title: '卡芒贝尔奶酪 (le camembert) 与套餐顺序',
        content: '法餐传统顺序：Entrée（前菜）→ Plat principal（主菜）→ Fromage（奶酪）→ Dessert（甜点）。餐后常搭配一点奶酪和面包。',
      },
    ],
    readingArticle: {
      id: 'read-13',
      title: 'La cuisine française et l’ordre d’une recette',
      subtitle: '法国餐桌顺序与菜谱的时间逻辑（对应教材 p.10–11 读写主题）',
      pageRef: '第 13 课读写拓展主题',
      paragraphs: [
        {
          id: 'r13-p1',
          fr: 'Pour préparer un plat traditionnel du Midi comme la bouillabaisse, il faut d’abord préparer les ingrédients : du poisson à chair ferme, de l’huile d’olive, des tomates, des pommes de terre, de l’ail, du sel et du poivre.',
          zh: '为了制作像马赛鱼汤这样的法国南部传统名菜，首先要备齐原料：肉质紧实的鱼肉、橄榄油、番茄、土豆、大蒜、盐和胡椒。',
          highlights: [
            {
              phrase: 'd’abord',
              category: 'preposition',
              note: '时间顺序连接词（首先），p.10 考点：d’abord → ensuite / puis → enfin。',
              grammarChapterId: 'grammar-04',
            },
            {
              phrase: 'du poisson',
              category: 'article',
              note: '不可数鱼肉原料，用部分冠词 du。',
              grammarChapterId: 'grammar-01',
            },
          ],
        },
        {
          id: 'r13-p2',
          fr: 'Ensuite, versez un peu d’huile dans une grande casserole et faites revenir l’oignon à feu doux. Ajoutez les tomates coupées en morceaux, puis déposez les filets de poisson et laissez mijoter quelques minutes.',
          zh: '接着，往大炖锅里倒一点油，小火炒香洋葱。加入切块的番茄，随后放入鱼片，用小火慢炖几分钟。',
          highlights: [
            {
              phrase: 'un peu d’huile',
              category: 'article',
              note: '数量副词 un peu + d’ + 元音开头名词。',
              grammarChapterId: 'grammar-02',
            },
          ],
        },
        {
          id: 'r13-p3',
          fr: 'Enfin, servez ce plat chaud dans des assiettes creuses ! Sur une table de fête française, on met une carafe d’eau, des verres à eau et à vin, des couverts et une serviette pour chaque invité.',
          zh: '最后，把热腾腾的菜盛在深盘里端上桌！在法国节日餐桌上，会为每位客人摆放水瓶、水杯和红酒杯、刀叉餐具以及餐巾。',
          highlights: [
            {
              phrase: 'des verres à eau',
              category: 'preposition',
              note: '介词 à 表示容器的用途（verre à vin 酒杯，tasse à café 咖啡杯），不同于装有内容物的 verre de vin（一杯酒）。',
              grammarChapterId: 'grammar-04',
            },
          ],
        },
      ],
    },
  },
  {
    lessonNum: 14,
    dossier: 'Dossier 7 · 市集采购与计量',
    titleFr: 'Faisons le marché',
    titleZh: '去市场买菜',
    pageRef: '第 14 课核心情景与句型精编（对应教材 p.12–20）',
    summary:
      '清晨六点，老板费尔南带帕斯卡尔去巴黎穆夫塔尔（Mouffetard）露天市场采购食材，随后帕斯卡尔独自在肉店和水果蔬菜摊讨价还价、按斤按打购买食材。核心考察数量提问 combien de、精确量词容器、单位价格定冠词以及代词 en 的数量保留。',
    grammarFocus: ['Combien de 提问', '数量副词与精确量词', '单位价格 le kilo / la douzaine', 'en + 数量词保留'],
    scenes: [
      {
        sceneTitle: '情景一：交代采购清单（部分冠词与精确量词）',
        lines: [
          {
            id: 'l14-s1-1',
            speaker: 'Pascal & Fernand',
            fr: 'Je n’ai pas l’habitude de me lever à 6 heures du matin pour faire le marché.',
            zh: '我不习惯早上六点起床去菜市场买菜。',
            highlights: [
              {
                phrase: 'à 6 heures',
                category: 'preposition',
                note: '具体钟点前用介词 à；固定短语 faire le marché（去菜场采购）。',
                grammarChapterId: 'grammar-04',
              },
            ],
          },
          {
            id: 'l14-s1-2',
            speaker: 'Pascal & Fernand',
            fr: 'On a déjà le poisson. Je prends un peu de fromage, de la viande, des fruits et des légumes ? – Oui, prends du gruyère, du beurre, des œufs et de la crème.',
            zh: '我们已经有鱼了。那我买一点奶酪、肉、水果和蔬菜吗？——对，买些格律耶尔奶酪、黄油、鸡蛋和奶油。',
            highlights: [
              {
                phrase: 'le poisson',
                category: 'article',
                note: '“我们已经买了所需的鱼”，指特定采购项目用定冠词 le。',
                grammarChapterId: 'grammar-01',
              },
              {
                phrase: 'un peu de fromage',
                category: 'article',
                note: 'un peu de + 名词，不能写成 un peu du fromage。',
                grammarChapterId: 'grammar-02',
              },
            ],
          },
          {
            id: 'l14-s1-3',
            speaker: 'Fernand',
            fr: 'N’oublie pas ma devise : « La qualité oui, mais au meilleur prix ! »',
            zh: '别忘了我的座右铭：“质量要好，但价格要最实惠！”',
            highlights: [
              {
                phrase: 'au meilleur prix',
                category: 'preposition',
                note: 'à + le prix 缩合为 au prix，“以最优的价格”。',
                grammarChapterId: 'grammar-01',
              },
            ],
          },
        ],
      },
      {
        sceneTitle: '情景二：肉铺与水果摊讲价（combien de、en 保留数量、单价）',
        lines: [
          {
            id: 'l14-s2-1',
            speaker: 'Le boucher & Pascal',
            fr: 'Tu en prends combien ? – Je vais en prendre 10 kilos. Et tu as du veau ? – J’en ai toujours !',
            zh: '你要多少牛肋排？——我要买十公斤。你有小牛肉吗？——我这儿一直都有！',
            highlights: [
              {
                phrase: 'en prends combien',
                category: 'pronoun',
                note: 'en 替代前面提到的肉类，答句中 10 kilos 保留在句尾。',
                grammarChapterId: 'grammar-03',
              },
            ],
          },
          {
            id: 'l14-s2-2',
            speaker: 'Le boucher & Pascal',
            fr: 'Combien il en prend d’habitude, Fernand ? – Il en prend une trentaine, et ils sont en promotion aujourd’hui !',
            zh: '费尔南平常买多少块牛排？——他通常买三十来块，而且今天打折促销呢！',
            highlights: [
              {
                phrase: 'une trentaine',
                category: 'article',
                note: '约数名词 une trentaine（三十来个）在 en 后保留。',
                grammarChapterId: 'grammar-02',
              },
            ],
          },
          {
            id: 'l14-s2-3',
            speaker: 'La fruitière & Pascal',
            fr: 'Les pommes coûtent 0,80 euro le kilo. Vous en voulez combien ? – Dix kilos, et une vingtaine de kilos de pommes de terre.',
            zh: '苹果每公斤0.8欧元。您要多少？——十公斤，再来二十来公斤土豆。',
            highlights: [
              {
                phrase: 'le kilo',
                category: 'article',
                note: '单位单价前必须用定冠词 le / la（le kilo, la douzaine）。',
                grammarChapterId: 'grammar-02',
              },
              {
                phrase: 'une vingtaine de kilos',
                category: 'article',
                note: '约数名词 vingtaine 后接 de + 计量单位名词。',
                grammarChapterId: 'grammar-02',
              },
            ],
          },
          {
            id: 'l14-s2-4',
            speaker: 'Pascal & Fernand',
            fr: 'Le marché, à six heures du matin ? Tous les jours ? – Non, pas tous les jours. Il n’y en a pas le lundi !',
            zh: '早上六点去买菜？每天吗？——不，不是每天，周一没有集市！',
            highlights: [
              {
                phrase: 'Tous les jours',
                category: 'article',
                note: '频率表达“每天”，tous + les + 复数名词 jours（注意星期一每周闭市：le lundi）。',
                grammarChapterId: 'grammar-02',
              },
            ],
          },
        ],
      },
    ],
    notes: [
      {
        num: 1,
        title: '法国露天市集 (le marché) 与穆夫塔尔街',
        content: '巴黎几乎每个街区都有露天菜市场，但多数每周只在固定两三个上午开放，周一通常休市。本课实景拍摄于巴黎第五区拉丁区的 Mouffetard 传统集市。',
      },
      {
        num: 2,
        title: '购物常用计量容器词（练习册 p.7 核心）',
        content: 'un paquet de café（一包咖啡）、un pot de crème（一罐奶油）、une bouteille d’eau/de vin（一瓶水/酒）、une plaquette de beurre（一盒黄油）、une boîte de haricots（一听四季豆罐头）、une douzaine d’œufs（一打鸡蛋）、une tranche de jambon（一片火腿）。',
      },
    ],
    readingArticle: {
      id: 'read-14',
      title: 'La baguette et les habitudes alimentaires des Français',
      subtitle: '法棍面包的多种规格与传统饮食偏好（对应教材 p.20 文化点滴）',
      pageRef: '第 14 课文化阅读主题',
      paragraphs: [
        {
          id: 'r14-p1',
          fr: 'Même si beaucoup de jeunes Français préfèrent parfois les hamburgers aux biftecks frites, leurs parents restent fidèles à la cuisine traditionnelle et aiment se retrouver autour d’une table.',
          zh: '尽管许多法国年轻人有时更喜欢汉堡而不是牛排配薯条，但他们的父母大多依然忠于传统美食，喜欢一家人围坐在餐桌旁团聚。',
          highlights: [
            {
              phrase: 'beaucoup de jeunes Français',
              category: 'article',
              note: 'beaucoup de 后直接接名词短语，不出现 des。',
              grammarChapterId: 'grammar-02',
            },
          ],
        },
        {
          id: 'r14-p2',
          fr: 'En France, on compte plus de quatre-vingts sortes de pains, mais la France reste le pays de la baguette ! Avec la même pâte, les boulangers proposent des pains différents : le petit pain de 50 g pour le petit déjeuner, la ficelle de 125 g longue et fine, la baguette de 250 g dont on vend 10 millions par jour, et le bâtard ou le pain de 450 g.',
          zh: '在法国，面包的种类多达八十余种，但法国始终是法棍的国度！用同样的面团，面包师做出重量和形状各异的面包：50克早餐小面包、125克细长的法式小棍、日销一千万根的250克法棍，以及粗短法棍或450克大面包。',
          highlights: [
            {
              phrase: 'par jour',
              category: 'preposition',
              note: 'par + 单数时间名词，表示“每天 / 每周”（par jour, par semaine）。',
              grammarChapterId: 'grammar-04',
            },
          ],
        },
      ],
    },
  },
  {
    lessonNum: 15,
    dossier: 'Dossier 8 · 职场迁址与办公日常',
    titleFr: 'On déménage !',
    titleZh: '搬家！（搬迁办公室）',
    pageRef: '第 15 课核心情景与句型精编（对应教材 p.22–31）',
    summary:
      '伯努瓦所在旅行社办公楼重新分配楼层，同事们各自寻找新办公室、安装电脑和快递文件。最终大家以为伯努瓦分到了带公园景观的六楼总监办公室，推开门却发现里面空无一物！本课是全册绝对语法高峰：副代词 en / y 全面辨析与完全否定 ne...personne / ne...rien。',
    grammarFocus: ['副代词 y 全面用法', '副代词 en 五大用法', 'personne / rien 否定与主语位', 'en / y / lui / leur 辨析'],
    scenes: [
      {
        sceneTitle: '情景一：楼层搬迁说明（en / y 替代地点与事物）',
        lines: [
          {
            id: 'l15-s1-1',
            speaker: 'Benoît & Pascal',
            fr: 'Aujourd’hui, on va déménager les bureaux, alors je ne vais pas y aller en costume ! Tu ne mets pas mon blouson aujourd’hui, je peux le prendre ?',
            zh: '今天我们要搬办公室，所以我可不穿西装去了！你今天不穿我的夹克吧，我能拿去穿吗？',
            highlights: [
              {
                phrase: 'y aller',
                category: 'pronoun',
                note: 'y 替代地点“去公司/办公室”，放在不定式 aller 之前。',
                grammarChapterId: 'grammar-03',
              },
              {
                phrase: 'en costume',
                category: 'preposition',
                note: 'en + 服装表示穿着状态（en jeans, en costume），不加冠词。',
                grammarChapterId: 'grammar-04',
              },
            ],
          },
          {
            id: 'l15-s1-2',
            speaker: 'Un collègue & Benoît',
            fr: 'Je vais voir chez Nicole. Tu sais où est son bureau ? – Oui, j’en viens ! Le troisième étage passe au rez-de-chaussée, et le deuxième est transféré au sixième.',
            zh: '我去尼科尔那儿一趟。你知道她办公室在哪儿吗？——知道，我刚从那儿回来！三楼搬到底层（一楼），二楼调到六楼。',
            highlights: [
              {
                phrase: 'chez Nicole',
                category: 'preposition',
                note: '去某人办公室/家里，用介词 chez + 人名。',
                grammarChapterId: 'grammar-04',
              },
              {
                phrase: 'j’en viens',
                category: 'pronoun',
                note: 'venir de + 地点，用 en 替代“从那里来”。',
                grammarChapterId: 'grammar-03',
              },
              {
                phrase: 'au rez-de-chaussée',
                category: 'preposition',
                note: '法国建筑的底层叫 rez-de-chaussée（对应中国一楼），表示“在底层”用 au。',
                grammarChapterId: 'grammar-04',
              },
            ],
          },
        ],
      },
      {
        sceneTitle: '情景二：办公室吐槽与空室乌龙（y 放不定式前、rien、mourir de）',
        lines: [
          {
            id: 'l15-s2-1',
            speaker: 'Nicole',
            fr: 'Tu as vu la taille de l’armoire ? Je ne vais jamais y ranger tous mes dossiers ! Et en plus, je vais mourir de chaud cet hiver à côté du local de la chaudière.',
            zh: '你看到这衣柜的大小了吗？我永远也别想把所有文件都塞进去！而且紧挨着锅炉房，今年冬天我会热死的。',
            highlights: [
              {
                phrase: 'ne vais jamais y ranger',
                category: 'pronoun',
                note: 'y（替代 dans l’armoire）紧贴在不定式 ranger 前面；ne...jamais 夹住变位动词 vais。',
                grammarChapterId: 'grammar-03',
              },
              {
                phrase: 'mourir de chaud',
                category: 'preposition',
                note: '练习册高频短语：mourir de chaud / froid / rire / peur（热死/冷死/笑死/吓死）。',
                grammarChapterId: 'grammar-04',
              },
            ],
          },
          {
            id: 'l15-s2-2',
            speaker: 'Le collègue & Nicole',
            fr: 'Je peux utiliser ton ordinateur ? – Mon ordinateur, je ne l’ai pas branché. – Ça ne fait rien, j’appelle un coursier.',
            zh: '我能用下你的电脑吗？——我还没接通电源呢。——没关系，我叫个快递员吧。',
            highlights: [
              {
                phrase: 'ne l’ai pas branché',
                category: 'pronoun',
                note: '直接宾语 l’（替代 l’ordinateur）放在助动词 ai 之前；否定句 ne...pas 夹在周围。',
                grammarChapterId: 'grammar-03',
              },
            ],
          },
          {
            id: 'l15-s2-3',
            speaker: 'Le groupe & Benoît',
            fr: 'Le bureau au sixième étage est complètement vide ! Personne n’y travaille encore, et Benoît n’a rien compris !',
            zh: '六楼的办公室完全是空的！还没有人在里面工作，伯努瓦完全没搞懂是怎么回事！',
            highlights: [
              {
                phrase: 'Personne n’y travaille',
                category: 'negation',
                note: 'personne 做主语置于句首，动词前加 ne/n’，后面不加 pas。',
                grammarChapterId: 'grammar-05',
              },
              {
                phrase: 'n’a rien compris',
                category: 'negation',
                note: '复合过去时中，rien 夹在助动词 a 与过去分词 compris 之间。',
                grammarChapterId: 'grammar-05',
              },
            ],
          },
        ],
      },
    ],
    notes: [
      {
        num: 1,
        title: '法国楼层计算方式',
        content: '法国一楼（地面层）称为 le rez-de-chaussée，中国习惯说的“二楼”在法国叫 le premier étage（1层），因此本课中 le sixième étage 相当于中国的七楼。',
      },
      {
        num: 2,
        title: '企业组织架构核心词汇（教材 p.31）',
        content: '总裁 P.-D.G. (Président-directeur général)、人力资源部 Relations humaines（负责招聘 entretien d’embauche）、市场部 Marketing、财务行政 Gestion et Finances、生产部 Production、销售部 Commercialisation。',
      },
    ],
    readingArticle: {
      id: 'read-15',
      title: 'Les Français au travail et l’organisation de l’entreprise',
      subtitle: '法国就业人口结构与企业部门职责（对应教材 p.30–31）',
      pageRef: '第 15 课读写主题',
      paragraphs: [
        {
          id: 'r15-p1',
          fr: 'En France, les actifs représentent environ 43 % de la population. Ces dernières années, un événement significatif est l’augmentation du travail féminin, tandis que la durée légale hebdomadaire du travail est passée de 39 à 35 heures en l’an 2000.',
          zh: '在法国，在职就业人口约占总人口的43%。近年来一个显著变化是女性就业率上升，而法定每周工作时长在2000年从39小时缩减至35小时。',
          highlights: [
            {
              phrase: 'de 39 à 35 heures',
              category: 'preposition',
              note: 'passer de ... à ... 表示“从……变为……”。',
              grammarChapterId: 'grammar-04',
            },
          ],
        },
        {
          id: 'r15-p2',
          fr: 'La France compte cependant une forte proportion de fonctionnaires : un actif sur quatre est un salarié de l’État. Par ailleurs, le taux de chômage et la faible proportion de syndiqués restent deux caractéristiques importantes du monde du travail.',
          zh: '此外，法国公务员比例很高：每四名就业者中就有一名国家公职人员。另一方面，较高的失业率与较低的工会会员比例也是法国职场的两大特点。',
          highlights: [
            {
              phrase: 'un actif sur quatre',
              category: 'preposition',
              note: 'sur 用于表达比例“四分之……”，即“每……中有……”。',
              grammarChapterId: 'grammar-04',
            },
          ],
        },
      ],
    },
  },
  {
    lessonNum: 16,
    dossier: 'Dossier 8 · 新室安顿与空间描述',
    titleFr: 'Benoît s’installe',
    titleZh: '伯努瓦迁入新办公室！',
    pageRef: '第 16 课核心情景与句型精编（对应教材 p.32–40）',
    summary:
      '分配失误导致伯努瓦没有办公室可去，后勤主管给他看平面图并给出三个各有槽点的选择，最后他只好选中 9 平米但采光尚可的“扫帚间”415 室。随后同事们帮他布置家具并打国际长途传真。核心考察方位介词、ne...que 限定、主谓倒装疑问句与 être en train de。',
    grammarFocus: ['方位介词与缩合', 'ne...que (= seulement)', '主谓倒装与 -t- 增音', 'être en train de + inf.'],
    scenes: [
      {
        sceneTitle: '情景一：挑选三间办公室（方位介词与 ne...que）',
        lines: [
          {
            id: 'l16-s1-1',
            speaker: 'La responsable',
            fr: 'Il ne reste que trois bureaux libres pour votre service : le 407 est en face des toilettes, à côté du local de la photocopie.',
            zh: '你们部门只剩下三间空办公室了：407 室在卫生间对面，复印室旁边。',
            highlights: [
              {
                phrase: 'ne reste que trois bureaux',
                category: 'negation',
                note: 'ne...que 表示限定“只剩下……”，此时动词依然无人称单数 reste。',
                grammarChapterId: 'grammar-05',
              },
              {
                phrase: 'en face des toilettes',
                category: 'preposition',
                note: 'en face de + les toilettes 缩合为 en face des；à côté de + le local 缩合为 à côté du。',
                grammarChapterId: 'grammar-04',
              },
            ],
          },
          {
            id: 'l16-s1-2',
            speaker: 'La responsable & Benoît',
            fr: 'Le 415, situé de l’autre côté du couloir, ne fait que 9 m², mais il a une jolie vue. – Un placard à balais ! Mais au moins, il y a une vue.',
            zh: '走廊另一侧的415室只有9平米，但风景不错。——简直是个扫帚间！不过至少有个好视野。',
            highlights: [
              {
                phrase: 'de l’autre côté du couloir',
                category: 'preposition',
                note: '复合方位介词：“在走廊的另一边”（de + le 缩合为 du）。',
                grammarChapterId: 'grammar-04',
              },
              {
                phrase: 'ne fait que 9 m²',
                category: 'negation',
                note: 'faire 此处表“面积有……”，ne fait que = fait seulement（只有9平米）。',
                grammarChapterId: 'grammar-05',
              },
            ],
          },
          {
            id: 'l16-s1-3',
            speaker: 'La responsable',
            fr: 'Alors, quel bureau choisissez-vous ? – Le 415 !',
            zh: '那么，您选哪间办公室呢？——就选415吧！',
            highlights: [
              {
                phrase: 'quel bureau choisissez-vous',
                category: 'inversion',
                note: '正式疑问句：疑问形容词 quel + 名词 + 动词-主语代词倒装。',
                grammarChapterId: 'grammar-07',
              },
            ],
          },
        ],
      },
      {
        sceneTitle: '情景二：发传真与整理房间（être en train de、倒装与方位摆放）',
        lines: [
          {
            id: 'l16-s2-1',
            speaker: 'Laurent & Benoît',
            fr: 'Je suis en train de passer un fax en Argentine, mais ça se bloque. – Tu l’envoies où ? Pour l’étranger, il faut toujours faire le 00 avant le numéro.',
            zh: '我正在往阿根廷发传真，但卡住了。——你往哪儿发？打往国外必须先拨00再拨号码。',
            highlights: [
              {
                phrase: 'suis en train de passer',
                category: 'article',
                note: 'être en train de + inf. 强调“正在做某事”，不能用于复合过去时。',
                grammarChapterId: 'grammar-08',
              },
              {
                phrase: 'en Argentine',
                category: 'preposition',
                note: '以元音开头的国家名 Argentine（阴性）前用介词 en。',
                grammarChapterId: 'grammar-04',
              },
            ],
          },
          {
            id: 'l16-s2-2',
            speaker: 'Les collègues & Benoît',
            fr: 'Tu mets cette chaise dans le coin, près de l’armoire, le lampadaire derrière la porte, et je vais mettre les dossiers au-dessus de l’armoire.',
            zh: '你把这把椅子放在角落、衣柜旁，落地灯放门后，而我把文件盒放到衣柜顶上。',
            highlights: [
              {
                phrase: 'au-dessus de l’armoire',
                category: 'preposition',
                note: 'au-dessus de 表示“在…正上方（不接触或高出）”。',
                grammarChapterId: 'grammar-04',
              },
            ],
          },
          {
            id: 'l16-s2-3',
            speaker: 'Les collègues',
            fr: 'Ça va si je mets ce casier sous la fenêtre ? On peut mettre cette superbe plante dessus !',
            zh: '我把这个小文件架放在窗户底下行吗？我们还可以把这盆漂亮的植物放在上面！',
            highlights: [
              {
                phrase: 'sous la fenêtre',
                category: 'preposition',
                note: 'sous 表示“在…下面”；句末的 dessus 是方位副词“在（它）上面”，后面不加 de。',
                grammarChapterId: 'grammar-04',
              },
            ],
          },
        ],
      },
    ],
    notes: [
      {
        num: 1,
        title: '口语惯用语 tu tombes bien / coup de main',
        content: 'Tu tombes bien = 你来得正好；donner un coup de main à qn = 搭把手、帮某人忙。',
      },
      {
        num: 2,
        title: '主谓倒装书写规范（教材 p.37）',
        content: '代词主语直接“动词-代词”；名词主语则“名词 + 动词(-t)-il/elle/ils/elles”。例如：Benoît choisit-il le 415 ? / Où Nicole va-t-elle s’installer ?',
      },
    ],
    readingArticle: {
      id: 'read-16',
      title: 'Des entreprises françaises innovantes',
      subtitle: '法国创新企业文化：有机奶酪、Ubisoft 与 Méphisto（对应教材 p.40 文化点滴）',
      pageRef: '第 16 课文化阅读主题',
      paragraphs: [
        {
          id: 'r16-p1',
          fr: 'Pour rester performante, une entreprise doit toujours innover. Dans le Jura, une fromagerie moderne n’utilise que des produits biologiques pour fabriquer le traditionnel fromage comté.',
          zh: '为了保持竞争力，一家企业必须不断创新。在汝拉地区，一家现代化的奶酪厂坚持只使用有机原料来制作传统的孔泰奶酪。',
          highlights: [
            {
              phrase: 'n’utilise que des produits',
              category: 'negation',
              note: 'ne...que 限定结构，后面的复数不定冠词 des 保持原样不变 de。',
              grammarChapterId: 'grammar-05',
            },
          ],
        },
        {
          id: 'r16-p2',
          fr: 'De son côté, la société de logiciels Ubisoft crée des programmes éducatifs originaux où les collégiens apprennent les mathématiques sur des rythmes de rap, tandis que les chaussures Méphisto combinent fabrication artisanale en Lorraine et confort technologique.',
          zh: '与此同时，软件公司育碧打造出别出心裁的教育软件，让中学生跟着说唱节奏学数学；而梅菲斯托鞋业则在洛林工厂将手工制鞋工艺与科技舒适感融为一体。',
          highlights: [
            {
              phrase: 'en Lorraine',
              category: 'preposition',
              note: '法国大区 Lorraine（阴性）前用介词 en。',
              grammarChapterId: 'grammar-04',
            },
          ],
        },
      ],
    },
  },
];
