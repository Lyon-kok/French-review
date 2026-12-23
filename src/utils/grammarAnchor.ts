import { GRAMMAR_CHAPTERS } from '../data/grammar';

/**
 * Exact mapping from every question ID (142 questions across Topic 01–10)
 * to its corresponding GrammarRuleItem.id (or GrammarSection.id for table/overview items).
 */
export const QUESTION_GRAMMAR_RULE_MAP: Record<string, string> = {
  // Topic 01 — 冠词体系 (grammar-01)
  'q-t01-01': 'g1-s1-r3',
  'q-t01-02': 'g1-s2-r7',
  'q-t01-03': 'g1-s1-r3',
  'q-t01-04': 'g1-s1-r3',
  'q-t01-05': 'g1-s1-r2',
  'q-t01-06': 'g1-s2-r1',
  'q-t01-07': 'g1-s2-r1',
  'q-t01-08': 'g1-s2-r5',
  'q-t01-09': 'g1-s2-r8',
  'q-t01-10': 'g1-s2-r6',
  'q-t01-11': 'g1-s1-r3',
  'q-t01-12': 'g1-s2-r3',
  'q-t01-13': 'g1-s1-r3',
  'q-t01-14': 'g1-s1-r1',
  'q-t01-15': 'g1-ext-r1',

  // Topic 02 — 数量、量词与频率 (grammar-02 + cross refs)
  'q-t02-01': 'g2-s1-r1',
  'q-t02-02': 'g2-s1-r3',
  'q-t02-03': 'g2-s1-r4',
  'q-t02-04': 'g2-s1-r2',
  'q-t02-05': 'g2-s2-r1',
  'q-t02-06': 'g1-s2-r4',
  'q-t02-07': 'g2-s1-r3',
  'q-t02-08': 'g2-s2-r3',
  'q-t02-09': 'g2-s2-r3',
  'q-t02-10': 'g2-s2-r3',
  'q-t02-11': 'g2-ext-r3',
  'q-t02-12': 'g6-s2-r2',
  'q-t02-13': 'g2-ext-r1',
  'q-t02-14': 'g2-ext-r2',

  // Topic 03 — 副代词 en / y (grammar-03)
  'q-t03-01': 'g3-s2-r2',
  'q-t03-02': 'g3-s1-r5',
  'q-t03-03': 'g3-s2-r2',
  'q-t03-04': 'g3-s1-r4',
  'q-t03-05': 'g3-s1-r4',
  'q-t03-06': 'g3-s2-r1',
  'q-t03-07': 'g3-s2-r1',
  'q-t03-08': 'g3-s2-r1',
  'q-t03-09': 'g3-s2-r1',
  'q-t03-10': 'g3-s1-r4',
  'q-t03-11': 'g3-s2-r1',
  'q-t03-12': 'g3-s2-r1',
  'q-t03-13': 'g3-s2-r3',
  'q-t03-14': 'g3-ext-r2',
  'q-t03-15': 'g3-s1-r3',

  // Topic 04 — 代词辨析：指人 vs 指物 & 双代词 (grammar-03)
  'q-t04-01': 'g3-s3-r2',
  'q-t04-02': 'g3-s3-r2',
  'q-t04-03': 'g3-s3-r3',
  'q-t04-04': 'g3-s3-r4',
  'q-t04-05': 'g3-s1-r1',
  'q-t04-06': 'g3-ext-r1',
  'q-t04-07': 'g3-s3-r2',
  'q-t04-08': 'g3-s2-r2',
  'q-t04-09': 'g3-ext-r2',
  'q-t04-10': 'g3-ext-r2',
  'q-t04-11': 'g3-s3-r4',
  'q-t04-12': 'g3-s1-r2',
  'q-t04-13': 'g3-s3',
  'q-t04-14': 'g3-s1-r1',
  'q-t04-15': 'g3-ext-r2',

  // Topic 05 — 方位介词与高频介词 (grammar-04)
  'q-t05-01': 'g4-s1-r2',
  'q-t05-02': 'g4-s1-r2',
  'q-t05-03': 'g4-s1-r2',
  'q-t05-04': 'g4-s1-r3',
  'q-t05-05': 'g4-s1-r1',
  'q-t05-06': 'g4-s1-r2',
  'q-t05-07': 'g4-s2-r2',
  'q-t05-08': 'g4-s2-r1',
  'q-t05-09': 'g4-s2-r3',
  'q-t05-10': 'g4-s2-r3',
  'q-t05-11': 'g4-s2-r4',
  'q-t05-12': 'g4-ext-r1',
  'q-t05-13': 'g4-ext-r2',
  'q-t05-14': 'g4-s2-r3',
  'q-t05-15': 'g4-s2-r4',

  // Topic 06 — 否定句与 ne...que (grammar-05)
  'q-t06-01': 'g5-s1-r5',
  'q-t06-02': 'g5-s1-r5',
  'q-t06-03': 'g5-s1-r4',
  'q-t06-04': 'g5-s1-r4',
  'q-t06-05': 'g5-s1-r3',
  'q-t06-06': 'g5-s1-r3',
  'q-t06-07': 'g5-s1-r2',
  'q-t06-08': 'g5-s2-r1',
  'q-t06-09': 'g5-s2-r2',
  'q-t06-10': 'g5-s2-r1',
  'q-t06-11': 'g5-s1-r5',
  'q-t06-12': 'g5-ext-r2',
  'q-t06-13': 'g5-ext-r1',
  'q-t06-14': 'g5-s2-r1',

  // Topic 07 — 命令句与代词位置 (grammar-06)
  'q-t07-01': 'g6-s1-r3',
  'q-t07-02': 'g6-s1-r3',
  'q-t07-03': 'g6-s2-r3',
  'q-t07-04': 'g6-s1-r3',
  'q-t07-05': 'g6-s1-r2',
  'q-t07-06': 'g6-s1',
  'q-t07-07': 'g6-s2-r3',
  'q-t07-08': 'g6-s2-r1',
  'q-t07-09': 'g6-s2-r2',
  'q-t07-10': 'g6-s2-r2',
  'q-t07-11': 'g6-ext-r1',
  'q-t07-12': 'g6-s1-r2',
  'q-t07-13': 'g6-s1',
  'q-t07-14': 'g6-s2-r3',

  // Topic 08 — 疑问句与主谓倒装 (grammar-07)
  'q-t08-01': 'g7-s1-r3',
  'q-t08-02': 'g7-s1-r4',
  'q-t08-03': 'g7-ext-r2',
  'q-t08-04': 'g7-s1-r5',
  'q-t08-05': 'g7-s2-r4',
  'q-t08-06': 'g7-ext-r1',
  'q-t08-07': 'g7-s1-r2',
  'q-t08-08': 'g7-s1-r3',
  'q-t08-09': 'g7-s2-r2',
  'q-t08-10': 'g7-s2-r1',
  'q-t08-11': 'g7-s2-r1',
  'q-t08-12': 'g7-s1-r4',
  'q-t08-13': 'g7-s1',
  'q-t08-14': 'g7-s2-r2',

  // Topic 09 — 词类识别与动词变位
  'q-t09-01': 'g4-s1',
  'q-t09-02': 'g8-s1-r2',
  'q-t09-03': 'g4-s1',
  'q-t09-04': 'g8-s1',
  'q-t09-05': 'g1-s1',
  'q-t09-06': 'g4-s2-r2',
  'q-t09-07': 'g8-s1',
  'q-t09-08': 'g8-s1-r1',
  'q-t09-09': 'g8-s1-r2',
  'q-t09-10': 'g8-s1-r4',
  'q-t09-11': 'g8-s2-r1',
  'q-t09-12': 'g8-s1-r3',
  'q-t09-13': 'g1-s1-r2',
  'q-t09-14': 'g4-s1',

  // Topic 10 — 完形选词与阅读理解
  'q-t10-01': 'g2-s2-r1',
  'q-t10-02': 'g4-s2-r2',
  'q-t10-03': 'g4-s2-r4',
  'q-t10-04': 'g8-s1-r2',
  'q-t10-05': 'g4-s2-r3',
  'q-t10-06': 'g2-s1',
  'q-t10-07': 'g1-s1',
  'q-t10-08': 'g4-s2-r4',
  'q-t10-09': 'g8-s1',
  'q-t10-10': 'g5-s2-r1',
  'q-t10-11': 'g1-s1',
  'q-t10-12': 'g4-s2-r3',
};

