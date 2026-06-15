This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:4200](http://localhost:4200) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.


//build update

# Docker Compose From the root directory:
 
docker-compose up --build
 
## Deployment to Azure
 
### 1. Push Images to Azure Container Registry (ACR)
 
First, authenticate with your registry:
 
az login --tenant b95b5897-73df-40e3-927b-c11f25bf5eea
 
az acr login --name acrsolvedev
 
# Fetch latest pull from azure repo
docker pull acrsolvedev.azurecr.io/edc-frontend:latest
 
# Then tag and push the images:
docker tag edc-frontend acrsolvedev.azurecr.io/edc-frontend:latest
docker push acrsolvedev.azurecr.io/edc-frontend:latest
 
## After pushing, restart the App service

az webapp restart --name edc-dev-web  --resource-group rg-solve-dev

## Deployment to Azure from Mac
 
### 1. one time command
 
docker buildx create --use
docker buildx inspect --bootstrap

# Fetch latest pull from azure repo
docker pull acrsolvedev.azurecr.io/edc-frontend:latest

## build proces

az login --tenant b95b5897-73df-40e3-927b-c11f25bf5eea
 
az acr login --name acrsolvedev
 
docker buildx build \
  --platform linux/amd64,linux/arm64 \
  -t acrsolvedev.azurecr.io/edc-frontend:latest \
  --push .
 
## After pushing, restart the App service

az webapp restart --name edc-dev-web  --resource-group rg-solve-dev