'use client'
import React, { useMemo, useState } from "react";

/**
 * LATINOVA — Panel Empresa & Emprendedor Pro (navegable)
 * 
 * Dos vistas premium dentro del ecosistema:
 * 1) Dashboard Empresa: talento recomendado, filtros (habilidad/idioma/ciudad), SLA, NPS, vacantes, campañas y ROAS.
 * 2) Panel Emprendedor Pro: catálogo, ventas, reseñas, boost de anuncios (horas), cupones y objetivos de reputación.
 * 
 * Stack: React + Tailwind (sin dependencias externas).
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

const seedTalent = [
  { id: 1, name: "María R.", city: "Miami", skill: "Ventas", lang: "EN B2", cred: 812 },
  { id: 2, name: "Luis A.", city: "Orlando", skill: "Idiomas", lang: "EN C1", cred: 799 },
  { id: 3, name: "Diana C.", city: "Remoto", skill: "Marketing", lang: "EN B1", cred: 791 },
  { id: 4, name: "Carlos M.", city: "Miami", skill: "Logística", lang: "EN A2", cred: 740 },
];

const seedProducts = [
  { id: 10, title: "Corte + Barba Premium", price: 25, views: 180, clicks: 42, sales: 15, rating: 4.7 },
  { id: 11, title: "Kit Tinta Profesional", price: 39, views: 260, clicks: 51, sales: 22, rating: 4.5 },
  { id: 12, title: "Curso Express de Ventas", price: 19, views: 140, clicks: 28, sales: 11, rating: 4.6 },
];

export default function LatinovaPremium() {
  const [tab, setTab] = useState("empresa"); // empresa | pro

  return (
    <div className="mx-auto max-w-md pb-20 text-gray-900">
      <div className="sticky top-0 z-10 border-b bg-white/90 px-4 py-3 backdrop-blur">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded bg-gradient-to-br from-red-600 to-gray-900" />
            <span className="text-sm font-semibold">LatiNova</span>
          </div>
          <div className="flex gap-2 text-xs">
            <button onClick={() => setTab("empresa")} className={`rounded-2xl px-3 py-1.5 ${tab==="empresa"?"bg-black text-white":"border"}`}>Panel Empresa</button>
            <button onClick={() => setTab("pro")} className={`rounded-2xl px-3 py-1.5 ${tab==="pro"?"bg-black text-white":"border"}`}>Emprendedor Pro</button>
          </div>
        </div>
      </div>

      {tab === "empresa" ? <EmpresaView /> : <ProView />}

      <footer className="mx-auto mt-6 max-w-md px-4 pb-8 text-center text-[11px] text-gray-500">
        “El amanecer de nuevas conexiones latinas rumbo hacia la grandeza.” — Vista Premium
      </footer>
    </div>
  );
}

function EmpresaView() {
  const [city, setCity] = useState("Todas");
  const [skill, setSkill] = useState("Todas");
  const [lang, setLang] = useState("Todos");
  const [sla, setSla] = useState(48); // min promedio
  const [nps, setNps] = useState(62);
  const [roas, setRoas] = useState(2.3);
  const [budget, setBudget] = useState(120); // USD semanal

  const filtered = useMemo(() =>
    seedTalent.filter(t => (city==="Todas"||t.city===city) && (skill==="Todas"||t.skill===skill) && (lang==="Todos"||t.lang.includes(lang))),
  [city, skill, lang]);

  return (
    <div className="mx-auto max-w-md p-4">
      {/* Hero */}
      <div className="rounded-3xl bg-gradient-to-br from-red-700 via-red-600 to-gray-900 p-5 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold">Panel Empresa</h1>
            <p className="text-[12px] text-white/80">Encuentra talento confiable según reputación y comportamiento real.</p>
          </div>
          <div className="hidden gap-2 sm:flex">
            <Tag>Talento</Tag><Tag>Vacantes</Tag><Tag>Anuncios</Tag>
          </div>
        </div>
      </div>

      {/* KPIs */}
      <div className="mt-4 grid grid-cols-3 gap-2">
        <K label="SLA respuesta" value={`${sla} min`} hint="< 60 min: top 10%" />
        <K label="NPS" value={`${nps}`} hint="> 50 es saludable" />
        <K label="ROAS" value={`x${roas}`} hint="Retorno por anuncios" />
      </div>

      {/* Filtros */}
      <div className="mt-4 grid grid-cols-3 gap-2 text-xs">
        <select value={city} onChange={(e)=>setCity(e.target.value)} className="rounded-2xl border px-2 py-2">
          <option>Todas</option>
          <option>Miami</option>
          <option>Orlando</option>
          <option>Remoto</option>
        </select>
        <select value={skill} onChange={(e)=>setSkill(e.target.value)} className="rounded-2xl border px-2 py-2">
          <option>Todas</option>
          <option>Ventas</option>
          <option>Marketing</option>
          <option>Idiomas</option>
          <option>Logística</option>
        </select>
        <select value={lang} onChange={(e)=>setLang(e.target.value)} className="rounded-2xl border px-2 py-2">
          <option>Todos</option>
          <option>EN C1</option>
          <option>EN B2</option>
          <option>EN B1</option>
          <option>EN A2</option>
        </select>
      </div>

      {/* Talento Recomendado */}
      <Card className="mt-3">
        <div className="mb-2 flex items-center justify-between">
          <p className="text-sm font-semibold">Talento recomendado</p>
          <span className="text-[11px] text-gray-500">Filtrado por ciudad/skill/idioma</span>
        </div>
        <div className="divide-y">
          {filtered.map((t) => (
            <div key={t.id} className="flex items-center justify-between py-2">
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-gradient-to-br from-red-600 to-gray-900" />
                <div>
                  <p className="text-sm font-medium">{t.name}</p>
                  <p className="text-[12px] text-gray-500">{t.city} • {t.skill} • {t.lang}</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-[10px] uppercase text-gray-500">CredScore</div>
                <div className="text-sm font-bold text-red-600">{t.cred}</div>
                <button className="mt-1 rounded-xl border px-2 py-1 text-[11px] hover:bg-gray-50">Invitar</button>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Vacantes */}
      <Card className="mt-3">
        <div className="mb-2 flex items-center justify-between">
          <p className="text-sm font-semibold">Vacantes</p>
          <button className="rounded-xl bg-black px-3 py-1.5 text-[11px] text-white">Crear vacante</button>
        </div>
        <div className="space-y-2 text-sm">
          <VacanteRow title="Community Manager Jr." apps={23} etapa="Entrevistas" />
          <VacanteRow title="Asistente de Ventas" apps={41} etapa="Screening" />
        </div>
      </Card>

      {/* Campañas */}
      <Card className="mt-3">
        <div className="mb-2 flex items-center justify-between">
          <p className="text-sm font-semibold">Campañas de anuncios</p>
          <span className="text-[11px] text-gray-500">Presupuesto semanal</span>
        </div>
        <div className="grid grid-cols-3 gap-2 text-center text-xs">
          <div className="rounded-2xl border p-3">
            <div className="text-[11px] uppercase text-gray-500">Presupuesto</div>
            <div className="text-lg font-bold">${budget}</div>
            <button onClick={()=>setBudget(b=>b+20)} className="mt-2 w-full rounded-xl border px-2 py-1 hover:bg-gray-50">+ $20</button>
          </div>
          <div className="rounded-2xl border p-3">
            <div className="text-[11px] uppercase text-gray-500">CTR</div>
            <div className="text-lg font-bold">2.8%</div>
            <div className="text-[11px] text-gray-500">Creativo A</div>
          </div>
          <div className="rounded-2xl border p-3">
            <div className="text-[11px] uppercase text-gray-500">ROAS</div>
            <div className="text-lg font-bold">x{roas}</div>
            <button onClick={()=>setRoas(r=>Number((r+0.1).toFixed(1)))} className="mt-2 w-full rounded-xl border px-2 py-1 hover:bg-gray-50">Optimizar</button>
          </div>
        </div>
      </Card>

      {/* Servicio al cliente */}
      <Card className="mt-3">
        <div className="mb-2 flex items-center justify-between">
          <p className="text-sm font-semibold">Atención al cliente</p>
          <span className="text-[11px] text-gray-500">SLA objetivo: 60 min</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          <K label="SLA actual" value={`${sla} min`} />
          <K label="Consultas abiertas" value={7} />
          <K label="Resolución 24h" value={"92%"} />
        </div>
        <div className="mt-2 text-right">
          <button onClick={()=>setSla(s=>Math.max(12, s-6))} className="rounded-xl border px-3 py-1.5 text-[11px] hover:bg-gray-50">Mejorar SLA</button>
        </div>
      </Card>
    </div>
  );
}

