const { createProxyMiddleware } = require("http-proxy-middleware");

// Development only: the phone reaches Hardhat through the frontend's HTTPS
// origin. Hardhat itself can remain bound to the laptop's loopback interface.
module.exports = function setupProxy(app) {
  app.use(
    "/rpc",
    createProxyMiddleware({
      target: "http://127.0.0.1:8545",
      changeOrigin: true,
      pathRewrite: () => "/",
      onError(_error, _req, res) {
        res.writeHead(502, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: "Hardhat Local is unavailable. Start npx hardhat node." }));
      },
    })
  );
};
