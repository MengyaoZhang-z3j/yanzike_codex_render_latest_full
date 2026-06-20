# 燕子窠生态茶园四任务交互式网页（最新版）

本项目为 CODEX / Render 可部署版本，基于最新确认的完整网页打包。

## 包含内容

- 首页学生登录与四任务入口
- 任务一：自然密码
- 任务二：科技密码——生态茶园
- 任务三：产业密码
- 任务四：发展密码 / 三茶统筹
- 首页教师端总看板
- 各任务教师端专项看板
- 每小题提交反馈：正确答案、分数、评价
- 教师端口令：`12345`
- 最新页面排版、图片和栏目调整

## 本地运行

```bash
npm install
npm start
```

然后打开：

```text
http://localhost:3000/
```

## Render 部署

在 Render 新建 Web Service，连接 GitHub 仓库后填写：

```text
Build Command: npm install
Start Command: npm start
```

Root Directory：

- 如果仓库里直接就是本项目文件，留空；
- 如果本项目在子文件夹里，填写子文件夹名称。

## 重要说明

1. `public/index.html` 是最新完整网页。
2. `server.js` 提供静态页面访问和可选提交记录接口。
3. 当前网页主要使用浏览器端交互与教师端口令显示；如需保存全班长期数据，可继续扩展 `/api/submissions` 接口。
4. 教师端口令统一为 `12345`。
