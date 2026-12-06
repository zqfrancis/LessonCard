# Lesson Card · 滑雪课程报告卡

给滑雪私教用的课程报告卡：填好一节课的内容，实时预览成一张报告卡，一键生成 A4 PDF 发给家长。

开源、单文件、没有后端、不用登录：填的内容只在你自己的浏览器里，不会上传到任何地方。

## 打开使用

直接打开线上地址（见下「上线」），或把 `index.html` 下载下来用浏览器打开。

## 怎么填

- 最前面三个下拉：雪季（默认 26/27）、雪山、课程时长（半天 / 全天 / 2 小时 / 3 小时）
- 再填日期、课次、学生姓名、项目（单板 / 双板）、使用缆车、雪道、课程内容（每行一条）、成就、下一阶段练习、事故记录
- 无事故时报告卡右下角会有绿色「无事故」印章
- 「生成 PDF 报告」一键下载 A4 PDF，文件名带日期和学生名；「复制为文字」可直接粘贴到微信

## 链接自动填入

从记账表格点某一行的链接进来，可以自动填好那行信息，只需补上缆车、雪道和课程内容。参数格式：

```
?student=Michael&sport=单板&mountain=Whistler&duration=半天&date=2026-12-06&season=26/27&lesson=1
```

- `student`：学生姓名
- `sport`：单板 / 双板（也可写 snowboard / ski）
- `mountain`：Grouse / Whistler / Cypress / Seymour
- `duration`：半天 / 全天 / 2小时 / 3小时
- `date`：yyyy-mm-dd，例如 2026-12-06
- `season`：雪季，例如 26/27
- `lesson`：第几节课（由表格按同一学生出现次数算）

## 上线（Cloudflare Workers）

Worker 名 `lesson-card`，上线后地址：

https://lesson-card.axismotionai-info.workers.dev/

两种办法，二选一：

1. **在 Cloudflare 后台点 Deploy**：
   Cloudflare Dashboard → Workers & Pages → 找到 `lesson-card`（或新建 Worker 后接这个仓库）→ Deploy。
2. **本地 Wrangler**（需先 `npx wrangler login` 登录 Cloudflare 账号）：
   ```
   npx wrangler deploy
   ```

注意：只读的 API token 不能用来部署，本机也没有 Wrangler 登录凭证，所以部署这一步要仓库主人本人操作。
