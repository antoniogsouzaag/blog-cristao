import path from "node:path";
import express, { type Express, type Request, type Response, type NextFunction } from "express";
import cors from "cors";
import pinoHttp from "pino-http";
import router from "./routes";
import { logger } from "./lib/logger";

const app: Express = express();

app.use(
  pinoHttp({
    logger,
    serializers: {
      req(req) {
        return {
          id: req.id,
          method: req.method,
          url: req.url?.split("?")[0],
        };
      },
      res(res) {
        return {
          statusCode: res.statusCode,
        };
      },
    },
  }),
);
app.use(cors());
// As duas rotas recebem texto livre. Não guardar respostas em cache nem
// devolver erros de banco que possam conter valores dos formulários.
app.use(["/api/posts/:postId/comments", "/api/leads"], (_req, res, next) => {
  res.set("Cache-Control", "private, no-store");
  res.locals.formularioPublico = true;
  next();
});
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api", router);

// Serve frontend static files when STATIC_DIR is configured (production only)
const staticDir = process.env.STATIC_DIR;
if (staticDir) {
  app.use(express.static(staticDir));
  // SPA fallback — serve index.html for all unmatched GET routes (client-side routing)
  app.get(/.*/, (_req, res, next) => {
    res.sendFile(path.join(staticDir, "index.html"), (err) => {
      if (err) next(err);
    });
  });
}

// Global error handler — expõe mensagem de erro no response para diagnóstico
app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  if (res.locals.formularioPublico) {
    const status = typeof err === "object" && err !== null && "status" in err ? err.status : 500;
    const code = status === 400 || status === 413 || status === 415 ? status : 500;
    if (code === 500) logger.error({ reqId: _req.id }, "Falha em formulário público");
    res.status(code).json({ error: "Não foi possível concluir a solicitação." });
    return;
  }
  const message = err instanceof Error ? err.message : String(err);
  const stack = err instanceof Error ? err.stack : undefined;
  logger.error({ err, stack }, "Unhandled error");
  res.status(500).json({ error: message, stack: process.env.NODE_ENV !== "production" ? stack : undefined });
});

export default app;
