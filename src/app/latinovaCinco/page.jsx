'use client'
import React, { useMemo, useState } from "react";

/**
 * LATINOVA — Centro de Ayuda & Ética (navegable)
 *
 * Objetivo: dar confianza y claridad a usuarios, emprendedores y empresas:
 *  - FAQ guiado
 *  - Políticas clave (privacidad, reputación, comunidad, anuncios)
 *  - Reporte / Apelación (tickets con estados)
 *  - Transparencia algorítmica (qué señales se usan / no se usan)
 *  - Privacidad y consentimiento granular (opt-ins, visibilidad)
 *  - Exportación de datos (simulada) y eliminar cuenta (simulado)
 *  - Contacto soporte (SLA)
 *
 * Stack: React + Tailwind. Mock navegable.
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

export default function LatinovaHelpEthics() {
  const [tab, setTab] = useState("faq"); // faq | policies | report | transparency | privacy | export | contact
  const [role, setRole] = useState("user"); // user | company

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
            <select value={role} onChange={(e)=>setRole(e.target.value)} className="rounded-2xl border px-2 py-1">
              <option value="user">Usuario</option>
              <option value="company">Empresa</option>
            </select>
            {[
              { k: "faq", t: "FAQ" },
              { k: "policies", t: "Políticas" },
              { k: "report", t: "Reporte/Appeal" },
              { k: "transparency", t: "Transparencia" },
              { k: "privacy", t: "Privacidad" },
              { k: "export", t: "Datos" },
              { k: "contact", t: "Soporte" },
            ].map((x) => (
              <button key={x.k} onClick={()=>setTab(x.k)} className={`rounded-2xl px-3 py-1.5 ${tab===x.k?"bg-black text-white":"border"}`}>{x.t}</button>
            ))}
          </div>
        </div>
      </div>

      {/* Contenido */}
      <div className="p-4">
        {tab === "faq" && <FAQ role={role} />}
        {tab === "policies" && <Policies role={role} />}
        {tab === "report" && <ReportAppeal role={role} />}
        {tab === "transparency" && <Transparency role={role} />}
        {tab === "privacy" && <Privacy role={role} />}
        {tab === "export" && <ExportData role={role} />}
        {tab === "contact" && <Contact role={role} />}
      </div>

      <footer className="mx-auto mt-6 max-w-md px-4 pb-8 text-center text-[11px] text-gray-500">
        “El amanecer de nuevas conexiones latinas rumbo hacia la grandeza.” — Ayuda & Ética
      </footer>
    </div>
  );
}

