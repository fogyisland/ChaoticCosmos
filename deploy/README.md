# 部署到自有服务器 (Node.js + nginx 反向代理)

## 架构

```
浏览器 ──https──> nginx:443 ──proxy_pass──> Node.js (serve.mjs):8890 ──> dist/
                                              │
                                              └─ SPA fallback / Cache-Control / MIME
```

- **nginx** 负责 HTTPS 终止 + 域名路由 + gzip + 安全头
- **Node.js** 负责静态文件服务 + SPA fallback + 缓存策略
- **dist/** 是 Vite 构建产物 (`publish/` 里就是它)

零外部依赖 —— `serve.mjs` 只用 Node.js 18+ 内置 http。

## 一、生成部署包

```bash
npm run publish:server
```

输出:

```
publish/
├── index.html
├── assets/
└── server.mjs             # Node.js 服务入口
```

## 二、上传到服务器

```bash
# 本地:rsync 整个 publish/ 目录
rsync -avz --delete \
  publish/ \
  user@server:/var/www/vibecomos/
```

服务器目录会长这样:

```
/var/www/vibecomos/
├── index.html
├── assets/
└── server.mjs
```

## 三、起 Node 服务

### 选项 A:systemd (生产推荐)

```bash
# 1. 改 deploy/systemd/vibecomos.service 里的 User / WorkingDirectory
# 2. 装到 systemd
sudo cp deploy/systemd/vibecomos.service /etc/systemd/system/
sudo systemctl daemon-reload
sudo systemctl enable vibecomos
sudo systemctl start vibecomos

# 3. 验证
curl http://127.0.0.1:8890/_health
# → {"ok":true,"root":"/var/www/vibecomos","port":8890}
```

### 选项 B:pm2

```bash
npm i -g pm2
pm2 start /var/www/vibecomos/server.mjs --name vibecomos
pm2 startup          # 跟随系统启动
pm2 save             # 保存进程列表
```

### 选项 C:前台跑(临时测试)

```bash
cd /var/www/vibecomos
node server.mjs
# 看到 "vibecomos serving ..." 表示 OK
```

## 四、配 nginx 反向代理

```bash
# 1. 改 deploy/nginx.conf 里的 server_name / ssl_certificate
# 2. 启用站点
sudo cp deploy/nginx.conf /etc/nginx/sites-available/vibecomos.conf
sudo ln -s /etc/nginx/sites-available/vibecomos.conf /etc/nginx/sites-enabled/
sudo nginx -t && sudo nginx -s reload
```

HTTPS 证书用 Let's Encrypt:

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d vibecomos.example.com
```

certbot 会自动改 `nginx.conf` 加 443 段,无需手改。

## 五、验证清单

1. `curl http://127.0.0.1:8890/_health` → `{"ok":true,...}` ✅
2. 浏览器打开 `https://vibecomos.example.com` → 首页加载 ✅
3. 点底部 tab 进入「星际穿越」→ 画布淡入,模块正常渲染 ✅
4. **F5 刷新** → 回到首页(应用用 React state 切换模块,没有客户端路由 / 深链接) ✅
5. DevTools Network 看 `assets/*.js` 的 `Cache-Control` 头是 `public, immutable` ✅

## 六、更新

改了代码:

```bash
# 本地
npm run publish:server

# 同步到服务器
rsync -avz --delete publish/ user@server:/var/www/vibecomos/

# 服务器
sudo systemctl restart vibecomos
```

`assets/` 带 hash 自动失效旧缓存,`index.html` 不缓存,新版本立即生效。

## 七、卸载

```bash
sudo systemctl stop vibecomos
sudo systemctl disable vibecomos
sudo rm /etc/systemd/system/vibecomos.service
sudo rm /etc/nginx/sites-enabled/vibecomos.conf
sudo rm -rf /var/www/vibecomos
```

## 端口自定义

```bash
PORT=8080 node server.mjs           # 改端口
DIST=/path/to/static node server.mjs  # 改静态根目录
HOST=0.0.0.0 node server.mjs        # 监听所有网卡(开发用)
```