const { createProxyMiddleware } = require('http-proxy-middleware')

module.exports = function (app) {
    app.use(
        '/api',
        createProxyMiddleware({
            target: 'https://referral-dev.herokuapp.com',
            changeOrigin: true,
        })
    )
}
