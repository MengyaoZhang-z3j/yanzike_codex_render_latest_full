# Render 免费部署步骤

1. 打开 Render 官网并登录。
2. 点击 New +。
3. 选择 Web Service。
4. 连接你的 GitHub 仓库。
5. 设置如下：

```text
Name: yanzike-eco-tea-tasks
Environment: Node
Build Command: npm install
Start Command: npm start
```

6. 如果你的仓库根目录就是本项目，Root Directory 留空。
7. 如果本项目放在某个文件夹里，Root Directory 填写该文件夹名。
8. 点击 Deploy Web Service。
9. 部署完成后，打开 Render 提供的网址。

## 常见问题

### 打开后空白

检查 `public/index.html` 是否存在，且 `server.js` 是否在项目根目录。

### 只显示一个任务

说明上传的不是本完整包，或 `public/index.html` 被旧文件覆盖。请重新上传本包。

### Start Command 怎么填

```text
npm start
```

### Build Command 怎么填

```text
npm install
```
