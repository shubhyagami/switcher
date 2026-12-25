# ⚡ Switcher Tunnel - Relay Web App

Ultra-fast reverse proxy relay web service deployable to Netlify or Render.com with zero configuration and zero authentication.

## 🌐 Netlify Deployment

The relay runs on [Netlify Server](https://docs.netlify.com/) from `netlify/server/index.mjs`. `netlify.toml` holds all the settings, so connecting this repository is enough.

- It runs as a single instance because active tunnels are kept in memory.
- Connections are closed after 30 minutes (2 hours on paid plans) and on every deploy, so the tunnel client must reconnect. It gets the same tunnel name back.
- Run it locally with `netlify dev` (Node.js 24+), or with `npm start` for the plain relay.

## 🚀 Render Deployment

1. On [Render Dashboard](https://dashboard.render.com/), click **New +** -> **Web Service**.
2. Connect this repository (`shubhyagami/switcher`).
3. Settings:
   - **Runtime**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `node index.js`
   - **Health Check Path**: `/healthz`
4. Click **Create Web Service**.

Once deployed, Render gives you a live public URL (e.g. `https://switcher.onrender.com`).

## 💻 Connect from Windows Software
```powershell
switcher-tunnel 3000 --server https://<your-relay-url>
```
