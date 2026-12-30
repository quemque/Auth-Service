# Auth System — Аутентификация и авторизация для веб-приложений

![Status](https://img.shields.io/badge/status-active_development-8BA888?style=flat-square)
![NestJS](https://img.shields.io/badge/NestJS-12.x-E0234E?style=flat-square&logo=nestjs&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-16.x-black?style=flat-square&logo=next.js)
![Runtime](https://img.shields.io/badge/Bun-1.4+-fbf0df?style=flat-square&logo=bun&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-6.x_Strict-3178C6?style=flat-square&logo=typescript&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-17-4169E1?style=flat-square&logo=postgresql&logoColor=white)
![Redis](https://img.shields.io/badge/Redis-7-DC382D?style=flat-square&logo=redis&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-7-2D3748?style=flat-square&logo=prisma&logoColor=white)

**Auth System** — полноценная система аутентификации и авторизации с разделением на backend (NestJS) и frontend (Next.js). Поддерживает регистрацию, вход по email/паролю, сессионную аутентификацию через Redis, защиту от брутфорса, CAPTCHA (Altcha), защиту от replay-атак.

---

## Архитектура

```text
┌─────────────────────────────────────────────────────────────┐
│                        Client (Next.js)                      │
│  ┌──────────────┐  ┌──────────────┐  ┌───────────────────┐  │
│  │  /login      │  │  /register   │  │  /forgot-password │  │
│  └──────┬───────┘  └──────┬───────┘  └─────────┬─────────┘  │
│         │                 │                     │            │
│         └─────────────────┴─────────────────────┘            │
│                           │                                  │
│              axios (withCredentials: true)                   │
└───────────────────────────┼──────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                     Server (NestJS)                          │
│  ┌────────────┐  ┌────────────┐  ┌──────────────────────┐   │
│  │ AuthModule │  │ UserModule │  │  SessionMiddleware   │   │
│  └─────┬──────┘  └─────┬──────┘  └──────────┬───────────┘   │
│        │                │                    │              │
│        ▼                ▼                    ▼              │
│  ┌──────────────────────────────────────────────────────┐   │
│  │              Guards + Interceptors                    │   │
│  │  (AuthGuard, RateLimitGuard, CaptchaGuard)           │   │
│  └──────────────────────────────────────────────────────┘   │
└───────────┬─────────────────────────────┬───────────────────┘
            │                             │
            ▼                             ▼
┌───────────────────────┐     ┌───────────────────────┐
│   PostgreSQL (Prisma) │     │        Redis          │
│   ─────────────────   │     │   ───────────────     │
│   users               │     │   session:*           │
│   sessions            │     │   rate-limit:*        │
│   email-verifications │     │   altcha-challenges   │
│   password-resets     │     │                       │
└───────────────────────┘     └───────────────────────┘
```
