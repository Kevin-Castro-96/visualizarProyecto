'use client'
import React, { useState } from "react";

// LATINOVA — 6 Pantallas Clave (Mockups listos para copiar)
// Basado en las capturas compartidas: paleta rojo/negro/blanco, bordes suaves, minimalismo funcional.
// Cada pantalla está pensada para "copiar y pegar" y adaptar en Figma o en código.

const Pill = ({ children }) => (
  <span className="inline-flex items-center rounded-full bg-white/20 px-3 py-1 text-xs text-white">
    {children}
  </span>
);

const Card = ({ children, className = "" }) => (
  <div className={`rounded-2xl border bg-white p-4 shadow-sm ${className}`}>{children}</div>
);

const Section = ({ title, children, toolbar }) => (
  <div className="mx-auto max-w-md p-4">
    <header className="mb-4">
      <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
      {toolbar}
    </header>
    {children}
  </div>
);

const GradientHeader = ({ title, subtitle }) => (
  <div className="rounded-3xl bg-gradient-to-br from-red-700 via-red-600 to-gray-900 p-6 text-white">
    <div className="flex items-center justify-between">
      <div>
        <h1 className="text-2xl font-bold">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-white/80">{subtitle}</p>}
      </div>
      <div className="flex gap-2">
        <Pill>LatiNova</Pill>
        <Pill>CV Vivo</Pill>
      </div>
    </div>
  </div>
);

function OnboardingPantalla() {
  return (
    <div className="mx-auto max-w-md p-4">
      <GradientHeader
        title="Bienvenido a LatiNova"
        subtitle="Cada acción aquí suma a tu reputación. Tu perfil es tu nuevo CV vivo."
      />
      <Card className="mt-4">
        <label className="text-sm font-medium text-gray-900">¿Qué te interesa?</label>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {[
            "Empleo",
            "Cursos",
            "Marketplace",
            "Comunidad",
            "Idiomas",
            "Emprendimiento",
          ].map((t) => (
            <button
              key={t}
              className="rounded-xl border px-3 py-2 text-sm hover:bg-gray-50"
            >
              {t}
            </button>
          ))}
        </div>
      </Card>
      <Card className="mt-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-900">Micro‑reto inicial</p>
            <p className="text-xs text-gray-500">3 preguntas rápidas para calibrar tu perfil</p>
          </div>
          <button className="rounded-xl bg-black px-4 py-2 text-sm text-white">Empezar</button>
        </div>
      </Card>
      <div className="mt-4 text-center text-xs text-gray-500">
        Al completar el reto ganarás <span className="font-semibold">+2 Credibilidad</span>.
      </div>
      <nav className="mt-6 grid grid-cols-4 gap-2 text-xs">
        {["Inicio", "Cursos", "Vacantes", "Perfil"].map((t, i) => (
          <button key={i} className="rounded-xl border py-2 hover:bg-gray-50">
            {t}
          </button>
        ))}
      </nav>
    </div>
  );
}

function PerfilVivoPantalla() {
  return (
    <Section title="Perfil Vivo">
      <Card>
        <div className="flex items-center gap-3">
          <div className="h-14 w-14 rounded-full bg-gradient-to-br from-red-600 to-gray-900" />
          <div className="grow">
            <p className="text-sm font-semibold">Aldair Edies</p>
            <p className="text-xs text-gray-500">Emprendedor • Miami, US</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] uppercase text-gray-500">CredScore</p>
            <p className="text-xl font-bold text-red-600">742</p>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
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
        <div className="mt-4">
          <p className="text-xs font-medium text-gray-900">Badges</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {[
              "Constante",
              "Vendedor Responsable",
              "Aporte Valioso",
            ].map((b) => (
              <span
                key={b}
                className="rounded-full border px-3 py-1 text-xs"
              >
                {b}
              </span>
            ))}
          </div>
        </div>
      </Card>
      <Card className="mt-4">
        <p className="text-xs font-medium text-gray-900">Últimos movimientos de reputación</p>
        <ul className="mt-2 space-y-2 text-sm">
          <li className="flex items-center justify-between">
            <span>Curso Marketing completado</span>
            <span className="font-semibold text-green-600">+5</span>
          </li>
          <li className="flex items-center justify-between">
            <span>Respuesta a lead en 18 min</span>
            <span className="font-semibold text-green-600">+2</span>
          </li>
          <li className="flex items-center justify-between">
            <span>Reporte por retraso</span>
            <span className="font-semibold text-red-600">-3</span>
          </li>
        </ul>
      </Card>
      <div className="mt-3 text-center text-xs text-gray-500">
        Free: estadísticas básicas. <span className="font-semibold">Premium</span> desbloquea métricas profundas.
      </div>
    </Section>
  );
}

