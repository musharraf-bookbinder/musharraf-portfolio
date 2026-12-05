import React, { useState } from 'react';
import { Play, RefreshCw, Layers, ShieldCheck, Activity } from 'lucide-react';
import axios from 'axios';
import { API_BASE_URL } from '../services/api';

const getTimestampMs = () => performance.now();

export const EngineeringLab: React.FC = () => {
  const [selectedEndpoint, setSelectedEndpoint] = useState<string>('GET /api/profile');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [responseStatus, setResponseStatus] = useState<number | null>(200);
  const [latencyMs, setLatencyMs] = useState<number | null>(4);
  const [jsonOutput, setJsonOutput] = useState<string>(
    JSON.stringify(
      {
        success: true,
        message: 'Profile retrieved successfully',
        data: {
          name: 'Mohamed Musharraf Bookbinder',
          title: 'Senior Full Stack Engineer',
          stack: ['.NET Core 9', 'React', 'TypeScript', 'GraphQL', 'SQL Server', 'Azure'],
          yearsOfExperience: 5,
          location: 'Surat, Gujarat, India',
        },
        framework: '.NET 9.0 Web API',
        executionTimeMs: 4,
      },
      null,
      2
    )
  );

  const endpoints = [
    { method: 'GET', path: '/api/health', label: 'GET Health' },
    { method: 'GET', path: '/api/profile', label: 'GET Profile' },
    { method: 'GET', path: '/api/projects', label: 'GET Projects' },
    { method: 'GET', path: '/api/skills', label: 'GET Skills' },
    { method: 'GET', path: '/api/experience', label: 'GET Experience' },
    { method: 'GET', path: '/api/education', label: 'GET Education' },
    { method: 'GET', path: '/api/achievements', label: 'GET Achievements' },
    { method: 'POST', path: '/api/contact', label: 'POST Contact' },
  ];

  const executeApiCall = async (method: string, path: string) => {
    setSelectedEndpoint(`${method} ${path}`);
    setIsLoading(true);
    const startTime = getTimestampMs();
    const serverRoot = API_BASE_URL.replace(/\/api\/?$/, '');

    try {
      let res;
      if (method === 'GET') {
        res = await axios.get(`${serverRoot}${path}`);
      } else {
        res = await axios.post(`${serverRoot}${path}`, {
          name: 'Engineering Director',
          email: 'recruiter@techcorp.io',
          subject: 'Senior Full Stack Role',
          message: 'Executing diagnostic request from portfolio control panel!',
        });
      }
      setLatencyMs(Math.max(1, Math.round(getTimestampMs() - startTime)));
      setResponseStatus(res.status);
      setJsonOutput(JSON.stringify(res.data, null, 2));
    } catch (err: unknown) {
      setLatencyMs(Math.max(1, Math.round(getTimestampMs() - startTime)));
      if (axios.isAxiosError(err) && err.response) {
        setResponseStatus(err.response.status);
        setJsonOutput(JSON.stringify(err.response.data, null, 2));
      } else {
        setResponseStatus(503);
        setJsonOutput(
          JSON.stringify(
            {
              success: false,
              message: `Simulated fallback for ${method} ${path}`,
              mode: 'Real API Server offline - Demo Mode',
              timestamp: new Date().toISOString(),
            },
            null,
            2
          )
        );
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="lab" className="py-24 relative z-10 border-t border-steel-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-left max-w-3xl mb-12 space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-paper-900 border border-steel-700 font-mono text-xs text-copper-400">
            <Activity className="w-3.5 h-3.5" />
            <span>06 // SYSTEM DIAGNOSTIC MACHINE</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Tactile <span className="text-copper-400">Diagnostic Deck</span>
          </h2>
          <p className="text-slate-400 text-sm leading-relaxed">
            Dispatch HTTP signals directly to the running <span className="font-mono text-copper-400">ASP.NET Core 9 Web API</span> server and inspect real-time payload transmission logs.
          </p>
        </div>

        {/* Machine Deck Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Signal Dispatch Buttons (Left Column) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="tactile-card p-5 rounded-xl border border-steel-800 space-y-4">
              <div className="font-mono text-xs font-bold text-white border-b border-steel-800 pb-2.5 flex items-center justify-between">
                <span>REST SIGNALS</span>
                <ShieldCheck className="w-3.5 h-3.5 text-sage-400" />
              </div>

              <div className="space-y-2">
                {endpoints.map((ep) => {
                  const isActive = selectedEndpoint === `${ep.method} ${ep.path}`;
                  return (
                    <button
                      key={ep.path}
                      onClick={() => executeApiCall(ep.method, ep.path)}
                      data-cursor="DISPATCH"
                      className={`w-full flex items-center justify-between p-3 rounded font-mono text-xs transition-all motion-reduce:transition-none border active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper-400 disabled:opacity-50 ${
                        isActive
                          ? 'bg-copper-500 text-white border-copper-400 font-bold shadow-md'
                          : 'bg-paper-950 border-steel-800 text-slate-400 hover:text-slate-200 hover:border-steel-700'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                            ep.method === 'GET'
                              ? 'bg-paper-900 text-copper-300 border border-copper-500/30'
                              : 'bg-sage-500/20 text-sage-300 border border-sage-500/30'
                          }`}
                        >
                          {ep.method}
                        </span>
                        <span>{ep.path}</span>
                      </div>
                      <Play className={`w-3.5 h-3.5 ${isActive ? 'fill-white' : 'text-slate-600'}`} />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Transmission Pipeline Steps */}
            <div className="tactile-card p-4 rounded-xl border border-steel-800 space-y-2.5 font-mono text-xs text-slate-400">
              <div className="text-white font-bold text-xs uppercase tracking-wider border-b border-steel-800 pb-2 flex items-center gap-2">
                <Layers className="w-3.5 h-3.5 text-copper-400" /> API Pipeline Layers
              </div>
              <div className="space-y-1.5 pt-1 text-xs">
                <div className="flex items-center gap-2 text-copper-300">
                  <span className="w-2 h-2 rounded-full bg-copper-400" /> 1. CORS & Exception Middleware
                </div>
                <div className="flex items-center gap-2 text-blue-300">
                  <span className="w-2 h-2 rounded-full bg-blue-400" /> 2. Controller Action Route
                </div>
                <div className="flex items-center gap-2 text-sage-300">
                  <span className="w-2 h-2 rounded-full bg-sage-400" /> 3. Service Layer Rules
                </div>
                <div className="flex items-center gap-2 text-purple-300">
                  <span className="w-2 h-2 rounded-full bg-purple-400" /> 4. EF Core 9 Sqlite Repository
                </div>
              </div>
            </div>
          </div>

          {/* Response Telemetry Screen (Right Column) */}
          <div className="lg:col-span-8">
            <div className="tactile-card rounded-xl border border-steel-800 shadow-lg overflow-hidden">
              {/* Telemetry Header */}
              <div className="bg-paper-950 px-5 py-3 border-b border-steel-800 flex items-center justify-between font-mono text-xs">
                <div className="flex items-center gap-3">
                  <span className="text-white font-bold">{selectedEndpoint}</span>
                  {isLoading && (
                    <span className="inline-flex items-center gap-1.5 text-copper-400">
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" /> DISPATCHING...
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  {responseStatus && (
                    <span
                      className={`px-2 py-0.5 rounded border font-bold ${
                        responseStatus < 400
                          ? 'bg-sage-500/10 text-sage-400 border-sage-500/20'
                          : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                      }`}
                    >
                      HTTP {responseStatus} {responseStatus < 400 ? 'OK' : 'OFFLINE'}
                    </span>
                  )}
                  {latencyMs !== null && (
                    <span className="text-slate-400">
                      Latency: <strong className="text-copper-400">{latencyMs} ms</strong>
                    </span>
                  )}
                </div>
              </div>

              {/* JSON Payload Telemetry */}
              <div className="p-5 bg-paper-950 font-mono text-xs text-copper-300 overflow-x-auto max-h-[460px]">
                <pre className="leading-relaxed">{jsonOutput}</pre>
              </div>

              {/* Telemetry Footer */}
              <div className="bg-paper-900 px-5 py-2.5 border-t border-steel-800 flex items-center justify-between text-xs font-mono text-slate-400">
                <span>ASP.NET Core 9.0 Web API Engine</span>
                <span>{API_BASE_URL.replace(/\/api\/?$/, '')}</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
