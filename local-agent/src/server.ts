import express from "express";
import helmet from "helmet";

const app = express();
const PORT = 4317;

app.disable("x-powered-by");
app.use(helmet());
app.use(express.json({ limit: "8kb" }));

app.get("/health", (_req, res) => {
  res.json({ status: "ok", service: "felix-local-agent", mode: "foundation-only" });
});

app.post("/tools/:tool", (_req, res) => {
  res.status(501).json({
    error: "Local tools are disabled in Phase 1.",
    message: "A future phase will add paired-device authentication, allowlists, and explicit approvals."
  });
});

app.listen(PORT, "127.0.0.1", () => {
  console.log(`FELIX local agent skeleton listening on http://127.0.0.1:${PORT}`);
});
