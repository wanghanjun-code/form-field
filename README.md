# Form & Field — B2B 定制桌面配件 MVP

英文独立站，使用 Next.js App Router、TypeScript、Tailwind CSS、next-intl。临时品牌和三款概念产品：NFC 桌面立牌、无充电功能的磁吸支架、USB-C 编织数据线。价格与规格都是演示数据，不是供应商承诺。

## 本地运行

需要 Node.js 20.9+。当前项目已生成 package-lock.json，后续使用 `npm ci` 安装锁定依赖。

```sh
cd /Users/wanghanjun/Desktop/my/form-field
npm ci
npm run dev
```

打开 http://127.0.0.1:3000。首次运行不需要任何账号或 API 密钥。

```sh
npm test
npm run typecheck
npm run build
```

生产构建使用 Next.js 官方的 Webpack 模式：此机器上 Turbopack 的构建子进程触发了端口权限错误，Webpack 已验证能正常产出相同的 App Router 应用；开发预览继续使用 Turbopack。

## 当前可以使用的功能

- 服务端生成的首页、三款产品页、独立 SEO 标题与描述、响应式布局。
- Logo 工作台：PNG / 简化 SVG 上传，颜色、丝印 / 激光效果，拖动、键盘可用的位置和缩放控件。
- 按 MOQ 和数量阶梯计算商品、加工、开版费用，采用整数美分，运费和税费始终单独确认。
- 下载含效果图及费用明细的 PDF 估价单；明确标注非正式 PI、非支付请求。
- 批量 RFQ 与 1–10 件样品申请，字段校验、同源检查、请求体限额、限流、防重复提交、蜜罐。
- 开发环境把询盘写入 `.data/inquiries/<uuid>.json`，明确显示本地保存，不发邮件。该目录已忽略，包含客户信息，请妥善保管并按需删除。
- 配置 Supabase 后写入受保护数据库；服务端重新计算价格，不信任浏览器传入金额。
- WhatsApp 号码未配置时隐藏入口，配置后携带商品上下文。
- next-intl 英文消息和服务端 provider 已接入。新增语言还需提取剩余文案、产品翻译、locale 路由、hreflang 和人工审核，不是一键完成。

## 接入 Supabase

1. 在自己的项目 SQL Editor 执行 `supabase/schema.sql`。
2. 复制 `.env.example` 为 `.env.local`，填写 `SUPABASE_URL` 与 `SUPABASE_SECRET_KEY`。密钥只在服务端读取，不得加 `NEXT_PUBLIC_` 前缀，不要发到聊天里。
3. 重启应用。通过表单提交一条测试询盘，在 Supabase 的 `rfq_submissions` 表核验，确认 UI 显示 connected inbox。`payload` 中保存重新计算的估价、产品配置与 PNG Logo。
4. 表启用 RLS，匿名和普通用户无权限。服务端使用 `submit_inquiry` RPC；它按 HMAC IP 指纹实行 15 分钟最多 5 条的持久化限流，以事务锁避免跨实例竞争。
5. 通过 Supabase 控制台维护 `new/contacted/quoted/closed` 状态。当前没有运营后台或邮件通知；公开前要落实收件人和跟进流程。

连接数据库失败时返回错误，不会显示成功，也不会悄悄改存本地。Vercel 环境禁止本地存储，没有 Supabase 配置时返回 503。

## 部署到 Vercel

代码可以直接导入 Vercel 的 Next.js 项目。Root Directory 选择 `form-field`（如果将此目录单独推送为仓库根目录则留空）。构建命令 `npm run build`，Node 版本 24.x；不要使用静态导出，询盘需要服务端 API。

在 Vercel 中添加 Supabase 服务端环境变量，设置真实 `NEXT_PUBLIC_SITE_URL` 和可选 `NEXT_PUBLIC_WHATSAPP_NUMBER`（国际区号加号码，仅数字），重新部署。部署前需要用户自己的 Vercel 账号、代码仓库和域名；本次没有替用户注册、购买或发布。

默认 `NEXT_PUBLIC_LIVE_CATALOG=false`：全站 noindex，robots 禁止抓取，sitemap 为空，避免演示产品被索引。只有替换真实商品、报价和运营资料后才可开启。这个开关不会自动把演示数据变成真实资料。

## 正式营业前的具体工作

1. **先验证 1 款主推 SKU。** 工厂报价至少含：MOQ、各档出厂价、税种/贸易条款、丝印/激光费用、开版费、样品费、包装与装箱尺寸重量、打样/大货周期、报价有效期。
2. **NFC 立牌。** 核实芯片型号、容量、可否重写/锁定、编码费、链接维护方式及收费；实测目标 Android/iPhone 机型与放置环境，确认 Logo 工艺。记录真实证书及适用型号，页面不能只放泛用认证标识。
3. **磁吸配件。** 先确定是否被动支架或含无线充电。当前演示是被动支架。实测吸力、壳体兼容、稳定性、承重和表面工艺。
4. **USB-C 数据线。** 实测供电与数据能力，核实芯片、额定参数和线材文件；当前页面不承诺快充协议或瓦数。
5. 替换 `src/lib/catalog.ts` 演示商品、阶梯、规格以及真实摄影；替换临时品牌、页脚、FAQ、隐私页中的开发说明。
6. 接入已验证的联系邮箱、WhatsApp、隐私联系渠道与询盘通知，完成一次真实可追踪测试。配置运营保留周期与删除流程。
7. 物流报价必须根据邮编、箱规、实重/体积重和贸易条款确认。未配置运费与税费来源之前，不承诺 DDP 含税总价或固定交期。
8. 上线后再实测移动网络 Core Web Vitals。SSR/SSG 不等于 LCP 自动低于 1 秒，也无法保证索引时间。

## 下一阶段

- **Stripe 样品付款：** 当前仅收样品需求，无收款入口。待样品价、运费和公司主体确定后，添加服务端 Checkout、webhook 签名验证、事件幂等及订单状态；不能用成功跳转页充当到账确认。
- **正式 PI：** 当前输出的是非约束估价。确认报价、贸易条款、收款信息与交期后再生成正式形式发票。
- **AI / RAG：** 尚未接入。先把供应商审核过的产品、价格与政策整理为带版本、有效期的资料。AI 负责检索解释与收集线索，商品价格调用确定性计算函数，运税未知时转人工，不能靠提示词猜价格。
- **多语言：** 在已有 next-intl 基础上添加 `/de`、`/fr`、`/es` 等路由与审核过的翻译。

## 主要目录

| 位置                             | 用途                                 |
| -------------------------------- | ------------------------------------ |
| `src/lib/catalog.ts`             | 产品、规格、颜色、演示阶梯与加工费用 |
| `src/lib/pricing.ts`             | 共享确定性计价                       |
| `src/components/customizer.tsx`  | 上传、预览、拖动、估价、RFQ          |
| `src/lib/logo.ts`                | Logo 校验、栅格化、效果图导出        |
| `src/lib/quote-pdf.ts`           | 报价 PDF 排版                        |
| `src/app/api/inquiries/route.ts` | 请求校验与接口                       |
| `src/lib/store-inquiry.ts`       | 本地或 Supabase 存储                 |
| `supabase/schema.sql`            | 询盘表、权限、原子限流函数           |

参考：[Next.js 安装要求](https://nextjs.org/docs/app/getting-started/installation)、[Supabase API 密钥](https://supabase.com/docs/guides/getting-started/api-keys)、[Supabase API 权限](https://supabase.com/docs/guides/api/securing-your-api)。
