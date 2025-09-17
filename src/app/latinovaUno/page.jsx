'use client'
import React, { useMemo, useState } from "react";

/**
 * LATINOVA — Anuncios Self‑Serve (segmentación, A/B, métricas)
 *
 * Objetivo: que Emprendedores Pro y Empresas creen campañas:
 *  - Objetivo (Alcance / Clics / Leads / Ventas)
 *  - Segmentación (ciudad, idioma, intereses, reputación mínima)
 *  - Creativos A/B (texto + imagen placeholder)
 *  - Presupuesto, puja sugerida, calendario
 *  - Métricas en vivo (impresiones, CTR, CPC/CPM, CPA, ROAS simulado)
 *  - Políticas y revisión (aprobación rápida)
 *
 * Stack: React + Tailwind. Mock navegable sin dependencias externas.
 */

const Card = ({ children, className = "" }) => (
  <div className={`rounded-2xl border bg-white p-4 shadow-sm ${className}`}>{children}</div>
);
const Tag = ({ children }) => (
  <span className="inline-flex items-center rounded-full border px-2 py-0.5 text-[11px]">{children}</span>
);
const K = ({ label, value, hint }) => (
  <div className="rounded-2xl border bg-gray-50 p-3 text-center">
    <div className="text-[11px] uppercase tracking-wide text-gray-500">{label}</div>
    <div className="text-lg font-bold">{value}</div>
    {hint && <div className="text-[11px] text-gray-500">{hint}</div>}
  </div>
);

