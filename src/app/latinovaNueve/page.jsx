'use client'
import React, { useMemo, useState } from "react";

/**
 * LATINOVA — MVP Navegable (Experiencia Completa)
 * 
 * Objetivo: simular la app lista para usar con navegación entre
 * Bienvenida → Inicio → Cursos → Empleos → Comunidad → Perfil → Gamificación.
 * Incluye vistas para Usuario y Empresa, planes (Free/Premium/Empresa),
 * CredScore con historial, Ranking, Código Ético y feedback en tiempo real.
 * 
 * Stack: React + Tailwind (sin dependencias externas).
 */

// --- Utilidades UI ---
const Pill = ({ children }) => (
  <span className="inline-flex items-center rounded-full bg-white/20 px-2.5 py-1 text-[11px] text-white">
    {children}
  </span>
);

const Badge = ({ children, tone = "gray" }) => (
  <span
    className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] border ${
      tone === "amber"
        ? "border-amber-300 text-amber-800 bg-amber-50"
        : tone === "green"
        ? "border-green-300 text-green-800 bg-green-50"
        : tone === "red"
        ? "border-red-300 text-red-800 bg-red-50"
        : "border-gray-200 text-gray-700 bg-white"
    }`}
  >
    {children}
  </span>
);

const Card = ({ children, className = "" }) => (
  <div className={`rounded-2xl border bg-white p-4 shadow-sm ${className}`}>{children}</div>
);

const Toolbar = ({ children }) => (
  <div className="mb-3 flex flex-wrap items-center gap-2">{children}</div>
);

const SectionTitle = ({ title, subtitle }) => (
  <div className="mb-3">
    <h2 className="text-base font-semibold text-gray-900">{title}</h2>
    {subtitle && <p className="text-xs text-gray-500">{subtitle}</p>}
  </div>
);

const GradientHero = ({ title, subtitle, children }) => (
  <div className="rounded-3xl bg-gradient-to-br from-red-700 via-red-600 to-gray-900 p-5 text-white">
    <div className="flex items-center justify-between gap-3">
      <div>
        <h1 className="text-xl font-bold leading-tight">{title}</h1>
        {subtitle && <p className="mt-1 text-[13px] text-white/80">{subtitle}</p>}
      </div>
      <div className="hidden items-center gap-2 sm:flex">
        <Pill>LatiNova</Pill>
        <Pill>CV Vivo</Pill>
      </div>
    </div>
    {children}
  </div>
);

// --- Datos Simulados ---
const seedCourses = [
  { id: 1, title: "Marketing para Emprendedores", mins: 30, level: "Básico", tag: "Ventas" },
  { id: 2, title: "Inglés Laboral — Entrevistas", mins: 20, level: "Intermedio", tag: "Idiomas" },
  { id: 3, title: "Lógica aplicada a Negocios", mins: 15, level: "Básico", tag: "Lógica" },
];

const seedJobs = [
  { id: 10, title: "Asistente de Ventas", company: "Mercabiz LLC", city: "Miami", salary: "$15–18/h", remote: false },
  { id: 11, title: "Community Manager Jr.", company: "Brilla Media", city: "Remoto", salary: "$700–900/mes", remote: true },
  { id: 12, title: "Vendedor Marketplace", company: "Tienda Viva", city: "Orlando", salary: "Comisión", remote: false },
];

const seedPosts = [
  { id: 101, author: "Diana C.", tag: "Emprendimiento", text: "¿Qué herramientas usan para CRM gratuito?" },
  { id: 102, author: "Luis A.", tag: "Idiomas", text: "Tips para practicar inglés 10 min diarios" },
  { id: 103, author: "María R.", tag: "Ventas", text: "Mi guion favorito para cerrar ventas por chat" },
];

// --- App principal ---
export default function LatinovaMVP() {
  const [screen, setScreen] = useState("welcome"); // welcome | app
  const [tab, setTab] = useState("home"); // home | courses | jobs | community | profile | gamify
  const [role, setRole] = useState("user"); // user | company
  const [plan, setPlan] = useState("free"); // free | premium | empresa
  const [cred, setCred] = useState(736);
  const [hist, setHist] = useState([
    { text: "Curso Marketing completado", delta: +5 },
    { text: "Respuesta a lead en 18 min", delta: +2 },
    { text: "Reporte por retraso", delta: -3 },
  ]);
  const [modal, setModal] = useState(null); // 'ethics' | 'how' | 'apply' | 'enroll' | 'appeal'
  const [detailCourse, setDetailCourse] = useState(null);
  const [detailJob, setDetailJob] = useState(null);

  const addDelta = (text, delta) => {
    setCred((c) => Math.max(0, Math.min(999, c + delta)));
    setHist((h) => [{ text, delta }, ...h].slice(0, 8));
  };

  const planLabel = useMemo(() =>
    plan === "empresa" ? "Empresa" : plan === "premium" ? "Premium" : "Free",
  [plan]);

  return (
    <div className="mx-auto max-w-md pb-24 text-gray-900">
      {/* Topbar */}
      <div className="sticky top-0 z-20 border-b bg-white/90 px-4 py-3 backdrop-blur">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded bg-gradient-to-br from-red-600 to-gray-900" />
            <span className="text-sm font-semibold">LatiNova</span>
          </div>
          {screen === "app" && (
            <div className="flex items-center gap-2">
              <select
                aria-label="Rol"
                className="rounded-xl border px-2 py-1 text-xs"
                value={role}
                onChange={(e) => setRole(e.target.value)}
              >
                <option value="user">Usuario</option>
                <option value="company">Empresa</option>
              </select>
              <select
                aria-label="Plan"
                className="rounded-xl border px-2 py-1 text-xs"
                value={plan}
                onChange={(e) => setPlan(e.target.value)}
              >
                <option value="free">Free</option>
                <option value="premium">Premium</option>
                <option value="empresa">Empresa</option>
              </select>
            </div>
          )}
        </div>
      </div>

      {/* Contenido */}
      {screen === "welcome" ? (
        <Welcome onStart={() => setScreen("app")} onHow={() => setModal("how")} />
      ) : (
        <>
          {tab === "home" && (
            <Home
              role={role}
              plan={plan}
              cred={cred}
              onOpenEthics={() => setModal("ethics")}
              onToGamify={() => setTab("gamify")}
              onPickCourse={(c) => {
                setDetailCourse(c);
                setTab("courses");
              }}
              onPickJob={(j) => {
                setDetailJob(j);
                setTab("jobs");
              }}
            />
          )}
          {tab === "courses" && (
            <Courses
              detail={detailCourse}
              onCloseDetail={() => setDetailCourse(null)}
              onEnroll={(c) => {
                addDelta(`Inscripción curso: ${c.title}`, +2);
                setModal("enroll");
              }}
              onComplete={(c) => addDelta(`Curso completado: ${c.title}`, +5)}
            />
          )}
          {tab === "jobs" && (
            <Jobs
              detail={detailJob}
              onCloseDetail={() => setDetailJob(null)}
              onApply={(j) => {
                addDelta(`Aplicación enviada: ${j.title}`, +2);
                setModal("apply");
              }}
            />
          )}
          {tab === "community" && (
            <Community
              role={role}
              plan={plan}
              onPost={(txt) => addDelta("Aporte en comunidad", +1)}
            />
          )}
          {tab === "profile" && (
            <Profile
              role={role}
              plan={plan}
              cred={cred}
              hist={hist}
              onAppeal={() => setModal("appeal")}
            />
          )}
          {tab === "gamify" && (
            <Gamify
              role={role}
              plan={plan}
              cred={cred}
              onQuiz={() => addDelta("Quiz sorpresa aprobado", +3)}
              onLate={() => addDelta("Entrega tardía", -2)}
              onEthics={() => setModal("ethics")}
            />
          )}
        </>
      )}

      {/* Tabbar */}
      {screen === "app" && (
        <nav className="fixed bottom-0 left-0 right-0 z-20 mx-auto max-w-md border-t bg-white/95 px-2 py-2">
          <div className="grid grid-cols-5 gap-1 text-xs">
            {[
              { k: "home", label: "Inicio" },
              { k: "courses", label: "Cursos" },
              { k: "jobs", label: "Empleos" },
              { k: "community", label: "Comunidad" },
              { k: "profile", label: "Perfil" },
            ].map((t) => (
              <button
                key={t.k}
                onClick={() => setTab(t.k)}
                className={`rounded-xl py-2 ${
                  tab === t.k ? "bg-black text-white" : "border hover:bg-gray-50"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
          <div className="mt-2 grid grid-cols-1">
            <button
              onClick={() => setTab("gamify")}
              className={`rounded-xl py-2 text-[11px] ${
                tab === "gamify"
                  ? "bg-gradient-to-r from-red-600 to-gray-900 text-white"
                  : "border text-gray-600 hover:bg-gray-50"
              }`}
            >
              Gamificación • Ranking • Ética
            </button>
          </div>
          <div className="mt-1 text-center text-[10px] text-gray-500">
            Rol: {role === "user" ? "Usuario" : "Empresa"} • Plan: {planLabel} • CredScore: {cred}
          </div>
        </nav>
      )}

      {/* Modales */}
      {modal && (
        <Modal onClose={() => setModal(null)}>
          {modal === "ethics" && <EthicsModal />}
          {modal === "how" && <HowItWorksModal />}
          {modal === "apply" && (
            <GenericModal
              title="Aplicación enviada"
              body="Tu credibilidad subió por tomar acción. Las empresas ven compromiso."
            />
          )}
          {modal === "enroll" && (
            <GenericModal
              title="Inscripción exitosa"
              body="Sumaste reputación por invertir en aprendizaje. ¡A por ese curso!"
            />
          )}
          {modal === "appeal" && (
            <GenericModal
              title="Apelación iniciada"
              body="Nuestro equipo mediará la disputa. Si se resuelve a tu favor, recuperas puntos."
            />
          )}
        </Modal>
      )}

      {/* Footer lema */}
      <footer className="mx-auto mt-6 max-w-md px-4 pb-28 text-center text-[11px] text-gray-500">
        “El amanecer de nuevas conexiones latinas rumbo hacia la grandeza.” — Sept 2025
      </footer>
    </div>
  );
}

