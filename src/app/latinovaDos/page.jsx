'use client'
import React, { useState } from "react";

/**
 * LATINOVA — Pricing corregido (alineación final)
 *
 * Corrección de filas:
 *  - Línea 1: Acceso básico → ✔️ en todos los planes.
 *  - Línea 2: IA asistente → solo Premium, Pro y Empresa.
 *  - Línea 3: Verificación → solo Premium, Pro y Empresa.
 */

const Card = ({ children, className = "" }) => (
  <div className={`rounded-2xl border bg-white p-4 shadow-sm ${className}`}>{children}</div>
);
const Tag = ({ children }) => (
  <span className="inline-flex items-center rounded-full border px-2 py-0.5 text-[11px]">{children}</span>
);

export default function LatinovaPricingCorrected() {
  return (
    <div className="mx-auto max-w-md pb-16 text-gray-900">
      <div className="sticky top-0 z-10 border-b bg-white/90 px-4 py-3 backdrop-blur">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded bg-gradient-to-br from-red-600 to-gray-900" />
            <span className="text-sm font-semibold">LatiNova</span>
          </div>
          <span className="text-xs font-semibold">Planes</span>
        </div>
      </div>

      <div className="p-4">
        <Pricing />
      </div>
    </div>
  );
}

function Pricing() {
  const rows = [
    { f: 'Acceso básico', free: '✔️', premium: '✔️', pro: '✔️', emp: '✔️' },
    { f: 'IA asistente', free: '-', premium: '✔️', pro: '✔️', emp: '✔️' },
    { f: 'Verificación', free: '-', premium: '✔️', pro: '✔️', emp: '✔️' },
    { f: '+Visibilidad', free: '-', premium: '✔️', pro: '✔️', emp: '✔️' },
    { f: 'Marketplace (comisión)', free: '✔️', premium: '✔️', pro: '✔️', emp: '✔️' },
    { f: 'Horas de anuncios incl.', free: '-', premium: '-', pro: '4h', emp: '2h' },
    { f: 'Dashboard ventas/talento', free: '-', premium: '-', pro: '✔️', emp: '✔️' },
    { f: 'Filtro por reputación', free: '-', premium: '-', pro: '✔️', emp: '✔️' },
    { f: 'Métricas avanzadas', free: '-', premium: 'Parcial', pro: 'Completo', emp: 'Completo' },
  ];
  return (
    <div>
      <div className="rounded-3xl bg-gradient-to-br from-red-700 via-red-600 to-gray-900 p-5 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold">Planes y precios</h1>
            <p className="text-[12px] text-white/80">Elige el plan que acelera tu reputación y oportunidades.</p>
          </div>
          <Tag>Final</Tag>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-4 gap-2 text-center text-xs">
        <div className="rounded-2xl border p-2">
          <div className="text-[10px] uppercase text-gray-500">Free</div>
          <div className="text-lg font-bold">$0</div>
        </div>
        <div className="rounded-2xl border p-2">
          <div className="text-[10px] uppercase text-gray-500">Premium</div>
          <div className="text-lg font-bold">$9.99</div>
        </div>
        <div className="rounded-2xl border p-2">
          <div className="text-[10px] uppercase text-gray-500">Empr. Pro</div>
          <div className="text-lg font-bold">$39.99</div>
        </div>
        <div className="rounded-2xl border p-2">
          <div className="text-[10px] uppercase text-gray-500">Empresa</div>
          <div className="text-lg font-bold">$99.99</div>
        </div>
      </div>

      <Card className="mt-3">
        <p className="text-sm font-semibold">Comparador</p>
        <div className="mt-2 divide-y text-sm">
          {rows.map((r, i) => (
            <div key={i} className="grid grid-cols-5 items-center py-2">
              <div className="col-span-2 text-[12px] text-gray-600">{r.f}</div>
              <div className="text-center">{r.free}</div>
              <div className="text-center">{r.premium}</div>
              <div className="text-center">{r.pro}</div>
              <div className="text-center">{r.emp}</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