const KEYWORD_MATCHERS: Record<string, Array<{ re: RegExp; anchorId: string }>> = {
  'grammar-01': [
    { re: /être|c’est|c'est|ce n’est|ce n'est/i, anchorId: 'g1-s2-r5' },
    { re: /对比/, anchorId: 'g1-s2-r6' },
    { re: /ne\s*\.\.\.\s*que|仅仅|限制/, anchorId: 'g1-s2-r8' },
    { re: /aimer|préférer|détester|情感|喜好/, anchorId: 'g1-s2-r7' },
    { re: /前置|形容词/, anchorId: 'g1-s2-r3' },
    { re: /ni\s*\.\.\.\s*ni|\bni\s+de\b/i, anchorId: 'g1-s2-r4' },
    { re: /数量|beaucoup|haricot|kilo|bouteille|combien/i, anchorId: 'g1-s2-r2' },
    { re: /零数量|否定/, anchorId: 'g1-s2-r1' },
    { re: /\bau\b|\baux\b|缩合/i, anchorId: 'g1-ext-r1' },
    { re: /de\s*\+\s*le|\bdu\s+jour/i, anchorId: 'g1-ext-r2' },
    { re: /零冠词|职业|sans|comme/i, anchorId: 'g1-ext-r3' },
    { re: /不定冠词|可数|entrecôte|\bun\b|\bune\b/i, anchorId: 'g1-s1-r2' },
    { re: /部分冠词|不可数|\bdu\b|de la|de l’|de l'/i, anchorId: 'g1-s1-r3' },
    { re: /定冠词|特指|总称/, anchorId: 'g1-s1-r1' },
  ],
  'grammar-02': [
    { re: /plupart|bien des|encore/i, anchorId: 'g2-ext-r1' },
    { re: /demi/i, anchorId: 'g2-ext-r2' },
    { re: /douzaine|vingtaine|dizaine|约数/i, anchorId: 'g2-ext-r3' },
    { re: /quelques|plusieurs|certain/i, anchorId: 'g2-s1-r2' },
    { re: /combien/i, anchorId: 'g2-s1-r1' },
    { re: /单价|价格|le kilo|la douzaine/i, anchorId: 'g2-s2-r1' },
    { re: /fois|sur deux|tous les|chaque|频率|间隔/i, anchorId: 'g2-s2-r3' },
    { re: /beaucoup|haricot|un peu|assez|trop/i, anchorId: 'g2-s1-r3' },
    { re: /容器|量词|bouteille|paquet|boîte|pot|tranche|plaquette/i, anchorId: 'g2-s1-r4' },
  ],
  'grammar-03': [
    { re: /penser à.*人|à eux|à elle|à lui|à elles|s’intéresser à.*人|重读.*à/i, anchorId: 'g3-s3-r3' },
    { re: /parler de.*人|fier de.*人|de lui|d’elle|d’eux|de elles|指人.*de/i, anchorId: 'g3-s3-r4' },
    { re: /téléphoner à|demander à|envoyer.*à|间宾|\blui\b|\bleur\b/i, anchorId: 'g3-s3-r2' },
    { re: /双代词|排序|y\s*必在\s*en|en\s*之前/i, anchorId: 'g3-ext-r2' },
    { re: /配合|过去分词|助动词|确定.*直宾|\bles\b|\ble\b|\bla\b/i, anchorId: 'g3-ext-r1' },
    { re: /不定式/, anchorId: 'g3-s2-r3' },
    { re: /revenir de|venir de|从某地/i, anchorId: 'g3-s1-r5' },
    { re: /content de|satisfait de|形容词/i, anchorId: 'g3-s1-r3' },
    { re: /aucun|数词|数量|d’autres/i, anchorId: 'g3-s1-r2' },
    { re: /s’occuper de|parler de|se plaindre de|changer de|avoir besoin de/i, anchorId: 'g3-s1-r4' },
    { re: /部分冠词|不定冠词|fromage|un\(e\)/i, anchorId: 'g3-s1-r1' },
    { re: /地点|banlieue|armoire|dans|aller à|y vais/i, anchorId: 'g3-s2-r2' },
    { re: /s’intéresser à|réfléchir à|renoncer à|tenir à|s’opposer à|se préparer à|à\s*\+/i, anchorId: 'g3-s2-r1' },
  ],
  'grammar-04': [
    { re: /s’adresser à|接\s*à/i, anchorId: 'g4-ext-r1' },
    { re: /mourir de|changer de|se plaindre de|接\s*de/i, anchorId: 'g4-ext-r2' },
    { re: /chercher|regarder|écouter|attendre|无介词/i, anchorId: 'g4-ext-r3' },
    { re: /dessus|dessous|dedans|dehors|独立副词/i, anchorId: 'g4-s1-r3' },
    { re: /en face|au-dessus|au-dessous|à côté|au fond|l’autre côté|près de|loin de/i, anchorId: 'g4-s1-r2' },
    { re: /contre|entre|devant|derrière|sur|sous|dans/i, anchorId: 'g4-s1-r1' },
    { re: /chez|boulanger|boucher|médecin|商家/i, anchorId: 'g4-s2-r2' },
    { re: /国家|城市|japon|france|chine|états-unis|argentine/i, anchorId: 'g4-s2-r1' },
    { re: /depuis|pendant|printemps|à partir de|时间|四季/i, anchorId: 'g4-s2-r3' },
    { re: /étage|rez-de-chaussée|交通|衣着|比例|en désordre/i, anchorId: 'g4-s2-r4' },
  ],
  'grammar-05': [
    { re: /\bsi\b|否定疑问/i, anchorId: 'g5-ext-r2' },
    { re: /不定式/, anchorId: 'g5-ext-r1' },
    { re: /personne.*主语|rien.*主语|做主语/i, anchorId: 'g5-s1-r4' },
    { re: /personne|rien|过去分词/i, anchorId: 'g5-s1-r5' },
    { re: /déjà|pas encore|encore|ne\s*\.\.\.\s*plus|n’y en a plus/i, anchorId: 'g5-s1-r3' },
    { re: /toujours|souvent|jamais/i, anchorId: 'g5-s1-r2' },
    { re: /ni\s*\.\.\.\s*ni/i, anchorId: 'g5-s2-r3' },
    { re: /ne\s*\.\.\.\s*que|seulement|介词|qu’en|qu’aux|reste que|保留不变/i, anchorId: 'g5-s2-r1' },
  ],
  'grammar-06': [
    { re: /m’en|t’en|双代词/i, anchorId: 'g6-s2-r2' },
    { re: /否定命令式|代词式.*否定|回到动词前|ne\s+vous|ne\s+te/i, anchorId: 'g6-s2-r3' },
    { re: /mangeons|achète|正字法|保留字母\s*e/i, anchorId: 'g6-ext-r1' },
    { re: /être|sois|soyez|avoir|ayez|savoir|sache|veuillez|不规则/i, anchorId: 'g6-s1' },
    { re: /加回\s*-?s|保留\/加回|manges-en|penses-y|envoies-en|vas-y|achètes-en/i, anchorId: 'g6-s1-r3' },
    { re: /toi|moi|后置/i, anchorId: 'g6-s2-r1' },
    { re: /去\s*-?s|第二组|prendre/i, anchorId: 'g6-s1-r2' },
  ],
  'grammar-07': [
    { re: /pourquoi|combien de temps/i, anchorId: 'g7-ext-r1' },
    { re: /否定倒装|n’est-elle|n’est-il|pas\s*放在/i, anchorId: 'g7-ext-r2' },
    { re: /qu’est-ce qui|物作主语|物作宾语|\bque\b/i, anchorId: 'g7-s2-r2' },
    { re: /qui\b|人作主语|人作宾语/i, anchorId: 'g7-s2-r1' },
    { re: /quoi|介词后/i, anchorId: 'g7-s2-r3' },
    { re: /quel|quelle|quels|quelles/i, anchorId: 'g7-s2-r4' },
    { re: /-t-|增音/i, anchorId: 'g7-s1-r4' },
    { re: /复合过去时|助动词|代词式/i, anchorId: 'g7-s1-r5' },
    { re: /名词主语|复指|nicole|fernand|les jeunes/i, anchorId: 'g7-s1-r3' },
    { re: /代词主语|简单倒装|puis-je|dois-je/i, anchorId: 'g7-s1-r2' },
  ],
  'grammar-08': [
    { re: /en train de/i, anchorId: 'g8-s2-r1' },
    { re: /间接宾语|代词式.*配合|se sont/i, anchorId: 'g8-ext-r2' },
    { re: /无人称|il reste|il faut/i, anchorId: 'g8-ext-r1' },
    { re: /boire|buv|boiv/i, anchorId: 'g8-s1-r1' },
    { re: /mangeons|rangent|voyageons|-ger/i, anchorId: 'g8-s1-r2' },
    { re: /acheter|j’achète|préférer|lever|appeler|jeter|正字法/i, anchorId: 'g8-s1-r3' },
    { re: /mourir|meurt|mourons|mort/i, anchorId: 'g8-s1-r4' },
    { re: /prendre|prenn|prenons|pris/i, anchorId: 'g8-s1-r5' },
    { re: /servir|partir|sortir|dormir/i, anchorId: 'g8-s1-r6' },
    { re: /aller\s*\+|最近将来/i, anchorId: 'g8-s2-r2' },
    { re: /venir de|最近过去/i, anchorId: 'g8-s2-r3' },
    { re: /passer|rester|être.*助动词|复合过去时/i, anchorId: 'g8-s2-r4' },
  ],
};

export function resolveGrammarAnchor(
  chapterId: string,
  hintText?: string,
  questionId?: string
): string | undefined {
  if (questionId && QUESTION_GRAMMAR_RULE_MAP[questionId]) {
    return QUESTION_GRAMMAR_RULE_MAP[questionId];
  }

  if (hintText) {
    const matchers = KEYWORD_MATCHERS[chapterId];
    if (matchers) {
      for (const m of matchers) {
        if (m.re.test(hintText)) {
          return m.anchorId;
        }
      }
    }
  }

  const chapter = GRAMMAR_CHAPTERS.find((c) => c.id === chapterId);
  return chapter?.sections[0]?.id;
}

export interface GrammarAnchorMeta {
  parentModuleId?: string;
  tag?: string;
  label: string;
  isRuleItem: boolean;
}

export function findGrammarAnchorMeta(
  chapterId: string,
  anchorId: string
): GrammarAnchorMeta | null {
  const chapter = GRAMMAR_CHAPTERS.find((c) => c.id === chapterId);
  if (!chapter) return null;

  for (const sec of chapter.sections) {
    if (sec.id === anchorId) {
      return {
        parentModuleId: undefined,
        tag: undefined,
        label: sec.title,
        isRuleItem: false,
      };
    }
    const rule = sec.ruleItems.find((r) => r.id === anchorId);
    if (rule) {
      return {
        parentModuleId: sec.id,
        tag: rule.tag,
        label: rule.summary,
        isRuleItem: true,
      };
    }
  }

  if (chapter.extendedFoundations.id === anchorId) {
    return {
      parentModuleId: undefined,
      tag: '基础必补',
      label: chapter.extendedFoundations.title,
      isRuleItem: false,
    };
  }

  const extRule = chapter.extendedFoundations.ruleItems.find((r) => r.id === anchorId);
  if (extRule) {
    return {
      parentModuleId: chapter.extendedFoundations.id,
      tag: extRule.tag,
      label: extRule.summary,
      isRuleItem: true,
    };
  }

  return null;
}