// --- Pantallas ---
function Welcome({ onStart, onHow }) {
  return (
    <div className="mx-auto max-w-md p-4">
      <GradientHero
        title="Bienvenido a LatiNova"
        subtitle="Tu CV vivo y sistema de credibilidad. Lo que haces aquí te abre oportunidades reales."
      >
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <Pill>Oportunidades</Pill>
          <Pill>Confianza</Pill>
          <Pill>Comunidad</Pill>
        </div>
      </GradientHero>

      <Card className="mt-4">
        <p className="text-sm font-semibold">Elige tus intereses</p>
        <div className="mt-2 grid grid-cols-2 gap-2 text-sm">
          {["Empleo", "Cursos", "Marketplace", "Comunidad", "Idiomas", "Emprendimiento"].map(
            (x) => (
              <button key={x} className="rounded-xl border px-3 py-2 hover:bg-gray-50">
                {x}
              </button>
            )
          )}
        </div>
      </Card>

      <Card className="mt-3">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium">Micro‑reto inicial</p>
            <p className="text-[12px] text-gray-500">3 preguntas rápidas para calibrar tu perfil</p>
          </div>
          <button className="rounded-xl bg-black px-4 py-2 text-sm text-white">Empezar</button>
        </div>
        <p className="mt-2 text-[12px] text-gray-500">Completarlo te da <span className="font-semibold">+2 Credibilidad</span>.</p>
      </Card>

      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        <button onClick={onStart} className="rounded-2xl bg-black px-4 py-3 text-sm text-white">
          Entrar a la app
        </button>
        <button onClick={onHow} className="rounded-2xl border px-4 py-3 text-sm">
          ¿Cómo funciona?
        </button>
      </div>
    </div>
  );
}