function FAQ({ role }) {
  const faqs = role === "user" ? [
    { q: "¿Qué es el CredScore?", a: "Es una señal de confianza basada en lo que haces dentro de LatiNova: cursos, respuestas, ventas/contrataciones y trato en la app." },
    { q: "¿Puedo perder puntos?", a: "Sí: por incumplimientos, lenguaje ofensivo o disputas confirmadas. También hay recuperación con constancia y mediación." },
    { q: "¿Quién ve mi reputación?", a: "Resumen visible para todos; detalles avanzados visibles solo para empresas y en planes Premium/Empresa." },
  ] : [
    { q: "¿Cómo filtro por reputación?", a: "Puedes establecer CredScore mínimo en Empleos y Anuncios para mejorar la calidad de postulantes y leads." },
    { q: "¿Cómo mejora mi reputación de empresa?", a: "SLA de respuesta, cumplimiento de contratos, reseñas de usuarios y resolver disputas elevan tu score." },
    { q: "¿Políticas de anuncios?", a: "Contenido respetuoso, sin discriminación ni claims engañosos; no segmentación por atributos sensibles." },
  ];
  return (
    <div>
      <div className="rounded-3xl bg-gradient-to-br from-red-700 via-red-600 to-gray-900 p-5 text-white">
        <h1 className="text-xl font-bold">Centro de Ayuda</h1>
        <p className="text-[12px] text-white/80">Preguntas frecuentes para {role === 'user' ? 'usuarios' : 'empresas'}.</p>
      </div>
      <div className="mt-3 grid gap-2">
        {faqs.map((f, i) => (
          <Card key={i}>
            <p className="text-sm font-semibold">{f.q}</p>
            <p className="mt-1 text-sm text-gray-700">{f.a}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}

function Policies({ role }) {
  return (
    <div>
      <h2 className="text-base font-semibold">Políticas clave</h2>
      <div className="mt-2 grid gap-2">
        <Card>
          <p className="text-sm font-semibold">Privacidad</p>
          <ul className="mt-2 list-disc pl-5 text-sm text-gray-700">
            <li>Solo medimos acciones dentro de LatiNova. Nunca accedemos a sensores del dispositivo sin permiso.</li>
            <li>El usuario controla qué muestra públicamente (perfil, badges, historial resumido).</li>
            <li>Datos portables y borrables bajo solicitud (ver sección “Datos”).</li>
          </ul>
        </Card>
        <Card>
          <p className="text-sm font-semibold">Reputación</p>
          <ul className="mt-2 list-disc pl-5 text-sm text-gray-700">
            <li>Señales positivas: constancia, finalización de cursos, buena atención, reseñas.</li>
            <li>Señales negativas: incumplimientos y disputas confirmadas (siempre con opción de apelación).</li>
            <li>Transparencia: cada ajuste muestra el motivo y cómo recuperarse.</li>
          </ul>
        </Card>
        <Card>
          <p className="text-sm font-semibold">Comunidad</p>
          <ul className="mt-2 list-disc pl-5 text-sm text-gray-700">
            <li>Cero tolerancia a acoso, odio o spam.</li>
            <li>Moderación humana + IA; apelación disponible.</li>
            <li>Reglas iguales para todos los roles.</li>
          </ul>
        </Card>
        <Card>
          <p className="text-sm font-semibold">Anuncios</p>
          <ul className="mt-2 list-disc pl-5 text-sm text-gray-700">
            <li>Prohibido discriminar a individuos o grupos; segmentación por reputación se usa solo para calidad de tráfico.</li>
            <li>Transparencia en promociones y precios. Sin claims falsos.</li>
            <li>Revisión rápida y bloqueo ante abuso reiterado.</li>
          </ul>
        </Card>
      </div>
    </div>
  );
}

function ReportAppeal({ role }) {
  const [tickets, setTickets] = useState([
    { id: 1001, type: "reporte", title: "Lenguaje ofensivo en foro", status: "Abierto" },
    { id: 1002, type: "apelacion", title: "Incumplimiento no fue mi culpa", status: "En revisión" },
  ]);
  const [type, setType] = useState("reporte");
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

  const submit = () => {
    if (!title.trim()) return;
    setTickets((T) => [{ id: Date.now(), type, title, status: "Abierto" }, ...T]);
    setTitle(""); setDesc("");
  };

  const next = (id) => setTickets((T) => T.map(t => t.id === id ? { ...t, status: t.status === "Abierto" ? "En revisión" : t.status === "En revisión" ? "Resuelto" : "Resuelto" } : t));

  return (
    <div>
      <h2 className="text-base font-semibold">Reporte / Apelación</h2>
      <Card className="mt-2">
        <div className="grid gap-2 text-sm">
          <div className="grid grid-cols-3 gap-2">
            <div className="col-span-1">
              <label className="text-[12px] text-gray-500">Tipo</label>
              <select value={type} onChange={(e)=>setType(e.target.value)} className="w-full rounded-2xl border px-3 py-2">
                <option value="reporte">Reporte</option>
                <option value="apelacion">Apelación</option>
              </select>
            </div>
            <div className="col-span-2">
              <label className="text-[12px] text-gray-500">Asunto</label>
              <input value={title} onChange={(e)=>setTitle(e.target.value)} className="w-full rounded-2xl border px-3 py-2" />
            </div>
          </div>
          <label className="text-[12px] text-gray-500">Descripción</label>
          <textarea value={desc} onChange={(e)=>setDesc(e.target.value)} rows={3} className="rounded-2xl border p-3" placeholder="Explica lo sucedido…" />
          <button onClick={submit} className="mt-2 w-full rounded-2xl bg-black py-2 text-white">Enviar</button>
        </div>
      </Card>

      <Card className="mt-3">
        <div className="mb-2 flex items-center justify-between">
          <p className="text-sm font-semibold">Tus tickets</p>
          <Tag>SLA objetivo: 48h</Tag>
        </div>
        <div className="divide-y">
          {tickets.map(t => (
            <div key={t.id} className="flex items-center justify-between py-2 text-sm">
              <div>
                <p className="font-medium">#{t.id} — {t.title}</p>
                <p className="text-[12px] text-gray-500">{t.type} • {t.status}</p>
              </div>
              {t.status !== "Resuelto" && (
                <button onClick={()=>next(t.id)} className="rounded-xl border px-3 py-1.5 text-[11px] hover:bg-gray-50">Avanzar</button>
              )}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function Transparency({ role }) {
  const signals = [
    { name: "Cursos completados", used: true, weight: "+" },
    { name: "SLA de respuesta", used: true, weight: "+" },
    { name: "Reseñas verificadas", used: true, weight: "+" },
    { name: "Disputas confirmadas", used: true, weight: "−" },
    { name: "Edad, raza, religión", used: false, weight: "—" },
    { name: "Ubicación precisa (GPS)", used: false, weight: "—" },
  ];
  return (
    <div>
      <h2 className="text-base font-semibold">Transparencia algorítmica</h2>
      <Card className="mt-2">
        <p className="text-sm">Te mostramos qué señales influyen en tu reputación y cuáles nunca usamos.</p>
        <div className="mt-2 grid gap-2">
          {signals.map((s, i) => (
            <div key={i} className="flex items-center justify-between rounded-2xl border p-3 text-sm">
              <div>
                <p className="font-medium">{s.name}</p>
                <p className="text-[12px] text-gray-500">{s.used ? (s.weight === "+" ? "Suma" : "Resta") : "No se usa"}</p>
              </div>
              <Tag>{s.used ? (s.weight === "+" ? "+" : "−") : "—"}</Tag>
            </div>
          ))}
        </div>
      </Card>
      <Card className="mt-2 text-[12px] text-gray-600">
        <p>Tu panel de “Historial de reputación” en el Perfil explica cada cambio y rutas de recuperación.</p>
      </Card>
    </div>
  );
}

function Privacy({ role }) {
  const [profilePublic, setProfilePublic] = useState(true);
  const [showBadges, setShowBadges] = useState(true);
  const [showHistory, setShowHistory] = useState(false);
  const [adsConsent, setAdsConsent] = useState(true);

  return (
    <div>
      <h2 className="text-base font-semibold">Privacidad y consentimiento</h2>
      <Card className="mt-2">
        <div className="grid gap-2 text-sm">
          <Toggle label="Perfil público" checked={profilePublic} onChange={setProfilePublic} hint="Permite que te descubran más fácil." />
          <Toggle label="Mostrar badges" checked={showBadges} onChange={setShowBadges} hint="Logros visibles en tu perfil." />
          <Toggle label="Mostrar historial detallado" checked={showHistory} onChange={setShowHistory} hint="Solo recomendable en Premium/Empresa." />
          <Toggle label="Consentimiento anuncios personalizados" checked={adsConsent} onChange={setAdsConsent} hint="Basado en tu actividad dentro de LatiNova." />
        </div>
      </Card>
      <Card className="mt-2 text-[12px] text-gray-600">
        <p>Puedes cambiar estos ajustes en cualquier momento. Tu experiencia seguirá funcionando incluso con perfil privado.</p>
      </Card>
    </div>
  );
}

function Toggle({ label, checked, onChange, hint }) {
  return (
    <div className="flex items-center justify-between rounded-2xl border p-3">
      <div>
        <p className="text-sm font-medium">{label}</p>
        {hint && <p className="text-[12px] text-gray-500">{hint}</p>}
      </div>
      <button onClick={()=>onChange(!checked)} className={`h-7 w-12 rounded-full ${checked? 'bg-black':'bg-gray-300'} relative`}> 
        <span className={`absolute top-1 left-1 h-5 w-5 rounded-full bg-white transition ${checked? 'translate-x-5':''}`} />
      </button>
    </div>
  );
}

function ExportData({ role }) {
  const [size, setSize] = useState(1.2); // MB simulado
  const [progress, setProgress] = useState(0);
  const start = () => {
    setProgress((p) => (p >= 100 ? 0 : 100));
  };
  return (
    <div>
      <h2 className="text-base font-semibold">Tus datos</h2>
      <Card className="mt-2">
        <p className="text-sm font-semibold">Exportación</p>
        <p className="text-[12px] text-gray-600">Descarga un archivo con tu perfil, historial de reputación, cursos, mensajes (metadatos) y compras/ventas.</p>
        <div className="mt-2 flex items-center justify-between text-sm">
          <span>Tamaño estimado</span>
          <span className="font-semibold">{size} MB</span>
        </div>
        <button onClick={start} className="mt-2 w-full rounded-2xl bg-black py-2 text-white">Preparar archivo</button>
        <div className="mt-2 h-2 w-full rounded-2xl bg-gray-200">
          <div className="h-2 rounded-2xl bg-gradient-to-r from-red-600 to-gray-900" style={{ width: `${progress}%` }} />
        </div>
      </Card>
      <Card className="mt-2">
        <p className="text-sm font-semibold">Eliminar cuenta</p>
        <p className="text-[12px] text-gray-600">Solicita eliminación con un periodo de gracia y respaldo legal de transacciones anteriores.</p>
        <button className="mt-2 w-full rounded-2xl border py-2 text-sm hover:bg-gray-50">Solicitar eliminación</button>
      </Card>
    </div>
  );
}

function Contact({ role }) {
  return (
    <div>
      <h2 className="text-base font-semibold">Soporte</h2>
      <Card className="mt-2">
        <div className="grid grid-cols-3 gap-2">
          <K label="SLA" value="48h" hint="Objetivo de respuesta" />
          <K label="Estado" value="Operativo" />
          <K label="Tickets abiertos" value={3} />
        </div>
      </Card>
      <Card className="mt-2">
        <p className="text-sm font-semibold">Canales</p>
        <ul className="mt-2 list-disc pl-5 text-sm text-gray-700">
          <li>Formulario interno (sección Reporte/Appeal)</li>
          <li>Correo de soporte verificado</li>
          <li>ONGs aliadas (acompañamiento)</li>
        </ul>
      </Card>
      <Card className="mt-2 text-[12px] text-gray-600">
        <p>Recuerda: el sistema prioriza el respeto y la recuperación. El objetivo es construir puentes, no castigos.</p>
      </Card>
    </div>
  );
}