function RankingPantalla() {
  const rows = [
    { n: 1, name: "María R.", score: 812, tag: "Ventas" },
    { n: 2, name: "Luis A.", score: 799, tag: "Idiomas" },
    { n: 3, name: "Diana C.", score: 791, tag: "Marketing" },
    { n: 56, name: "Tú", score: 742, tag: "Emprend." },
  ];
  return (
    <Section
      title="Ranking Global"
      toolbar={
        <div className="mt-2 flex gap-2">
          <select className="rounded-xl border px-3 py-2 text-xs">
            <option>Ciudad</option>
            <option>País</option>
            <option>Global</option>
          </select>
          <select className="rounded-xl border px-3 py-2 text-xs">
            <option>Todos</option>
            <option>Usuarios</option>
            <option>Emprendedores</option>
            <option>Empresas</option>
          </select>
        </div>
      }
    >
      <Card>
        <p className="text-xs text-gray-500">
          Este ranking refleja constancia y credibilidad dentro de LatiNova.
        </p>
        <div className="mt-3 divide-y">
          {rows.map((r) => (
            <div key={r.n} className="flex items-center justify-between py-2 text-sm">
              <div className="flex items-center gap-3">
                <span className="w-6 text-gray-500">#{r.n}</span>
                <div className="h-8 w-8 rounded-full bg-gradient-to-br from-red-600 to-gray-900" />
                <div>
                  <p className="font-medium">{r.name}</p>
                  <p className="text-xs text-gray-500">{r.tag}</p>
                </div>
              </div>
              <span className="font-semibold text-red-600">{r.score}</span>
            </div>
          ))}
        </div>
      </Card>
      <div className="mt-3 text-center text-xs text-gray-500">
        Empresas pueden filtrar por sector, habilidades e idiomas (plan Empresa).
      </div>
    </Section>
  );
}

function FeedbackPantalla() {
  return (
    <Section title="Feedback en tiempo real">
      <Card>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium">Curso: Fundamentos de Ventas</p>
            <p className="text-xs text-gray-500">¡Completado! Buen tiempo y 92% de aciertos.</p>
          </div>
          <span className="rounded-full bg-green-50 px-3 py-1 text-sm font-semibold text-green-700">
            +5
          </span>
        </div>
      </Card>
      <Card className="mt-3">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium">Reporte por entrega tardía</p>
            <p className="text-xs text-gray-500">Se redujo tu score. Resuelve la disputa para recuperar puntos.</p>
          </div>
          <span className="rounded-full bg-red-50 px-3 py-1 text-sm font-semibold text-red-700">
            -3
          </span>
        </div>
        <button className="mt-3 w-full rounded-xl bg-black py-2 text-sm text-white">Iniciar apelación</button>
      </Card>
      <div className="mt-3 rounded-2xl bg-gradient-to-br from-red-700 via-red-600 to-gray-900 p-4 text-white">
        <p className="text-sm font-semibold">Acompañamiento IA</p>
        <p className="text-xs text-white/80">Llevas 5 días seguidos: tu constancia te está abriendo oportunidades 🔥</p>
      </div>
    </Section>
  );
}