export default function LatinovaAds() {
  const [tab, setTab] = useState("create"); // create | audiences | creatives | budget | review | live

  // Estado de campaña
  const [goal, setGoal] = useState("Clics");
  const [city, setCity] = useState("Miami");
  const [lang, setLang] = useState("ES");
  const [interests, setInterests] = useState(["Ventas", "Emprendimiento"]);
  const [minCred, setMinCred] = useState(700);

  const [creativeA, setCreativeA] = useState({ title: "Aprende ventas en 30 min", desc: "Curso express para cerrar por chat.", img: "A" });
  const [creativeB, setCreativeB] = useState({ title: "Consigue más clientes hoy", desc: "Guía práctica y ejemplos reales.", img: "B" });
  const [split, setSplit] = useState(50); // % A vs B

  const [daily, setDaily] = useState(20); // presupuesto diario USD
  const [days, setDays] = useState(7);
  const [bid, setBid] = useState(0.35); // puja

  const reach = useMemo(() => Math.round((daily * days) * (minCred >= 700 ? 18 : 14)), [daily, days, minCred]);
  const estCTR = useMemo(() => (goal === "Clics" ? 3.1 : 2.2), [goal]); // %
  const estCPC = useMemo(() => Number((bid * 0.9).toFixed(2)), [bid]);

  // Simulación en vivo
  const [live, setLive] = useState({ imp: 0, clicks: 0, spend: 0, conv: 0, revenue: 0 });
  const startLive = () => {
    const imp = reach;
    const clicks = Math.round(imp * (estCTR / 100));
    const spend = Number((daily * days).toFixed(2));
    const conv = Math.round(clicks * 0.08); // 8% demo
    const revenue = conv * 12; // ticket medio demo
    setLive({ imp, clicks, spend, conv, revenue });
    setTab("live");
  };

  const roas = useMemo(() => (live.spend ? Number((live.revenue / live.spend).toFixed(2)) : 0), [live]);
  const cpm = useMemo(() => (live.imp ? Number(((live.spend / live.imp) * 1000).toFixed(2)) : 0), [live]);
  const cpc = useMemo(() => (live.clicks ? Number((live.spend / live.clicks).toFixed(2)) : 0), [live]);
  const cpa = useMemo(() => (live.conv ? Number((live.spend / live.conv).toFixed(2)) : 0), [live]);

  const toggleInterest = (k) => setInterests((arr) => arr.includes(k) ? arr.filter(x=>x!==k) : [...arr, k]);

  return (
    <div className="mx-auto max-w-md pb-16 text-gray-900">
      {/* Topbar */}
      <div className="sticky top-0 z-10 border-b bg-white/90 px-4 py-3 backdrop-blur">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded bg-gradient-to-br from-red-600 to-gray-900" />
            <span className="text-sm font-semibold">LatiNova</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            {[
              { k: "create", t: "Objetivo" },
              { k: "audiences", t: "Audiencia" },
              { k: "creatives", t: "Creativos" },
              { k: "budget", t: "Presupuesto" },
              { k: "review", t: "Revisión" },
              { k: "live", t: "En vivo" },
            ].map((x) => (
              <button key={x.k} onClick={()=>setTab(x.k)} className={`rounded-2xl px-3 py-1.5 ${tab===x.k?"bg-black text-white":"border"}`}>{x.t}</button>
            ))}
          </div>
        </div>
      </div>

      <div className="p-4">
        {tab === "create" && (
          <Card>
            <div className="mb-2 flex items-center justify-between">
              <p className="text-sm font-semibold">Objetivo de la campaña</p>
              <Tag>Borrador</Tag>
            </div>
            <select value={goal} onChange={(e)=>setGoal(e.target.value)} className="w-full rounded-2xl border px-3 py-2 text-sm">
              <option>Alcance</option>
              <option>Clics</option>
              <option>Leads</option>
              <option>Ventas</option>
            </select>
            <div className="mt-3 grid grid-cols-3 gap-2">
              <K label="Alcance est." value={reach} />
              <K label="CTR est." value={`${estCTR}%`} />
              <K label="CPC est." value={`$${estCPC}`} />
            </div>
          </Card>
        )}

        {tab === "audiences" && (
          <Card>
            <p className="text-sm font-semibold">Audiencia</p>
            <div className="mt-2 grid grid-cols-2 gap-2 text-sm">
              <div>
                <label className="text-[12px] text-gray-500">Ciudad</label>
                <select value={city} onChange={(e)=>setCity(e.target.value)} className="w-full rounded-2xl border px-3 py-2">
                  {['Miami','Orlando','NYC','Remoto'].map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="text-[12px] text-gray-500">Idioma</label>
                <select value={lang} onChange={(e)=>setLang(e.target.value)} className="w-full rounded-2xl border px-3 py-2">
                  {['ES','EN','PT','FR'].map(l => <option key={l}>{l}</option>)}
                </select>
              </div>
              <div className="col-span-2">
                <label className="text-[12px] text-gray-500">Intereses</label>
                <div className="mt-1 flex flex-wrap gap-2">
                  {['Ventas','Emprendimiento','Idiomas','Tecnología','Salud','Educación'].map(i => (
                    <button key={i} onClick={()=>toggleInterest(i)} className={`rounded-xl border px-3 py-1 text-[12px] ${interests.includes(i)?'bg-black text-white':'hover:bg-gray-50'}`}>{i}</button>
                  ))}
                </div>
              </div>
              <div className="col-span-2">
                <label className="text-[12px] text-gray-500">Reputación mínima (CredScore)</label>
                <input type="range" min={500} max={900} step={10} value={minCred} onChange={(e)=>setMinCred(Number(e.target.value))} className="w-full" />
                <div className="text-[12px] text-gray-600">Actual: <span className="font-semibold">{minCred}</span> — Limita la audiencia a perfiles con historial positivo.</div>
              </div>
            </div>
          </Card>
        )}

        {tab === "creatives" && (
          <div className="grid gap-3">
            <Card>
              <p className="text-sm font-semibold">Creativo A</p>
              <input value={creativeA.title} onChange={(e)=>setCreativeA({...creativeA, title: e.target.value})} className="mt-2 w-full rounded-2xl border px-3 py-2 text-sm" />
              <textarea value={creativeA.desc} onChange={(e)=>setCreativeA({...creativeA, desc: e.target.value})} rows={2} className="mt-2 w-full rounded-2xl border p-3 text-sm" />
              <div className="mt-2 h-24 w-full rounded-2xl bg-gradient-to-br from-red-600 to-gray-900 text-center text-white">Imagen A</div>
            </Card>
            <Card>
              <p className="text-sm font-semibold">Creativo B</p>
              <input value={creativeB.title} onChange={(e)=>setCreativeB({...creativeB, title: e.target.value})} className="mt-2 w-full rounded-2xl border px-3 py-2 text-sm" />
              <textarea value={creativeB.desc} onChange={(e)=>setCreativeB({...creativeB, desc: e.target.value})} rows={2} className="mt-2 w-full rounded-2xl border p-3 text-sm" />
              <div className="mt-2 h-24 w-full rounded-2xl bg-gradient-to-br from-gray-900 to-red-600 text-center text-white">Imagen B</div>
            </Card>
            <Card>
              <p className="text-sm font-semibold">Distribución A/B</p>
              <input type="range" min={0} max={100} value={split} onChange={(e)=>setSplit(Number(e.target.value))} className="w-full" />
              <div className="text-[12px] text-gray-600">A: <span className="font-semibold">{split}%</span> • B: <span className="font-semibold">{100 - split}%</span></div>
            </Card>
          </div>
        )}

        {tab === "budget" && (
          <Card>
            <p className="text-sm font-semibold">Presupuesto y puja</p>
            <div className="mt-2 grid grid-cols-3 gap-2 text-sm">
              <div>
                <label className="text-[12px] text-gray-500">Diario</label>
                <input type="number" value={daily} onChange={(e)=>setDaily(Number(e.target.value)||0)} className="w-full rounded-2xl border px-3 py-2" />
              </div>
              <div>
                <label className="text-[12px] text-gray-500">Días</label>
                <input type="number" value={days} onChange={(e)=>setDays(Number(e.target.value)||0)} className="w-full rounded-2xl border px-3 py-2" />
              </div>
              <div>
                <label className="text-[12px] text-gray-500">Puja sugerida</label>
                <input type="number" step="0.01" value={bid} onChange={(e)=>setBid(Number(e.target.value)||0)} className="w-full rounded-2xl border px-3 py-2" />
              </div>
            </div>
            <div className="mt-3 grid grid-cols-4 gap-2">
              <K label="Alcance" value={reach} />
              <K label="Imp. (estim.)" value={reach} />
              <K label="CTR est." value={`${estCTR}%`} />
              <K label="CPC est." value={`$${estCPC}`} />
            </div>
          </Card>
        )}

        {tab === "review" && (
          <div className="grid gap-3">
            <Card>
              <div className="mb-2 flex items-center justify-between">
                <p className="text-sm font-semibold">Revisión de campaña</p>
                <Tag>Políticas</Tag>
              </div>
              <ul className="list-disc pl-5 text-sm">
                <li>Contenido respetuoso, sin discriminación ni claims engañosos.</li>
                <li>Respeta privacidad: no segmentar por atributos sensibles.</li>
                <li>Transparencia: indica condiciones de precio/promoción.</li>
              </ul>
              <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
                <button onClick={startLive} className="col-span-2 rounded-2xl bg-black px-3 py-2 text-white">Enviar y activar</button>
                <button onClick={()=>setTab("create")} className="rounded-2xl border px-3 py-2">Editar</button>
              </div>
            </Card>
            <Card>
              <p className="text-sm font-semibold">Resumen</p>
              <div className="mt-2 grid grid-cols-2 gap-2 text-[12px]">
                <div>
                  <p><span className="font-semibold">Objetivo:</span> {goal}</p>
                  <p><span className="font-semibold">Audiencia:</span> {city}, {lang}, {interests.join(', ')}</p>
                  <p><span className="font-semibold">CredScore ≥</span> {minCred}</p>
                </div>
                <div>
                  <p><span className="font-semibold">Presupuesto:</span> ${daily}/día × {days} días</p>
                  <p><span className="font-semibold">Puja:</span> ${bid}</p>
                  <p><span className="font-semibold">Split A/B:</span> {split}% / {100 - split}%</p>
                </div>
              </div>
            </Card>
          </div>
        )}

        {tab === "live" && (
          <div className="grid gap-3">
            <Card>
              <div className="mb-2 flex items-center justify-between">
                <p className="text-sm font-semibold">Rendimiento en vivo</p>
                <Tag>Activa</Tag>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <K label="Impresiones" value={live.imp} />
                <K label="Clics" value={live.clicks} />
                <K label="Gasto" value={`$${live.spend}`} />
              </div>
              <div className="mt-2 grid grid-cols-4 gap-2">
                <K label="CTR" value={`${live.imp? ((live.clicks/live.imp)*100).toFixed(2):0}%`} />
                <K label="CPM" value={`$${cpm}`} />
                <K label="CPC" value={`$${cpc}`} />
                <K label="CPA" value={`$${cpa}`} />
              </div>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <K label="Conversiones" value={live.conv} />
                <K label="ROAS" value={`x${roas}`} />
              </div>
            </Card>
            <Card>
              <p className="text-sm font-semibold">Optimización rápida</p>
              <div className="mt-2 grid grid-cols-3 gap-2 text-xs">
                <button onClick={()=>setBid(b=>Number((b+0.05).toFixed(2)))} className="rounded-2xl border px-3 py-2 hover:bg-gray-50">Subir puja</button>
                <button onClick={()=>setDaily(d=>d+10)} className="rounded-2xl border px-3 py-2 hover:bg-gray-50">+ $10/día</button>
                <button onClick={()=>setMinCred(c=>c+20)} className="rounded-2xl border px-3 py-2 hover:bg-gray-50">↑ CredScore</button>
              </div>
              <div className="mt-2 text-[12px] text-gray-600">La segmentación por reputación ayuda a reducir fraude y mejorar calidad de leads.</div>
            </Card>
          </div>
        )}
      </div>

      <footer className="mx-auto mt-6 max-w-md px-4 pb-8 text-center text-[11px] text-gray-500">
        “El amanecer de nuevas conexiones latinas rumbo hacia la grandeza.” — Ads Self‑Serve
      </footer>
    </div>
  );
}