function Home({ role, plan, cred, onOpenEthics, onToGamify, onPickCourse, onPickJob }) {
  return (
    <div className="mx-auto max-w-md p-4">
      <GradientHero title="Inicio" subtitle="Tu reputación abre puertas en toda la app.">
        <div className="mt-3 flex items-center justify-between">
          <div className="text-sm">
            <p className="text-white/80">CredScore actual</p>
            <p className="text-2xl font-bold">{cred}</p>
          </div>
          <div className="flex gap-2">
            <button onClick={onToGamify} className="rounded-xl bg-white/15 px-3 py-1.5 text-sm">
              Ver ranking
            </button>
            <button onClick={onOpenEthics} className="rounded-xl bg-white/15 px-3 py-1.5 text-sm">
              Código Ético
            </button>
          </div>
        </div>
      </GradientHero>

      <Toolbar>
        <Badge tone="amber">Rol: {role === "user" ? "Usuario" : "Empresa"}</Badge>
        <Badge>Plan: {plan === "empresa" ? "Empresa" : plan === "premium" ? "Premium" : "Free"}</Badge>
      </Toolbar>

      <SectionTitle title="Sugerencias para ti" subtitle="Cursos y empleos relevantes a tu perfil" />
      <div className="grid gap-3">
        {/* Curso */}
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold">Marketing para Emprendedores</p>
              <p className="text-[12px] text-gray-500">30 min • Básico</p>
            </div>
            <button onClick={() => onPickCourse(seedCourses[0])} className="rounded-xl bg-black px-3 py-1.5 text-xs text-white">
              Ver curso
            </button>
          </div>
        </Card>
        {/* Empleo */}
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold">Community Manager Jr. — Brilla Media</p>
              <p className="text-[12px] text-gray-500">Remoto • $700–900/mes</p>
            </div>
            <button onClick={() => onPickJob(seedJobs[1])} className="rounded-xl bg-black px-3 py-1.5 text-xs text-white">
              Ver empleo
            </button>
          </div>
        </Card>
      </div>

      <SectionTitle title="Comunidad" subtitle="Aprende y aporta valor" />
      <Card>
        <p className="text-sm font-medium">Post destacado</p>
        <p className="mt-1 text-sm text-gray-700">“Mi guion favorito para cerrar ventas por chat” — María R.</p>
        <div className="mt-2 flex gap-2 text-xs">
          <button className="rounded-xl border px-3 py-1 hover:bg-gray-50">Guardar</button>
          <button className="rounded-xl border px-3 py-1 hover:bg-gray-50">Comentar</button>
        </div>
      </Card>
    </div>
  );
}

