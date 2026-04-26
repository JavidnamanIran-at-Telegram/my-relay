const { createProxyServer } = require('http-proxy');
const proxy = createProxyServer();

export default function (req, res) {
  proxy.web(req, res, {
    target: process.env.TARGET_DOMAIN,
    changeOrigin: true,
  });
}