function EticaPantalla() {
  return (
    <Section title="Código Ético de Reputación">
      <Card>
        <p className="text-sm font-semibold">Principios</p>
        <ul className="mt-2 list-disc pl-5 text-sm">
          <li>Medimos solo acciones dentro de LatiNova. Sin sensores externos.</li>
          <li>Transparencia: siempre sabrás por qué sube o baja tu score.</li>
          <li>Recuperación: tu credibilidad siempre puede mejorar.</li>
        </ul>
      </Card>
      <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
        <Card>
          <p className="font-medium">Suma puntos</p>
          <ul className="mt-2 list-disc pl-4">
            <li>Completar cursos</li>
            <li>Responder rápido</li>
            <li>Buenas reseñas</li>
          </ul>
        </Card>
        <Card>
          <p className="font-medium">Resta puntos</p>
          <ul className="mt-2 list-disc pl-4">
            <li>Incumplimientos</li>
            <li>Lenguaje ofensivo</li>
            <li>Disputas no resueltas</li>
          </ul>
        </Card>
        <Card>
          <p className="font-medium">Cómo recuperar</p>
          <ul className="mt-2 list-disc pl-4">
            <li>Apelación y mediación</li>
            <li>Rachas de constancia</li>
            <li>Resolver casos pendientes</li>
          </ul>
        </Card>
      </div>
      <div className="mt-3 text-center text-xs text-gray-500">
        El ranking es una herramienta de oportunidades, no de exclusión.
      </div>
    </Section>
  );
}

function OportunidadesPantalla() {
  return (
    <Section title="Oportunidades ligadas a tu credibilidad">
      <GradientHeader
        title="Tu reputación abre puertas"
        subtitle="Más visibilidad en empleos, ventas y cursos recomendados"
      />
      <div className="mt-4 grid gap-3">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold">Empleos destacados</p>
              <p className="text-xs text-gray-500">Tu CredScore mejora tu posición en listados</p>
            </div>
            <button className="rounded-xl bg-black px-3 py-2 text-xs text-white">Ver</button>
          </div>
        </Card>
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold">Boost de ventas</p>
              <p className="text-xs text-gray-500">Mayor alcance en marketplace si mantienes buen trato</p>
            </div>
            <button className="rounded-xl bg-black px-3 py-2 text-xs text-white">Activar</button>
          </div>
        </Card>
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold">Cursos recomendados</p>
              <p className="text-xs text-gray-500">Sube de nivel con rutas personalizadas</p>
            </div>
            <button className="rounded-xl bg-black px-3 py-2 text-xs text-white">Aprender</button>
          </div>
        </Card>
      </div>
      <div className="mt-3 text-center text-xs text-gray-500">
        Algunas funciones requieren plan Premium o Empresa.
      </div>
    </Section>
  );
}

export default function LatinovaMockups() {
  const [tab, setTab] = useState(0);
  const tabs = [
    "Onboarding",
    "Perfil Vivo",
    "Ranking",
    "Feedback",
    "Código Ético",
    "Oportunidades",
  ];
  return (
    <div className="mx-auto max-w-md pb-10">
      {/* Barra superior estilo app */}
      <div className="sticky top-0 z-10 flex items-center justify-between border-b bg-white/90 px-4 py-3 backdrop-blur">
        <div className="flex items-center gap-2">
          <div className="h-6 w-6 rounded bg-gradient-to-br from-red-600 to-gray-900" />
          <span className="text-sm font-semibold">LatiNova</span>
        </div>
        <div className="text-xs text-gray-500">Mockups UI</div>
      </div>

      {/* Tabs */}
      <div className="mx-auto max-w-md px-4 pt-4">
        <div className="flex gap-2 overflow-x-auto pb-2">
          {tabs.map((t, i) => (
            <button
              key={t}
              onClick={() => setTab(i)}
              className={`whitespace-nowrap rounded-2xl px-3 py-2 text-xs ${
                tab === i ? "bg-black text-white" : "border hover:bg-gray-50"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Contenido */}
      <div className="mt-2">
        {tab === 0 && <OnboardingPantalla />}
        {tab === 1 && <PerfilVivoPantalla />}
        {tab === 2 && <RankingPantalla />}
        {tab === 3 && <FeedbackPantalla />}
        {tab === 4 && <EticaPantalla />}
        {tab === 5 && <OportunidadesPantalla />}
      </div>

      {/* Footer con slogan */}
      <footer className="mx-auto mt-6 max-w-md px-4 text-center text-[11px] text-gray-500">
        “El amanecer de nuevas conexiones latinas rumbo hacia la grandeza.” — Sept 2025
      </footer>
    </div>
  );
}
