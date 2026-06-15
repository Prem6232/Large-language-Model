// app/api/admin/metrics/route.ts
// Proxy to fetch real-time metrics from the RAG backend

import { NextResponse } from "next/server"

const RAG_API = process.env.RAG_API_URL ?? "http://localhost:8000"

export async function GET() {
  try {
    const [metricsRes, healthRes] = await Promise.allSettled([
      fetch(`${RAG_API}/metrics`, { signal: AbortSignal.timeout(5000), cache: "no-store" }),
      fetch(`${RAG_API}/health`, { signal: AbortSignal.timeout(5000), cache: "no-store" }),
    ])

    const metrics =
      metricsRes.status === "fulfilled" && metricsRes.value.ok
        ? await metricsRes.value.json()
        : { total_requests: 0, total_tokens: 0, total_errors: 0, avg_latency_ms: 0, active_streams: 0 }

    const health =
      healthRes.status === "fulfilled" && healthRes.value.ok
        ? await healthRes.value.json()
        : { status: "offline", chunks_loaded: 0, ollama_connected: false, ollama_models: [] }

    return NextResponse.json({ metrics, health, timestamp: new Date().toISOString() })
  } catch {
    return NextResponse.json(
      {
        metrics: { total_requests: 0, total_tokens: 0, total_errors: 0, avg_latency_ms: 0, active_streams: 0 },
        health: { status: "offline", chunks_loaded: 0, ollama_connected: false, ollama_models: [] },
        timestamp: new Date().toISOString(),
        error: "Backend unreachable",
      },
      { status: 200 } // Return 200 so frontend doesn't break
    )
  }
}
