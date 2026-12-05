# Mohamed Musharraf Bookbinder — Engineering Portfolio

Full-stack engineering portfolio built with **ASP.NET Core 9 Web API**, **Entity Framework Core + SQLite**, and **React + TypeScript + Tailwind CSS**.

## Stack
- **Backend**: ASP.NET Core 9, EF Core, SQLite, Swagger/OpenAPI, Health Checks
- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS, Framer Motion, Axios
- **Quality & Craft**: `oxlint`, `unslop-mcp`

## Local Development

```powershell
# 1. Start the ASP.NET Core 9 backend (http://localhost:5050)
dotnet run --project backend

# 2. Start the Vite frontend (http://localhost:5173)
npm --prefix frontend install
npm --prefix frontend run dev
```

## Free Deployment (Render + Vercel)
- **Backend**: Deploy via `render.yaml` (`backend/Dockerfile`) on Render Free Tier and set `CORS_ALLOWED_ORIGINS` to your frontend URL.
- **Frontend**: Deploy `frontend/` on Vercel with `VITE_API_BASE_URL=https://<your-render-url>/api`.
