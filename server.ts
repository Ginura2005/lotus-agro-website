import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import nodemailer from "nodemailer";
import dotenv from "dotenv";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import compression from "compression";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ── CORS helper ───────────────────────────────────────────────────────────────
const ALLOWED_ORIGINS = [
  "https://biotrend.co",
  "https://www.biotrend.co",
  "http://localhost:3000",
  "http://localhost:5173",
];

function setCors(req: express.Request, res: express.Response) {
  const origin = req.headers.origin ?? "";
  if (ALLOWED_ORIGINS.includes(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
  }
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.setHeader("Vary", "Origin");
}

async function startServer() {
  const app = express();
  const PORT = process.env.PORT ? parseInt(process.env.PORT) : 3000;
  const isProd = process.env.NODE_ENV === "production";

  // ── Security & compression ────────────────────────────────────────────────
  app.use(
    helmet({
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          scriptSrc: [
            "'self'",
            "'unsafe-inline'", // required for Vite HMR in dev; lock down in prod CDN
            "https://www.googletagmanager.com",
            "https://www.google-analytics.com",
          ],
          styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
          fontSrc: ["'self'", "https://fonts.gstatic.com"],
          imgSrc: ["'self'", "data:", "https:", "blob:"],
          connectSrc: ["'self'", "https://firestore.googleapis.com", "https://identitytoolkit.googleapis.com", "https://www.google-analytics.com", "wss:"],
          frameSrc: ["'none'"],
          objectSrc: ["'none'"],
          mediaSrc: ["'self'"],
          upgradeInsecureRequests: isProd ? [] : null,
        },
      },
      crossOriginEmbedderPolicy: false, // required for Firebase Auth popup
    })
  );
  app.use(compression());
  app.use(express.json({ limit: "16kb" })); // cap body size

  // ── CORS pre-flight ────────────────────────────────────────────────────────
  app.options("/api/*", (req, res) => {
    setCors(req, res);
    res.sendStatus(204);
  });

  // ── Global rate-limiter for all API routes ─────────────────────────────────
  const globalLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: "Too many requests from this IP, please try again after 15 minutes" },
  });
  app.use("/api/", globalLimiter);

  // ── Stricter limiter for the email endpoint ────────────────────────────────
  const emailLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 5,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: "Too many email requests. Please try again later." },
  });

  // ── Normalization & Redirects (Production Only) ────────────────────────────
  if (isProd) {
    app.use((req, res, next) => {
      const host = req.headers.host || "";
      const path = req.path;
      const query = req.url.slice(req.path.length);

      let forceRedirect = false;
      let newHost = host;
      let newPath = path;

      // 1. Force non-www
      if (host.startsWith("www.")) {
        newHost = host.slice(4);
        forceRedirect = true;
      }

      // 2. Remove trailing slash (except for root)
      if (path.length > 1 && path.endsWith("/")) {
        newPath = path.slice(0, -1);
        forceRedirect = true;
      }

      if (forceRedirect) {
        // Use 301 Moved Permanently for SEO
        return res.redirect(301, `https://${newHost}${newPath}${query}`);
      }

      next();
    });
  }

  // ── POST /api/send-email ──────────────────────────────────────────────────
  // The `to` field is ALWAYS forced to the company address – never trusts client input.
  app.post("/api/send-email", emailLimiter, async (req, res) => {
    setCors(req, res);

    const { subject, text, html } = req.body as {
      subject?: unknown;
      text?: unknown;
      html?: unknown;
    };

    // Validate & sanitise
    if (
      typeof subject !== "string" || subject.trim().length === 0 || subject.length > 200 ||
      (typeof text !== "string" && typeof html !== "string")
    ) {
      return res.status(400).json({ error: "Missing or invalid required fields" });
    }

    // Strip any HTML from the plain-text body to prevent injection
    const safeText =
      typeof text === "string"
        ? text.replace(/<[^>]*>/g, "").slice(0, 10_000)
        : undefined;

    // Hard-coded recipient — NEVER use client-supplied `to`
    const RECIPIENT = process.env.CONTACT_EMAIL || "hello@example.com";

    try {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST || "smtp.example.com",
        port: parseInt(process.env.SMTP_PORT || "587"),
        secure: process.env.SMTP_SECURE === "true",
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      const mailOptions = {
        from: process.env.EMAIL_FROM || '"Lotus Agro" <noreply@example.com>',
        to: RECIPIENT,
        subject: subject.trim(),
        text: safeText,
        html: typeof html === "string" ? html.slice(0, 50_000) : undefined,
      };

      if (process.env.SMTP_USER && process.env.SMTP_PASS) {
        await transporter.sendMail(mailOptions);
        console.log(`Email forwarded to ${RECIPIENT}`);
        res.json({ success: true, message: "Email sent successfully" });
      } else {
        console.log("SMTP credentials not configured. Mock mode.");
        res.json({
          success: true,
          message: "Email captured (Mock mode: SMTP not configured)",
        });
      }
    } catch (error) {
      console.error("Error sending email:", error);
      res.status(500).json({ error: "Failed to send email" });
    }
  });

  // ── Vite (dev) or static (prod) ───────────────────────────────────────────
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(
      express.static(distPath, {
        maxAge: "1y",
        etag: true,
        setHeaders(res, filePath) {
          // HTML should not be cached by CDN (revalidate on every request)
          if (filePath.endsWith(".html")) {
            res.setHeader("Cache-Control", "no-cache");
          }
        },
      })
    );
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT} [${isProd ? "production" : "development"}]`);
  });
}

startServer();
