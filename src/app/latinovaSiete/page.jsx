'use client'
import React, { useState } from "react";

/**
 * LATINOVA — Centro Transaccional
 * Mensajería (con IA), Contratos, Pagos (escrow simulado) y Disputas/Apelaciones.
 * Objetivo: mostrar el corazón de confianza transaccional que alimenta la reputación.
 * Stack: React + Tailwind (mock navegable sin dependencias externas).
 */

const Card = ({ children, className = "" }) => (
  <div className={`rounded-2xl border bg-white p-4 shadow-sm ${className}`}>{children}</div>
);
const Pill = ({ children }) => (
  <span className="inline-flex items-center rounded-full bg-white/20 px-3 py-1 text-xs text-white">{children}</span>
);

export default function LatinovaTransaccional() {
  const [tab, setTab] = useState("inbox"); // inbox | thread | contract | payments | disputes
  const [escrow, setEscrow] = useState(0);
  const [status, setStatus] = useState("Borrador"); // Borrador | Enviado | Aceptado | En progreso | Entregado | Cerrado
  const [dispute, setDispute] = useState(null); // null | abierta | mediacion | resuelta

  return (
    <div className="mx-auto max-w-md pb-16 text-gray-900">
      <div className="sticky top-0 z-10 border-b bg-white/90 px-4 py-3 backdrop-blur">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded bg-gradient-to-br from-red-600 to-gray-900" />
            <span className="text-sm font-semibold">LatiNova</span>
          </div>
          <div className="hidden items-center gap-2 sm:flex">
            <Pill>Confianza</Pill>
            <Pill>Contratos</Pill>
            <Pill>Pagos</Pill>
          </div>
        </div>
        <div className="mt-2 grid grid-cols-5 gap-1 text-xs">
          {[
            { k: "inbox", t: "Mensajes" },
            { k: "thread", t: "Chat" },
            { k: "contract", t: "Contrato" },
            { k: "payments", t: "Pagos" },
            { k: "disputes", t: "Disputas" },
          ].map((x) => (
            <button
              key={x.k}
              onClick={() => setTab(x.k)}
              className={`rounded-xl py-2 ${tab === x.k ? "bg-black text-white" : "border hover:bg-gray-50"}`}
            >
              {x.t}
            </button>
          ))}
        </div>
      </div>

      <div className="p-4">
        {tab === "inbox" && <Inbox />}
        {tab === "thread" && <Thread />}
        {tab === "contract" && (
          <Contract status={status} setStatus={setStatus} />
        )}
        {tab === "payments" && (
          <Payments escrow={escrow} setEscrow={setEscrow} status={status} />
        )}
        {tab === "disputes" && (
          <Disputes dispute={dispute} setDispute={setDispute} setStatus={setStatus} />
        )}
      </div>

      <footer className="mx-auto mt-4 max-w-md px-4 pb-8 text-center text-[11px] text-gray-500">
        “El amanecer de nuevas conexiones latinas rumbo hacia la grandeza.” — Centro Transaccional
      </footer>
    </div>
  );
}

function Inbox() {
  const threads = [
    { id: 1, name: "Brilla Media (Empresa)", last: "¿Podemos agendar entrevista?", time: "hoy" },
    { id: 2, name: "Tienda Viva (Cliente)", last: "Recibí el pedido, gracias!", time: "ayer" },
    { id: 3, name: "Mercabiz LLC (Empresa)", last: "Oferta enviada.", time: "ayer" },
  ];
  return (
    <div>
      <h2 className="text-base font-semibold">Mensajes</h2>
      <div className="mt-3 space-y-2">
        {threads.map((t) => (
          <Card key={t.id}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">{t.name}</p>
                <p className="text-xs text-gray-500">{t.last}</p>
              </div>
              <span className="text-[11px] text-gray-500">{t.time}</span>
            </div>
          </Card>
        ))}
      </div>
      <Card className="mt-3">
        <p className="text-sm font-semibold">Asistente IA</p>
        <p className="mt-1 text-[12px] text-gray-600">Sugerencias de respuesta rápida y tono cordial. Mejora tu SLA y reputación.</p>
        <div className="mt-2 grid grid-cols-3 gap-2 text-xs">
          <button className="rounded-xl border px-2 py-1 hover:bg-gray-50">Proponer horario</button>
          <button className="rounded-xl border px-2 py-1 hover:bg-gray-50">Enviar resumen</button>
          <button className="rounded-xl border px-2 py-1 hover:bg-gray-50">Solicitar reseña</button>
        </div>
      </Card>
    </div>
  );
}

function Thread() {
  const [input, setInput] = useState("");
  const msgs = [
    { me: false, text: "Hola, vimos tu perfil. ¿Puedes mañana 10am?" },
    { me: true, text: "Sí, perfecto. ¿Zoom o presencial?" },
  ];
  return (
    <div>
      <h2 className="text-base font-semibold">Chat con Brilla Media</h2>
      <div className="mt-2 space-y-2">
        {msgs.map((m, i) => (
          <div key={i} className={`max-w-[80%] rounded-2xl p-3 text-sm ${m.me ? "ml-auto bg-gray-900 text-white" : "bg-gray-100"}`}>
            {m.text}
          </div>
        ))}
      </div>
      <div className="mt-3 rounded-2xl bg-amber-50 p-3 text-[12px] text-amber-900">
        <p className="font-medium">Sugerencia IA</p>
        <p>“Confirmo entrevista para mañana 10am por Zoom. Adjunto portafolio y disponibilidad.”</p>
      </div>
      <div className="mt-2 flex gap-2">
        <input value={input} onChange={(e)=>setInput(e.target.value)} className="grow rounded-xl border px-3 py-2 text-sm outline-none" placeholder="Escribe un mensaje…" />
        <button className="rounded-xl bg-black px-3 py-2 text-sm text-white">Enviar</button>
      </div>
    </div>
  );
}

