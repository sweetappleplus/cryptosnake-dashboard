import { createProxyMiddleware, RequestHandler } from 'http-proxy-middleware'

module.exports = function (app: {
    use: (arg0: string, arg1: RequestHandler) => void
}) {
    app.use(
        '/api',
        createProxyMiddleware({
            target: 'https://referral-dev.herokuapp.com',
            changeOrigin: true,
        })
    )
}