function Courses({ detail, onCloseDetail, onEnroll, onComplete }) {
  return (
    <div className="mx-auto max-w-md p-4">
      <SectionTitle title="Cursos" subtitle="Mejora tu perfil con rutas cortas y prácticas" />
      <div className="grid gap-3">
        {seedCourses.map((c) => (
          <Card key={c.id}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold">{c.title}</p>
                <p className="text-[12px] text-gray-500">{c.mins} min • {c.level} • {c.tag}</p>
              </div>
              <button onClick={() => onEnroll(c)} className="rounded-xl bg-black px-3 py-1.5 text-xs text-white">
                Inscribirme
              </button>
            </div>
          </Card>
        ))}
      </div>

      {detail && (
        <Card className="mt-4">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold">{detail.title}</p>
            <button onClick={onCloseDetail} className="text-xs text-gray-500">Cerrar</button>
          </div>
          <p className="mt-1 text-[12px] text-gray-600">Lecciones cortas, práctica inmediata y quiz final.</p>
          <div className="mt-3 flex gap-2">
            <button onClick={() => onEnroll(detail)} className="rounded-xl bg-black px-3 py-2 text-xs text-white">Inscribirme</button>
            <button onClick={() => onComplete(detail)} className="rounded-xl border px-3 py-2 text-xs">Marcar como completado</button>
          </div>
        </Card>
      )}
    </div>
  );
}

function Jobs({ detail, onCloseDetail, onApply }) {
  return (
    <div className="mx-auto max-w-md p-4">
      <SectionTitle title="Empleos" subtitle="Aplica con tu CV vivo y gana visibilidad por reputación" />
      <div className="grid gap-3">
        {seedJobs.map((j) => (
          <Card key={j.id}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold">{j.title}</p>
                <p className="text-[12px] text-gray-500">{j.company} • {j.city} • {j.salary}</p>
              </div>
              <button onClick={() => onApply(j)} className="rounded-xl bg-black px-3 py-1.5 text-xs text-white">
                Aplicar
              </button>
            </div>
          </Card>
        ))}
      </div>

      {detail && (
        <Card className="mt-4">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold">{detail.title} — {detail.company}</p>
            <button onClick={onCloseDetail} className="text-xs text-gray-500">Cerrar</button>
          </div>
          <p className="mt-1 text-[12px] text-gray-600">Descripción breve del rol, requisitos clave y beneficios.</p>
          <div className="mt-3 flex gap-2">
            <button onClick={() => onApply(detail)} className="rounded-xl bg-black px-3 py-2 text-xs text-white">Aplicar</button>
            <button className="rounded-xl border px-3 py-2 text-xs">Guardar</button>
          </div>
        </Card>
      )}
    </div>
  );
}