function Contract({ status, setStatus }) {
  return (
    <div>
      <h2 className="text-base font-semibold">Contrato</h2>
      <Card className="mt-2">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold">Servicio: Community Management (1 mes)</p>
          <span className="rounded-full border px-2 py-0.5 text-[11px]">{status}</span>
        </div>
        <p className="mt-1 text-[12px] text-gray-600">Entregables: 12 posts/mes, 4 reportes, atención a mensajes. Pago semanal.</p>
        <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
          <button onClick={()=>setStatus("Enviado")} className="rounded-xl border px-3 py-2 hover:bg-gray-50">Enviar</button>
          <button onClick={()=>setStatus("Aceptado")} className="rounded-xl border px-3 py-2 hover:bg-gray-50">Aceptar</button>
          <button onClick={()=>setStatus("En progreso")} className="rounded-xl border px-3 py-2 hover:bg-gray-50">Iniciar</button>
        </div>
      </Card>

      <Card className="mt-3">
        <p className="text-sm font-semibold">Cláusulas clave</p>
        <ul className="mt-2 list-disc pl-5 text-sm">
          <li>Pago en escrow liberado al confirmar entrega semanal.</li>
          <li>Tiempo de respuesta &lt; 60 min en horario laboral.</li>
          <li>Canal oficial de comunicación: mensajería LatiNova.</li>
        </ul>
      </Card>
    </div>
  );
}

function Payments({ escrow, setEscrow, status }) {
  const canDeposit = status === "Aceptado" || status === "En progreso";
  return (
    <div>
      <h2 className="text-base font-semibold">Pagos</h2>
      <Card className="mt-2">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold">Fondo en escrow</p>
          <p className="text-sm font-bold text-red-600">${escrow}</p>
        </div>
        <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
          <button
            disabled={!canDeposit}
            onClick={()=>setEscrow((v)=>v+100)}
            className={`rounded-xl px-3 py-2 ${canDeposit?"border hover:bg-gray-50":"border opacity-50"}`}
          >
            Depositar +$100
          </button>
          <button
            onClick={()=>setEscrow((v)=>Math.max(0,v-100))}
            className="rounded-xl border px-3 py-2 hover:bg-gray-50"
          >
            Liberar $100
          </button>
        </div>
        <p className="mt-2 text-[12px] text-gray-600">El escrow protege a ambas partes. Mejora tu reputación al cumplir pagos/entregas a tiempo.</p>
      </Card>
    </div>
  );
}

function Disputes({ dispute, setDispute, setStatus }) {
  return (
    <div>
      <h2 className="text-base font-semibold">Disputas y Apelaciones</h2>
      <Card className="mt-2">
        {!dispute ? (
          <>
            <p className="text-sm">No tienes disputas activas.</p>
            <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
              <button onClick={()=>setDispute("abierta")} className="rounded-xl border px-3 py-2 hover:bg-gray-50">Abrir disputa</button>
              <button onClick={()=>setStatus("Entregado")} className="rounded-xl border px-3 py-2 hover:bg-gray-50">Marcar entregado</button>
            </div>
          </>
        ) : dispute === "abierta" ? (
          <>
            <p className="text-sm">Disputa abierta: retraso en entregables.</p>
            <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
              <button onClick={()=>setDispute("mediacion")} className="rounded-xl border px-3 py-2 hover:bg-gray-50">Solicitar mediación</button>
              <button className="rounded-xl border px-3 py-2 hover:bg-gray-50">Adjuntar evidencia</button>
            </div>
          </>
        ) : dispute === "mediacion" ? (
          <>
            <p className="text-sm">Mediación en curso con soporte LatiNova.</p>
            <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
              <button onClick={()=>setDispute("resuelta")} className="rounded-xl border px-3 py-2 hover:bg-gray-50">Resolver a favor</button>
              <button onClick={()=>setDispute(null)} className="rounded-xl border px-3 py-2 hover:bg-gray-50">Resolver con acuerdo</button>
            </div>
          </>
        ) : (
          <>
            <p className="text-sm">Disputa resuelta. Reputación ajustada.</p>
            <div className="mt-2 text-right text-xs text-gray-500">Puedes apelar si no estás de acuerdo.</div>
          </>
        )}
      </Card>
      <Card className="mt-3">
        <p className="text-sm font-semibold">Impacto en reputación</p>
        <ul className="mt-2 list-disc pl-5 text-sm">
          <li>Pagos puntuales y entregas verificadas: +puntos</li>
          <li>Disputas resueltas con acuerdo: efecto neutro / leve</li>
          <li>Incumplimientos confirmados: −puntos (recuperables)</li>
        </ul>
      </Card>
    </div>
  );
}
