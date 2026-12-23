import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health check endpoint for Cloud Run container lifecycle
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // Redirect /expense-insights to /expense-insights/ for canonical directory routing
  app.get("/expense-insights", (req, res, next) => {
    if (req.path === "/expense-insights") {
      return res.redirect(301, "/expense-insights/");
    }
    next();
  });

  // Redirect /chess-masters to /chess-masters/ for canonical directory routing
  app.get("/chess-masters", (req, res, next) => {
    if (req.path === "/chess-masters") {
      return res.redirect(301, "/chess-masters/");
    }
    next();
  });

  // Redirect /net-worth to /net-worth/ for canonical directory routing
  app.get("/net-worth", (req, res, next) => {
    if (req.path === "/net-worth") {
      return res.redirect(301, "/net-worth/");
    }
    next();
  });

  // Redirect /site-directory to /site-directory/ for canonical directory routing
  app.get("/site-directory", (req, res, next) => {
    if (req.path === "/site-directory") {
      return res.redirect(301, "/site-directory/");
    }
    next();
  });

  // Vite middleware for development vs static serving in production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "mpa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