function Community({ role, plan, onPost }) {
  const [txt, setTxt] = useState("");
  return (
    <div className="mx-auto max-w-md p-4">
      <SectionTitle title="Comunidad" subtitle="Publica, aprende y gana reputación por aportar valor" />
      <Card>
        <textarea
          value={txt}
          onChange={(e) => setTxt(e.target.value)}
          placeholder="Comparte un consejo, pregunta o recurso…"
          className="w-full resize-none rounded-xl border p-3 text-sm outline-none focus:ring-1"
          rows={3}
        />
        <div className="mt-2 flex items-center justify-between text-xs">
          <p className="text-gray-500">Los aportes valiosos suman credibilidad</p>
          <button
            onClick={() => {
              if (!txt.trim()) return;
              onPost(txt);
              setTxt("");
            }}
            className="rounded-xl bg-black px-3 py-1.5 text-white"
          >
            Publicar
          </button>
        </div>
      </Card>

      <div className="mt-3 grid gap-3">
        {seedPosts.map((p) => (
          <Card key={p.id}>
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-red-600 to-gray-900" />
              <div>
                <p className="text-sm font-semibold">{p.author}</p>
                <p className="text-[12px] text-gray-500">{p.tag}</p>
              </div>
            </div>
            <p className="mt-2 text-sm text-gray-800">{p.text}</p>
            <div className="mt-2 flex gap-2 text-xs">
              <button className="rounded-xl border px-3 py-1 hover:bg-gray-50">Me gusta</button>
              <button className="rounded-xl border px-3 py-1 hover:bg-gray-50">Comentar</button>
              {(role === "company" || plan !== "free") && (
                <button className="rounded-xl border px-3 py-1 hover:bg-gray-50">Invitar a aplicar</button>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function Profile({ role, plan, cred, hist, onAppeal }) {
  return (
    <div className="mx-auto max-w-md p-4">
      <SectionTitle title="Perfil Vivo" subtitle="Tu reputación y progreso dentro de LatiNova" />
      <Card>
        <div className="flex items-center gap-3">
          <div className="h-14 w-14 rounded-full bg-gradient-to-br from-red-600 to-gray-900" />
          <div className="grow">
            <p className="text-sm font-semibold">Aldair Edies</p>
            <p className="text-[12px] text-gray-500">{role === "user" ? "Usuario" : "Empresa"} • Plan {plan === "empresa" ? "Empresa" : plan === "premium" ? "Premium" : "Free"}</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] uppercase text-gray-500">CredScore</p>
            <p className="text-xl font-bold text-red-600">{cred}</p>
          </div>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs">
          <div className="rounded-xl bg-gray-50 p-3">
            <p className="text-[10px] uppercase text-gray-500">Constancia</p>
            <p className="text-sm font-semibold">90%</p>
          </div>
          <div className="rounded-xl bg-gray-50 p-3">
            <p className="text-[10px] uppercase text-gray-500">Ventas</p>
            <p className="text-sm font-semibold">Intermedio+</p>
          </div>
          <div className="rounded-xl bg-gray-50 p-3">
            <p className="text-[10px] uppercase text-gray-500">Idiomas</p>
            <p className="text-sm font-semibold">EN B1</p>
          </div>
        </div>
      </Card>

      <Card className="mt-3">
        <p className="text-xs font-medium text-gray-900">Historial reciente</p>
        <ul className="mt-2 space-y-2 text-sm">
          {hist.map((h, i) => (
            <li key={i} className="flex items-center justify-between">
              <span>{h.text}</span>
              <span className={`font-semibold ${h.delta >= 0 ? "text-green-600" : "text-red-600"}`}>{h.delta >= 0 ? "+" : ""}{h.delta}</span>
            </li>
          ))}
        </ul>
        <div className="mt-3 text-right">
          <button onClick={onAppeal} className="rounded-xl border px-3 py-1.5 text-xs hover:bg-gray-50">Apelar decisión</button>
        </div>
      </Card>

      <Card className="mt-3">
        <p className="text-xs font-medium text-gray-900">Badges</p>
        <div className="mt-2 flex flex-wrap gap-2">
          <Badge>Constante</Badge>
          <Badge>Vendedor Responsable</Badge>
          <Badge>Aporte Valioso</Badge>
          {plan !== "free" ? <Badge tone="green">Verificado</Badge> : <Badge tone="amber">Recomienda Premium</Badge>}
        </div>
      </Card>
    </div>
  );
}

function Gamify({ role, plan, cred, onQuiz, onLate, onEthics }) {
  const rows = [
    { n: 1, name: "María R.", score: 812, tag: "Ventas" },
    { n: 2, name: "Luis A.", score: 799, tag: "Idiomas" },
    { n: 3, name: "Diana C.", score: 791, tag: "Marketing" },
    { n: 56, name: "Tú", score: cred, tag: role === "company" ? "Empresa" : "Emprend." },
  ];
  return (
    <div className="mx-auto max-w-md p-4">
      <SectionTitle title="Gamificación & Ranking" subtitle="Convierte acciones en credibilidad y oportunidades" />
      <Card>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold">Ranking Global</p>
            <p className="text-[12px] text-gray-500">Tu posición mejora con constancia, aprendizaje y buen trato</p>
          </div>
          <button onClick={onEthics} className="rounded-xl border px-3 py-1.5 text-xs hover:bg-gray-50">Código Ético</button>
        </div>
        <div className="mt-2 divide-y">
          {rows.map((r) => (
            <div key={r.n} className="flex items-center justify-between py-2 text-sm">
              <div className="flex items-center gap-3">
                <span className="w-6 text-gray-500">#{r.n}</span>
                <div className="h-8 w-8 rounded-full bg-gradient-to-br from-red-600 to-gray-900" />
                <div>
                  <p className="font-medium">{r.name}</p>
                  <p className="text-[12px] text-gray-500">{r.tag}</p>
                </div>
              </div>
              <span className="font-semibold text-red-600">{r.score}</span>
            </div>
          ))}
        </div>
      </Card>

      <SectionTitle title="Acciones rápidas" />
      <div className="grid grid-cols-2 gap-2">
        <button onClick={onQuiz} className="rounded-2xl bg-black px-3 py-3 text-sm text-white">Quiz sorpresa (+3)</button>
        <button onClick={onLate} className="rounded-2xl border px-3 py-3 text-sm">Entrega tardía (−2)</button>
      </div>

      <Card className="mt-3">
        <p className="text-[12px] text-gray-600">
          El ranking no es un examen ni un castigo. Es una herramienta para mostrar tu progreso real dentro del ecosistema.
        </p>
      </Card>
    </div>
  );
}

// --- Modales ---
function Modal({ children, onClose }) {
  return (
    <div className="fixed inset-0 z-30 flex items-end justify-center bg-black/40 p-3 sm:items-center">
      <div className="w-full max-w-sm rounded-2xl bg-white p-4 shadow-xl">
        <div className="flex items-center justify-end">
          <button onClick={onClose} className="rounded-lg px-2 py-1 text-xs text-gray-500 hover:bg-gray-100">Cerrar</button>
        </div>
        {children}
      </div>
    </div>
  );
}

function EthicsModal() {
  return (
    <div>
      <h3 className="text-sm font-semibold">Código Ético de Reputación</h3>
      <div className="mt-2 grid grid-cols-3 gap-2 text-[12px]">
        <Card>
          <p className="font-medium">Suma puntos</p>
          <ul className="mt-1 list-disc pl-4">
            <li>Completar cursos</li>
            <li>Responder rápido</li>
            <li>Buenas reseñas</li>
          </ul>
        </Card>
        <Card>
          <p className="font-medium">Resta puntos</p>
          <ul className="mt-1 list-disc pl-4">
            <li>Incumplimientos</li>
            <li>Lenguaje ofensivo</li>
            <li>Disputas no resueltas</li>
          </ul>
        </Card>
        <Card>
          <p className="font-medium">Recuperación</p>
          <ul className="mt-1 list-disc pl-4">
            <li>Apelación y mediación</li>
            <li>Rachas de constancia</li>
            <li>Resolver casos</li>
          </ul>
        </Card>
      </div>
      <p className="mt-2 text-[12px] text-gray-600">Medimos solo acciones dentro de LatiNova. Transparencia y control para el usuario.</p>
    </div>
  );
}

function HowItWorksModal() {
  return (
    <div>
      <h3 className="text-sm font-semibold">¿Cómo funciona LatiNova?</h3>
      <p className="mt-1 text-[12px] text-gray-700">
        Cada acción que haces aquí (estudiar, aplicar, vender, ayudar en comunidad) suma señales a tu CV vivo. Esas señales alimentan un
        CredScore que mejora tu visibilidad frente a empresas y clientes. Siempre sabrás por qué sube o baja y puedes recuperar tu reputación.
      </p>
    </div>
  );
}

function GenericModal({ title, body }) {
  return (
    <div>
      <h3 className="text-sm font-semibold">{title}</h3>
      <p className="mt-1 text-[12px] text-gray-700">{body}</p>
    </div>
  );
}
