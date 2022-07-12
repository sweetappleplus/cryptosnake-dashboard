const { createProxyMiddleware } = require('http-proxy-middleware')

module.exports = function (app) {
    app.use(
        '/api',
        createProxyMiddleware({
            target: process.env.REACT_APP_PUBLIC_API_REFERRAL_BASE,
            changeOrigin: true,
        })
    )
}
