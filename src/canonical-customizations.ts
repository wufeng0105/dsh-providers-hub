/**
 * 本 fork 相对上游的**全部归一化定制** —— 唯一声明处。
 *
 * ## 这个文件为什么存在
 *
 * 历史形态：定制散落在 `canonical-models.ts` 的多个常量、汇总表内联条目与
 * `canonicalKeyFor` 的硬编码判断里，与上游条目混写，**看不出哪些是自己的**，
 * 上游每次合并都要在几百行注释里翻找边界。
 *
 * 现在：定制集中在这里（数据），`canonical-models.ts` 只保留机制（归一化算法 +
 * 查表）。上游合并只影响机制文件，本文件**零冲突**。
 *
 * ## ⚠️ 两条硬约束
 *
 * 1. **必须零 import**：本文件与 `canonical-models.ts` 一起被浏览器客户端
 *    （esbuild）打包，任何 `node:*` 依赖都会让客户端构建失败。
 * 2. **每条定制都要有实测依据**：不得凭名字相似猜测 —— 猜错会让请求打到错的
 *    模型且无任何提示。依据写在该条注释里（一句话 + 证据出处），不写长篇。
 *
 * ## 维护指南
 *
 * - **新增定制**：加进本文件对应小节，并在 `canonical-models.ts` 的合并处
 *   无需改动（合并是自动的）。
 * - **上游已实现同一能力**：删掉本文件对应条目即可，机制不受影响。
 * - **判断某条是上游还是自己的**：上游文件里搜不到、而这里有 ⇒ 就是本地的。
 */

// ─────────────────────────────────────────────────────────────────────────────
// 1. 归一化映射（provider → realId → 规范键）
// ─────────────────────────────────────────────────────────────────────────────

/**
 * **`deepseek-flash` 家族 → DeepSeek V4.1 Flash**（六家共用）。
 *
 * 依据：用户 2026-12 确认 baizhi / monkeycode（国内 + 国际）/ qurwork /
 * minimax 两站的 `deepseek-flash` 同为 V4.1 Flash，且**带杠与不带杠两种写法**
 * 都在用。`deepseek-v4-flash`（更旧一代）键恒不同 ⇒ 不会被误吸。
 *
 * ⚠️ 六家**共用同一份常量**：复制多份会让「加一条只改一处」变成静默漏并
 * （某家自成一个孤立虚拟模型，轮换列表里永远看不到它，零报错零日志）。
 */
const DEEPSEEK_FLASH_PATCH: Readonly<Record<string, string>> = Object.freeze({
  'deepseek-flash': 'deepseek-v4-1-flash',
  'deepseekflash': 'deepseek-v4-1-flash',
})

/**
 * **Qoder 两站的 `dfmodel` → V4.1 Flash**。
 *
 * 依据：`providers-qoder.md` 记录 `dfmodel` 的 `display_name = "DeepSeek-Flash"`，
 * 上游 2026-10-20 将其改为免费；用户 2026-12 确认为 V4.1 系。
 *
 * ⚠️ 必须走补丁：qoder 走 `name` 通道，但 `DeepSeek-Flash` 归一化后是
 * `deepseek-flash`（无版本号），与主键不同 ⇒ 只靠 name 通道会落成孤立键。
 */
const QODER_DFMODEL_PATCH: Readonly<Record<string, string>> = Object.freeze({
  'dfmodel': 'deepseek-v4-1-flash',
})

/**
 * **Raccoon 的日期快照后缀**（2026-11-17 实测）。
 *
 * 上游把 `sn-deepseek-v4-1-flash` 换成了 `sn-deepseek-v4-1-flash-1017`
 * （旧 id 已不在目录里）；剥 `sn-` 后与主键不同 ⇒ 不登记就自成孤立键。
 *
 * ⚠️ 这只是**逐条取证记录**；上游按月换 build 后靠
 * {@link CUSTOM_DATE_SNAPSHOT} 的规则自动覆盖，不必再逐条加。
 */
const RACCOON_DATE_SNAPSHOT_PATCH: Readonly<Record<string, string>> = Object.freeze({
  'deepseek-v4-1-flash-1017': 'deepseek-v4-1-flash',
})

/**
 * **七牛云（qiniu）的日期快照后缀**。
 *
 * 依据：`qiniu-product.ts` 窗口表明文登记 `deepseek/deepseek-v4.1-flash-1017`
 * （在服务）；剥命名空间后是 `deepseek-v4-1-flash-1017`，与主键不同。
 */
const QINIU_DATE_SNAPSHOT_PATCH: Readonly<Record<string, string>> = Object.freeze({
  'deepseek/deepseek-v4.1-flash-1017': 'deepseek-v4-1-flash',
})

/**
 * **AStudio 的内部代号 `xdeepseek-flash-in` → V4.1 Flash**。
 *
 * 依据：`astudio-product.ts` 记录 `clientType:21` + `studioVersion:3.6.4`
 * 时目录多出该 id，实为 DeepSeek-V4.1-Flash。id 是内部代号，与任何主键都对不上。
 */
const ASTUDIO_FLASH_PATCH: Readonly<Record<string, string>> = Object.freeze({
  'xdeepseek-flash-in': 'deepseek-v4-1-flash',
})

/**
 * **Trae 的 `minimax-m4-highspeed` → `minimax-m4`**。
 *
 * 依据：用户 2026-12 确认两者是同一个 MiniMax M4（Trae 同时下发两条）。
 *
 * ⚠️ 反向守卫：`-highspeed` **不得**做成通用规则 —— 同表已有
 * `MiniMax-M2.7-Highspeed` / `Kimi-K3.1-Pro-Highspeed`，它们各有独立价格。
 */
