# ─── Stage 1: deps ───────────────────────────────────────────────────────────
# Install production + dev dependencies so we can build the project.
FROM node:20-alpine AS deps

# Required for some native addons
RUN apk add --no-cache libc6-compat

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

# ─── Stage 2: builder ────────────────────────────────────────────────────────
# Copy source and build the Next.js app in standalone mode.
FROM node:20-alpine AS builder

WORKDIR /app

# Bring in installed node_modules from deps stage
COPY --from=deps /app/node_modules ./node_modules

# Copy the rest of the source
COPY . .

# Next.js collects anonymous telemetry by default – disable it in CI / Docker
ENV NEXT_TELEMETRY_DISABLED=1

# Enable standalone output so the final image only ships what's needed
# (Adds output: "standalone" to nextConfig at build-time via env if not already set)
RUN npm run build

# ─── Stage 3: runner ─────────────────────────────────────────────────────────
# Lean production image – no devDependencies, no source files.
FROM node:20-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

# Add a non-root user for security
RUN addgroup --system --gid 1001 nodejs \
    && adduser  --system --uid 1001 nextjs

# Copy only what Next.js needs to run
COPY --from=builder /app/public ./public

# next build outputs the standalone bundle + static assets here:
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000
ENV PORT 3000
ENV HOSTNAME "0.0.0.0"

# Next.js standalone entry point
CMD ["node", "server.js"]
