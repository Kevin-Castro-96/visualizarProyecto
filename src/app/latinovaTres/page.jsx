'use client'
import React, { useMemo, useState } from "react";

/**
 * LATINOVA — Admin Interno (navegable)
 *
 * Objetivo: operaciones, seguridad y crecimiento controlado:
 *  - Panel de estado (métricas globales)
 *  - Moderación (colas: contenido, usuarios, empresas)
 *  - Partners (ONGs, medios, aliados)
 *  - Auditoría (logs, cambios de reputación, exportables)
 *  - Riesgo & Cumplimiento (flags, tendencias, geos)
 *  - Feature Flags (activar módulos por cohortes)
 *
 * Stack: React + Tailwind. Mock navegable, sin dependencias externas.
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

export default function LatinovaAdmin() {
  const [tab, setTab] = useState("status"); // status | mod | partners | audit | risk | flags

  return (
    <div className="mx-auto max-w-md pb-16 text-gray-900">
      {/* Topbar */}
      <div className="sticky top-0 z-10 border-b bg-white/90 px-4 py-3 backdrop-blur">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded bg-gradient-to-br from-red-600 to-gray-900" />
            <span className="text-sm font-semibold">LatiNova — Admin</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            {[
              { k: "status", t: "Estado" },
              { k: "mod", t: "Moderación" },
              { k: "partners", t: "Partners" },
              { k: "audit", t: "Auditoría" },
              { k: "risk", t: "Riesgo" },
              { k: "flags", t: "Flags" },
            ].map((x) => (
              <button key={x.k} onClick={()=>setTab(x.k)} className={`rounded-2xl px-3 py-1.5 ${tab===x.k?"bg-black text-white":"border"}`}>{x.t}</button>
            ))}
          </div>
        </div>
      </div>

      {/* Contenido */}
      <div className="p-4">
        {tab === "status" && <Status />}
        {tab === "mod" && <Moderation />}
        {tab === "partners" && <Partners />}
        {tab === "audit" && <Audit />}
        {tab === "risk" && <Risk />}
        {tab === "flags" && <Flags />}
      </div>

      <footer className="mx-auto mt-6 max-w-md px-4 pb-8 text-center text-[11px] text-gray-500">
        “El amanecer de nuevas conexiones latinas rumbo hacia la grandeza.” — Admin
      </footer>
    </div>
  );
}

function Status() {
  return (
    <div>
      <div className="rounded-3xl bg-gradient-to-br from-red-700 via-red-600 to-gray-900 p-5 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold">Estado de la plataforma</h1>
            <p className="text-[12px] text-white/80">Métricas globales (demo)</p>
          </div>
          <Tag>Operativo</Tag>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2">
        <K label="Usuarios" value="12,408" hint="activos mensuales" />
        <K label="Empresas" value="1,142" hint="verificadas" />
        <K label="Cursos" value="328" hint="publicados" />
      </div>
      <div className="mt-2 grid grid-cols-3 gap-2">
        <K label="Órdenes" value="5,921" hint="30 días" />
        <K label="Disputas" value="74" hint="tasa 1.2%" />
        <K label="Tiempo resp." value="41min" hint="SLA mediana" />
      </div>
      <Card className="mt-3">
        <p className="text-sm font-semibold">Alertas</p>
        <ul className="mt-2 list-disc pl-5 text-sm text-gray-700">
          <li>Aumento de reportes en “Idiomas” (x1.6).</li>
          <li>Campañas con CPC &gt; $0.60 (revisar pujas).</li>
          <li>3 empresas con SLA &gt; 120min (riesgo reputación).</li>
        </ul>
      </Card>
    </div>
  );
}

