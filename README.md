# SintroWay

Sitio web corporativo de **SintroWay** (`https://sintroway.com`) y servicio serverless de notificaciones para el formulario de contacto.

## Estructura del repositorio

```text
.
├── sintroway/                   # Frontend React + TypeScript + Vite (pnpm)
│   ├── public/                  # favicon.svg, robots.txt, sitemap.xml, site.webmanifest
│   ├── scripts/                 # generate-route-html.mjs (SEO estático por ruta)
│   └── src/                     # Páginas, componentes, ilustraciones y datos
├── lambda-contact/              # Backend serverless (AWS SAM + Lambda Node.js 22)
│   ├── src/                     # index.mjs (handler) y security.mjs (validación/sanitización)
│   ├── tests/                   # Pruebas unitarias de seguridad (node --test)
│   └── template.yaml            # API Gateway HTTP API + Lambda + DynamoDB Rate Limiter
└── .github/workflows/
    ├── deploy-web.yml           # Build & deploy de sintroway/ a S3 + purga Cloudflare
    └── deploy-lambda.yml        # Tests & deploy de lambda-contact/ con AWS SAM
```

---

## Desarrollo local

### 1. Frontend (`sintroway/`)

```bash
cd sintroway
cp .env.example .env
pnpm install
pnpm dev
```

Comandos disponibles en `sintroway/`:
- `pnpm dev`: servidor local de desarrollo.
- `pnpm lint`: análisis estático con `oxlint`.
- `pnpm build`: compila TypeScript, genera el bundle con Vite y crea los `index.html` estáticos por ruta (`/servicios`, `/casos-de-estudio`, `/nosotros`, `/contacto`, etc.) para SEO y Google Sitelinks.

### 2. Lambda de contacto (`lambda-contact/`)

```bash
cd lambda-contact
pnpm install
pnpm test
pnpm dev   # Levanta la Lambda en http://localhost:3001/contact (LOCAL_DRY_RUN=true)
```

Para desplegar manualmente con AWS SAM:

```bash
sam build
sam deploy --guided
```

---

## Seguridad del formulario de contacto

El endpoint `POST /contact` implementado en `lambda-contact/` aplica múltiples capas de defensa:

- **Bloqueo por dominio (CORS + Origin/Referer)**: solo acepta peticiones desde `https://sintroway.com` y `https://www.sintroway.com`.
- **Rate Limiting por IP (DynamoDB + TTL)**: máximo **3 envíos cada 10 minutos** por IP (`429 Too Many Requests`), además de throttling en API Gateway.
- **Anti-bots**: campo honeypot oculto (`website`) y verificación opcional de Cloudflare Turnstile (`TURNSTILE_SECRET_KEY`).
- **Validación y sanitización**: límite de payload (`16 KB`), validación de longitudes/formatos, detección de patrones de inyección SQL, escape HTML (anti-XSS) y limpieza de `\r`/`\n` (anti-Email Header Injection).
- **Destino fijo**: nunca acepta destinatarios desde el cliente ni reenvía el mensaje al remitente. Reenvía la notificación a `NOTIFICATION_SERVICE_URL` (`POST /api/notification/email`) o directamente vía **AWS SES**.
- **Privacidad (Ley 1581 de 2012 / Habeas Data)**: aceptación explícita sin marcar por defecto y página `/privacidad`.

---

## Despliegue en GitHub Actions (AWS OIDC)

Los workflows se ejecutan **solo manualmente** (`workflow_dispatch`) desde la pestaña **Actions** de GitHub.

### Lo único necesario en `Settings → Secrets and variables → Actions`

**Secrets:**
| Nombre | Valor |
|---|---|
| `AWS_ROLE_ARN` | `arn:aws:iam::<TU_ACCOUNT_ID>:role/<TU_ROL_OIDC>` |
| `S3_BUCKET_NAME` | `sintroway.com` |
| `CLOUDFLARE_ZONE_ID` | *(Opcional)* Zone ID de `sintroway.com` en Cloudflare para purgar caché |
| `CLOUDFLARE_API_TOKEN` | *(Opcional)* Token de Cloudflare con permiso `Zone.Cache Purge` |

**Variables (`Variables`):**
| Nombre | Valor |
|---|---|
| `VITE_CONTACT_API_URL` | `https://<api-id>.execute-api.us-east-1.amazonaws.com/prod/contact` *(output `ContactApiEndpoint` de la Lambda)* |

> **Nota:** `AWS_REGION` (`us-east-1`), `ALLOWED_ORIGIN` (`https://sintroway.com`), `ALLOWED_ORIGIN_WWW` (`https://www.sintroway.com`), `RECIPIENT_EMAIL` (`hola@sintroway.com`) y `SENDER_EMAIL` (`hola@sintroway.com`) ya tienen esos valores por defecto en los workflows; no necesitas crearlos salvo que quieras sobrescribir alguno.

### Orden de despliegue
1. Ejecuta **Deploy Contact Lambda (SAM)** (`deploy-lambda.yml`).
2. Copia el output `ContactApiEndpoint` del stack `sintroway-contact` y guárdalo en la variable `VITE_CONTACT_API_URL`.
3. Ejecuta **Deploy SintroWay Web to S3** (`deploy-web.yml`).

### Arquitectura S3 + Cloudflare
- **S3 (`sintroway.com`)**: *Static website hosting* habilitado (`index.html` como índice y como documento de error para fallback SPA) y política `s3:GetObject` pública. S3 resuelve automáticamente `/servicios` → `/servicios/index.html` con HTTP `200`.
- **Cloudflare**:
  - **DNS**: `CNAME` `@` → `sintroway.com.s3-website-us-east-1.amazonaws.com` (`Proxied`) y `CNAME` `www` → `sintroway.com` (`Proxied`).
  - **SSL/TLS**: modo **Flexible** + **Always Use HTTPS** activado.
  - **Redirect Rule**: `www.sintroway.com` → `https://sintroway.com` (`301`).
