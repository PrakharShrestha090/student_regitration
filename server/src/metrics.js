const client = require("prom-client");

const register = new client.Registry();
client.collectDefaultMetrics({ register, prefix: "edureg_node_" });

const httpRequestCounter = new client.Counter({
  name: "edureg_http_requests_total",
  help: "Total HTTP requests",
  labelNames: ["method", "route", "status"],
});

const httpDuration = new client.Histogram({
  name: "edureg_http_request_duration_seconds",
  help: "HTTP request duration seconds",
  labelNames: ["method", "route", "status"],
  buckets: [0.01, 0.05, 0.1, 0.3, 0.7, 1, 2, 5],
});

register.registerMetric(httpRequestCounter);
register.registerMetric(httpDuration);

function metricsMiddleware(req, res, next) {
  const start = process.hrtime.bigint();
  res.on("finish", () => {
    const dur = Number(process.hrtime.bigint() - start) / 1e9;
    const route = req.route?.path || req.path || "unknown";
    httpRequestCounter.labels(req.method, route, String(res.statusCode)).inc();
    httpDuration.labels(req.method, route, String(res.statusCode)).observe(dur);
  });
  next();
}

async function metricsHandler(req, res) {
  res.set("Content-Type", register.contentType);
  res.end(await register.metrics());
}

module.exports = { metricsMiddleware, metricsHandler, register };
