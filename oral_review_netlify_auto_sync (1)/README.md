# 口腔艾宾浩斯背诵卡片 · Netlify 自动同步版

## 文件说明

- `index.html`：网页本体
- `netlify/functions/sync.mjs`：同步接口
- `package.json`：安装 `@netlify/blobs`
- `netlify.toml`：Netlify 部署配置

## 部署步骤

1. 把整个项目上传到 Netlify。
2. 进入 Netlify 项目后台，设置环境变量：
   - Key：`SYNC_PASSWORD`
   - Value：你自己设置的一串同步密码
   - Scope：至少包含 Functions，或选择 All scopes
3. 重新 Deploy。
4. 打开 Netlify 生成的网址。
5. 在网页左侧“云端同步”输入同一个密码，点“保存密码”。
6. 点“上传到云端”或“从云端读取”测试。

## 使用提醒

- 不需要注册系统。
- 你的卡片以一个 JSON 文件的形式保存在 Netlify Blobs。
- 不要同时在两台设备上大量编辑，避免后保存的一方覆盖前一方。
- 建议偶尔点“导出本地备份”。