const TRAE_MINIMAX_M4_PATCH: Readonly<Record<string, string>> = Object.freeze({
  'minimax-m4-highspeed': 'minimax-m4',
})

/**
 * 定制映射总表。与上游的 `CANONICAL_OVERRIDES` 在 `canonical-models.ts` 深合并。
 *
 * ⚠️ 同名 provider 的条目是**合并**而非覆盖：上游与本地对同一家都有补丁时，
 * 两边的条目都会生效（见 `canonical-models.ts` 的 `mergeOverrideTables`）。
 */
export const CUSTOM_OVERRIDES: Readonly<Record<string, Readonly<Record<string, string>>>> =
  Object.freeze({
    baizhi: DEEPSEEK_FLASH_PATCH,
    monkeycode: DEEPSEEK_FLASH_PATCH,
    monkeycodeintl: DEEPSEEK_FLASH_PATCH,
    qurwork: DEEPSEEK_FLASH_PATCH,
    minimax: DEEPSEEK_FLASH_PATCH,
    minimaxintl: DEEPSEEK_FLASH_PATCH,
    qoder: QODER_DFMODEL_PATCH,
    qodercn: QODER_DFMODEL_PATCH,
    raccoon: RACCOON_DATE_SNAPSHOT_PATCH,
    qiniu: QINIU_DATE_SNAPSHOT_PATCH,
    astudio: ASTUDIO_FLASH_PATCH,
    trae: TRAE_MINIMAX_M4_PATCH,
  })

// ─────────────────────────────────────────────────────────────────────────────
// 2. 展示名补齐（规范键 → 人类可读名）
// ─────────────────────────────────────────────────────────────────────────────

/**
 * 上游 `CANONICAL_NAMES` 未登记、会显示成裸键的那些。
 *
 * 依据：
 * - `minimax-m4`：qurwork 静态目录明文下发 `MiniMax-M4`，写法取自上游官方名；
 * - `codely-*`：codely 兜底表的 `name` 就是 id 原样（渠道不下发展示名），
 *   登记为首字母大写，与 `MiniMax-M4` / `GLM-5.3-Flash` 同一书写风格。
 *
 * ⚠️ Codely 一族是 Unity 团结引擎的自有规格模型，**不做任何跨渠道合并**
 * （这些 id 没有任何一家别处下发）。
 */
export const CUSTOM_NAMES: Readonly<Record<string, string>> = Object.freeze({
  'minimax-m4': 'MiniMax-M4',
  'codely-core': 'Codely-Core',
  'codely-basic': 'Codely-Basic',
  'codely-flash': 'Codely-Flash',
  'codely-air': 'Codely-Air',
  'codely-vl': 'Codely-VL',
})

// ─────────────────────────────────────────────────────────────────────────────
// 3. 日期快照规则（`<主键>-<4位数字>` 自动归并）
// ─────────────────────────────────────────────────────────────────────────────

/**
 * 日期快照后缀的**规则化识别** —— 替代「逐条登记」，防「上游按月换 build」复发。
 *
 * ## 为什么必须按渠道限定，而不是全局规则
 *
 * 上游 `aggregate-loomy-cross-channel-180.spec.ts` 的守卫要求 `buddy` 的
 * `deepseek-v4.1-flash-0731` 保持独立键 —— buddy 上没该 build 的补丁，剥了就是
 * 把不同 build 并了（用户可能被路由到不是他要的 build）。
 *
 * 而 `normalizeModelKey` 会剥 `sn-` ⇒ `raccoon` 的 `sn-…-1214` 与 `buddy` 的
 * `deepseek-v4.1-flash-1214` 归一化后是**同一个 idKey**，仅凭 id 分不开
 * 「按月换 build 的同一模型」与「并存的不同 build」⇒ 判据必须带渠道。
 *
 * ## 加一家之前必须做的事
 *
 * 读该家实测目录缓存（`~/.dsh/jet-hub/cache/model-catalog/<provider>.json`）：
 *
 * - **只有**带后缀版本（按月换 build）⇒ 可加（如 `raccoon`）；
 * - 带后缀与无后缀**并存且倍率/contextWindow 相同** ⇒ 可加（如 `trae`）；
 * - 带后缀是**独立 build**（倍率或能力不同）⇒ **不要加**，走逐条补丁登记。
 */
export const CUSTOM_DATE_SNAPSHOT: {
  readonly providers: ReadonlySet<string>
  readonly pattern: RegExp
  readonly target: string
} = Object.freeze({
  providers: new Set(['raccoon', 'trae']),
  pattern: /^deepseek-v4-1-flash-\d{4}$/,
  target: 'deepseek-v4-1-flash',
})

/**
 * 该渠道的 id 是否应作为日期快照归并到主键；命中时返回目标键。
 *
 * ⚠️ **只留这一份实现**：`canonicalKeyFor`（归一化层）与 `buildVirtualModels`
 * （聚合目录兜底层）都必须走它，否则两处判据会漂移 —— 那正是裸键静默出现的成因。
 */
export function dateSnapshotTargetOf(provider: string, idKey: string): string | undefined {
  if (!CUSTOM_DATE_SNAPSHOT.providers.has(provider)) return undefined
  if (!CUSTOM_DATE_SNAPSHOT.pattern.test(idKey)) return undefined
  return CUSTOM_DATE_SNAPSHOT.target
}