function Moderation() {
  const [queue, setQueue] = useState([
    { id: 9001, type: "post", title: "Oferta engañosa", by: "user:102", forum: "Ventas" },
    { id: 9002, type: "msg", title: "Posible acoso", by: "user:214", forum: "Chat" },
    { id: 9003, type: "listing", title: "Producto duplicado", by: "biz:88", forum: "Marketplace" },
  ]);
  const approve = (id) => setQueue((Q)=>Q.filter(x=>x.id!==id));
  const remove = (id) => setQueue((Q)=>Q.filter(x=>x.id!==id));
  return (
    <div>
      <h2 className="text-base font-semibold">Moderación</h2>
      <Card className="mt-2">
        <div className="mb-2 flex items-center justify-between">
          <p className="text-sm font-semibold">Cola</p>
          <Tag>Tiempo mediano: 3h</Tag>
        </div>
        <div className="space-y-2 text-sm">
          {queue.map((q) => (
            <div key={q.id} className="flex items-center justify-between rounded-2xl border p-3">
              <div>
                <p className="font-medium">#{q.id} — {q.title}</p>
                <p className="text-[12px] text-gray-500">{q.type} • {q.forum} • {q.by}</p>
              </div>
              <div className="flex gap-1 text-[11px]">
                <button onClick={()=>approve(q.id)} className="rounded-xl border px-2 py-1 hover:bg-gray-50">Aprobar</button>
                <button onClick={()=>remove(q.id)} className="rounded-xl border px-2 py-1 hover:bg-gray-50">Eliminar</button>
                <button className="rounded-xl border px-2 py-1 hover:bg-gray-50">Ver historial</button>
              </div>
            </div>
          ))}
        </div>
      </Card>
      <Card className="mt-2">
        <p className="text-sm font-semibold">Acciones masivas</p>
        <div className="mt-2 grid grid-cols-3 gap-2 text-xs">
          <button className="rounded-2xl border px-3 py-2 hover:bg-gray-50">Silenciar 24h</button>
          <button className="rounded-2xl border px-3 py-2 hover:bg-gray-50">Pedir edición</button>
          <button className="rounded-2xl border px-3 py-2 hover:bg-gray-50">Escalar a soporte</button>
        </div>
        <p className="mt-2 text-[12px] text-gray-600">Toda medida genera ticket y opción de apelación visible para el usuario.</p>
      </Card>
    </div>
  );
}

function Partners() {
  const [list, setList] = useState([
    { id: 1, name: "ONG Conecta", type: "ONG", scope: "Idiomas", status: "Activo" },
    { id: 2, name: "Radio Brilla", type: "Medio", scope: "Promoción", status: "Activo" },
    { id: 3, name: "Fundación Tech", type: "ONG", scope: "Cursos", status: "Pendiente" },
  ]);
  const toggle = (id) => setList((L)=>L.map(x=>x.id===id?{...x, status: x.status==="Activo"?"Pausado":"Activo"}:x));
  return (
    <div>
      <h2 className="text-base font-semibold">Partners</h2>
      <Card className="mt-2">
        <div className="space-y-2 text-sm">
          {list.map(p => (
            <div key={p.id} className="flex items-center justify-between rounded-2xl border p-3">
              <div>
                <p className="font-medium">{p.name}</p>
                <p className="text-[12px] text-gray-500">{p.type} • {p.scope}</p>
              </div>
              <div className="flex items-center gap-2 text-[11px]">
                <Tag>{p.status}</Tag>
                <button onClick={()=>toggle(p.id)} className="rounded-xl border px-2 py-1 hover:bg-gray-50">Activar/Pausar</button>
              </div>
            </div>
          ))}
        </div>
      </Card>
      <Card className="mt-2 text-[12px] text-gray-600">
        <p>Los partners activos pueden coemitir certificados y apoyar en soporte comunitario.</p>
      </Card>
    </div>
  );
}