function VacanteRow({ title, apps, etapa }) {
  return (
    <div className="flex items-center justify-between rounded-2xl border p-3">
      <div>
        <p className="text-sm font-semibold">{title}</p>
        <p className="text-[12px] text-gray-500">{apps} postulaciones • {etapa}</p>
      </div>
      <div className="flex gap-2 text-[11px]">
        <button className="rounded-xl border px-2 py-1 hover:bg-gray-50">Ver</button>
        <button className="rounded-xl border px-2 py-1 hover:bg-gray-50">Pausar</button>
      </div>
    </div>
  );
}

function ProView() {
  const [hours, setHours] = useState(4); // horas de anuncios
  const [coupon, setCoupon] = useState("PRO10");
  const [sales, setSales] = useState(seedProducts.reduce((a,b)=>a+b.sales,0));
  const [rating, setRating] = useState(4.6);

  const addSale = (id) => {
    const p = seedProducts.find(x=>x.id===id);
    if (!p) return;
    p.sales += 1; // demo
    setSales(seedProducts.reduce((a,b)=>a+b.sales,0));
  };

  return (
    <div className="mx-auto max-w-md p-4">
      <div className="rounded-3xl bg-gradient-to-br from-red-700 via-red-600 to-gray-900 p-5 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold">Emprendedor Pro</h1>
            <p className="text-[12px] text-white/80">Gestiona tu catálogo, anuncios y reputación para vender más.</p>
          </div>
          <div className="hidden gap-2 sm:flex">
            <Tag>Ventas</Tag><Tag>Anuncios</Tag><Tag>Reseñas</Tag>
          </div>
        </div>
      </div>

      {/* KPIs */}
      <div className="mt-4 grid grid-cols-3 gap-2">
        <K label="Ventas" value={sales} />
        <K label="Horas anuncios" value={`${hours} h`} hint="Incluye 4h gratis Pro" />
        <K label="Rating" value={rating} hint="> 4.5 excelente" />
      </div>

      {/* Catálogo */}
      <Card className="mt-3">
        <div className="mb-2 flex items-center justify-between">
          <p className="text-sm font-semibold">Catálogo</p>
          <button className="rounded-xl bg-black px-3 py-1.5 text-[11px] text-white">Nuevo producto</button>
        </div>
        <div className="space-y-2">
          {seedProducts.map((p)=> (
            <div key={p.id} className="flex items-center justify-between rounded-2xl border p-3 text-sm">
              <div>
                <p className="font-medium">{p.title}</p>
                <p className="text-[12px] text-gray-500">${p.price} • {p.views} vistas • {p.clicks} clics • {p.sales} ventas</p>
              </div>
              <div className="flex flex-col items-end gap-1">
                <div className="text-[11px]">⭐ {p.rating}</div>
                <div className="flex gap-1 text-[11px]">
                  <button className="rounded-xl border px-2 py-1 hover:bg-gray-50">Editar</button>
                  <button onClick={()=>addSale(p.id)} className="rounded-xl border px-2 py-1 hover:bg-gray-50">+ venta</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Boost de anuncios */}
      <Card className="mt-3">
        <div className="mb-2 flex items-center justify-between">
          <p className="text-sm font-semibold">Boost de anuncios</p>
          <span className="text-[11px] text-gray-500">Horas disponibles</span>
        </div>
        <div className="grid grid-cols-3 gap-2 text-center text-xs">
          <div className="rounded-2xl border p-3">
            <div className="text-[11px] uppercase text-gray-500">Horas</div>
            <div className="text-lg font-bold">{hours}</div>
            <button onClick={()=>setHours(h=>h+2)} className="mt-2 w-full rounded-xl border px-2 py-1 hover:bg-gray-50">+ 2h</button>
          </div>
          <div className="rounded-2xl border p-3">
            <div className="text-[11px] uppercase text-gray-500">Segmento</div>
            <div className="text-lg font-bold">Ciudad</div>
            <button className="mt-2 w-full rounded-xl border px-2 py-1 hover:bg-gray-50">Editar</button>
          </div>
          <div className="rounded-2xl border p-3">
            <div className="text-[11px] uppercase text-gray-500">Costo</div>
            <div className="text-lg font-bold">$0*</div>
            <div className="text-[11px] text-gray-500">*Incluye 4h Pro</div>
          </div>
        </div>
      </Card>

      {/* Cupones y reseñas */}
      <Card className="mt-3">
        <div className="mb-2 flex items-center justify-between">
          <p className="text-sm font-semibold">Cupones y reseñas</p>
          <span className="text-[11px] text-gray-500">Fomenta ventas y reputación</span>
        </div>
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="rounded-2xl border p-3">
            <div className="text-[11px] uppercase text-gray-500">Cupón activo</div>
            <div className="text-lg font-bold">{coupon}</div>
            <button onClick={()=>setCoupon("PRO15")} className="mt-2 w-full rounded-xl border px-2 py-1 hover:bg-gray-50">Cambiar a PRO15</button>
          </div>
          <div className="rounded-2xl border p-3">
            <div className="text-[11px] uppercase text-gray-500">Reseñas</div>
            <div className="text-lg font-bold">4.6 ⭐</div>
            <button onClick={()=>setRating(r=>Number((Math.min(5, r+0.1)).toFixed(1)))} className="mt-2 w-full rounded-xl border px-2 py-1 hover:bg-gray-50">Mejorar servicio</button>
          </div>
        </div>
      </Card>

      {/* Objetivos de reputación */}
      <Card className="mt-3">
        <p className="text-sm font-semibold">Objetivos de reputación</p>
        <ul className="mt-2 list-disc pl-5 text-sm">
          <li>Mantener respuesta &lt; 30 min por 7 días seguidos (Badge: Atención Ejemplar)</li>
          <li>Completar 2 cursos de producto/ventas este mes (+8 a CredScore)</li>
          <li>Zero disputas abiertas durante 30 días (Sello: Vendedor Responsable)</li>
        </ul>
      </Card>
    </div>
  );
}