function Audit() {
  const [logs, setLogs] = useState([
    { id: 5001, ts: "2025-09-10", actor: "mod:12", action: "ajuste_reputacion", detail: "+8 por curso" },
    { id: 5002, ts: "2025-09-12", actor: "mod:4", action: "resolucion_disputa", detail: "acuerdo amistoso" },
    { id: 5003, ts: "2025-09-14", actor: "sys", action: "flag_anuncio", detail: "CPC alto" },
  ]);
  const [q, setQ] = useState("");
  const filtered = useMemo(()=> logs.filter(l => (l.actor + l.action + l.detail).toLowerCase().includes(q.toLowerCase())), [logs, q]);
  return (
    <div>
      <h2 className="text-base font-semibold">Auditoría</h2>
      <Card className="mt-2">
        <div className="grid grid-cols-3 gap-2 text-xs">
          <input value={q} onChange={(e)=>setQ(e.target.value)} placeholder="Buscar" className="col-span-2 rounded-2xl border px-3 py-2" />
          <button className="rounded-2xl border px-3 py-2 hover:bg-gray-50">Exportar CSV</button>
        </div>
        <div className="mt-2 divide-y text-sm">
          {filtered.map(l => (
            <div key={l.id} className="flex items-center justify-between py-2">
              <div>
                <p className="font-medium">#{l.id} — {l.action}</p>
                <p className="text-[12px] text-gray-500">{l.ts} • {l.actor} • {l.detail}</p>
              </div>
              <button className="rounded-xl border px-2 py-1 text-[11px] hover:bg-gray-50">Ver JSON</button>
            </div>
          ))}
        </div>
      </Card>
      <Card className="mt-2 text-[12px] text-gray-600">
        <p>Todos los cambios sensibles generan log con actor, timestamp y motivo.</p>
      </Card>
    </div>
  );
}

function Risk() {
  const [geo, setGeo] = useState("Global");
  const [flags, setFlags] = useState([
    { id: 7001, kind: "abuso", note: "picos de reportes en Idiomas", geo: "Global", level: "medio" },
    { id: 7002, kind: "fraude", note: "múltiples órdenes anuladas", geo: "Miami", level: "alto" },
  ]);
  const escalate = (id) => setFlags((F)=>F.map(f=>f.id===id?{...f, level: f.level==="alto"?"crítico":"alto"}:f));
  return (
    <div>
      <h2 className="text-base font-semibold">Riesgo & Cumplimiento</h2>
      <div className="mt-2 grid grid-cols-3 gap-2">
        <K label="Incidentes" value={flags.length} />
        <K label="Geo" value={geo} />
        <K label="Bloqueos" value={3} />
      </div>
      <Card className="mt-2">
        <div className="space-y-2 text-sm">
          {flags.map(f => (
            <div key={f.id} className="flex items-center justify-between rounded-2xl border p-3">
              <div>
                <p className="font-medium">{f.kind.toUpperCase()} — {f.level}</p>
                <p className="text-[12px] text-gray-500">{f.geo} • {f.note}</p>
              </div>
              <div className="flex gap-1 text-[11px]">
                <button onClick={()=>escalate(f.id)} className="rounded-xl border px-2 py-1 hover:bg-gray-50">Escalar</button>
                <button className="rounded-xl border px-2 py-1 hover:bg-gray-50">Mitigar</button>
              </div>
            </div>
          ))}
        </div>
      </Card>
      <Card className="mt-2 text-[12px] text-gray-600">
        <p>Las acciones de riesgo respetan privacidad y debida diligencia. Siempre hay opción de apelación y revisión humana.</p>
      </Card>
    </div>
  );
}

function Flags() {
  const [features, setFeatures] = useState([
    { key: "gamificacion_v1", name: "Gamificación v1", on: true, cohort: "10%" },
    { key: "ads_ab", name: "Ads A/B Testing", on: true, cohort: "50%" },
    { key: "escrow_beta", name: "Escrow Beta", on: false, cohort: "5%" },
  ]);
  const toggle = (key) => setFeatures((F)=>F.map(f=>f.key===key?{...f, on: !f.on}:f));
  return (
    <div>
      <h2 className="text-base font-semibold">Feature Flags</h2>
      <Card className="mt-2">
        <div className="space-y-2 text-sm">
          {features.map(f => (
            <div key={f.key} className="flex items-center justify-between rounded-2xl border p-3">
              <div>
                <p className="font-medium">{f.name}</p>
                <p className="text-[12px] text-gray-500">Cohorte: {f.cohort}</p>
              </div>
              <div className="flex items-center gap-2 text-[11px]">
                <Tag>{f.on? 'On':'Off'}</Tag>
                <button onClick={()=>toggle(f.key)} className="rounded-xl border px-2 py-1 hover:bg-gray-50">Alternar</button>
              </div>
            </div>
          ))}
        </div>
      </Card>
      <Card className="mt-2 text-[12px] text-gray-600">
        <p>Experimenta por cohortes antes de despliegue global. Mide impacto en NPS, SLA y tasa de disputas.</p>
      </Card>
    </div>
  );
}
