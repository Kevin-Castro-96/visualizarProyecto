'use client'
import React, { useMemo, useState } from "react";

/**
 * LATINOVA — Marketplace & Pagos (navegable)
 * 
 * Flujo completo: Explorar → Detalle → Carrito → Checkout (escrow) → Orden → Reseña.
 * Integra señales de reputación (CredScore vendedor, impacto por reseñas y cumplimiento).
 * Stack: React + Tailwind. Mock navegable (sin dependencias externas).
 */

const Card = ({ children, className = "" }) => (
  <div className={`rounded-2xl border bg-white p-4 shadow-sm ${className}`}>{children}</div>
);
const Tag = ({ children }) => (
  <span className="inline-flex items-center rounded-full border px-2 py-0.5 text-[11px]">{children}</span>
);

// --- Datos simulados ---
const seedSellers = {
  barber: { name: "Barber Nova", cred: 768, city: "Miami", badge: "Vendedor Responsable" },
  studio: { name: "Studio Tinta", cred: 742, city: "Orlando", badge: "Atención Ejemplar" },
  academy: { name: "Academia Brilla", cred: 789, city: "Remoto", badge: "Aporte Valioso" },
};

const seedProducts = [
  { id: 1, seller: "barber", title: "Corte + Barba Premium", price: 25, rating: 4.7, reviews: 128, stock: 8, tag: "Servicios" },
  { id: 2, seller: "studio", title: "Kit Tinta Profesional", price: 39, rating: 4.5, reviews: 92, stock: 15, tag: "Productos" },
  { id: 3, seller: "academy", title: "Curso Express de Ventas", price: 19, rating: 4.6, reviews: 211, stock: 999, tag: "Cursos" },
];

export default function LatinovaMarketplace() {
  const [tab, setTab] = useState("browse"); // browse | detail | cart | checkout | order | review
  const [cart, setCart] = useState([]); // {id, qty}
  const [selected, setSelected] = useState(null); // product
  const [escrow, setEscrow] = useState(0);
  const [order, setOrder] = useState(null); // {items, total, status}
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const addToCart = (p) => {
    setCart((c) => {
      const found = c.find((x) => x.id === p.id);
      if (found) return c.map((x) => (x.id === p.id ? { ...x, qty: Math.min(x.qty + 1, 9) } : x));
      return [...c, { id: p.id, qty: 1 }];
    });
  };

  const total = useMemo(() =>
    cart.reduce((sum, it) => {
      const p = seedProducts.find((s) => s.id === it.id);
      return sum + (p ? p.price * it.qty : 0);
    }, 0),
  [cart]);

  const startCheckout = () => {
    setEscrow(total);
    setOrder({ items: cart, total, status: "En progreso" });
    setTab("checkout");
  };

  const placeOrder = () => {
    // Simula depósito en escrow y creación de orden
    setTab("order");
  };

  const confirmDelivery = () => {
    // Simula entrega verificada y liberación de escrow
    setEscrow(0);
    setOrder((o) => ({ ...o, status: "Entregado" }));
  };

  const submitReview = () => {
    // Simula reseña que impacta reputación del vendedor (copy visible)
    setTab("browse");
    setCart([]);
    setSelected(null);
    setRating(5);
    setComment("");
  };

  return (
    <div className="mx-auto max-w-md pb-20 text-gray-900">
      {/* Topbar */}
      <div className="sticky top-0 z-10 border-b bg-white/90 px-4 py-3 backdrop-blur">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded bg-gradient-to-br from-red-600 to-gray-900" />
            <span className="text-sm font-semibold">LatiNova</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <button onClick={() => setTab("browse")} className={`rounded-2xl px-3 py-1.5 ${tab==="browse"?"bg-black text-white":"border"}`}>Explorar</button>
            <button onClick={() => setTab("cart")} className={`rounded-2xl px-3 py-1.5 ${tab==="cart"?"bg-black text-white":"border"}`}>Carrito ({cart.reduce((a,b)=>a+b.qty,0)})</button>
          </div>
        </div>
      </div>

      {/* Contenido */}
      <div className="p-4">
        {tab === "browse" && (
          <Browse
            onOpen={(p) => { setSelected(p); setTab("detail"); }}
            onAdd={addToCart}
          />
        )}
        {tab === "detail" && selected && (
          <Detail
            product={selected}
            seller={seedSellers[selected.seller]}
            onBack={() => setTab("browse")}
            onAdd={() => addToCart(selected)}
          />
        )}
        {tab === "cart" && (
          <Cart
            cart={cart}
            setCart={setCart}
            total={total}
            onCheckout={startCheckout}
          />
        )}
        {tab === "checkout" && (
          <Checkout escrow={escrow} total={total} onPlaceOrder={placeOrder} />
        )}
        {tab === "order" && order && (
          <Order
            order={order}
            escrow={escrow}
            onConfirm={confirmDelivery}
            onReview={() => setTab("review")}
          />
        )}
        {tab === "review" && (
          <Review
            rating={rating}
            setRating={setRating}
            comment={comment}
            setComment={setComment}
            onSubmit={submitReview}
          />
        )}
      </div>

      <footer className="mx-auto mt-6 max-w-md px-4 pb-8 text-center text-[11px] text-gray-500">
        “El amanecer de nuevas conexiones latinas rumbo hacia la grandeza.” — Marketplace
      </footer>
    </div>
  );
}

// --- Pantallas ---
function Browse({ onOpen, onAdd }) {
  const [filter, setFilter] = useState("Todos");
  const list = useMemo(() => seedProducts.filter(p => filter === "Todos" || p.tag === filter), [filter]);
  return (
    <div>
      <div className="rounded-3xl bg-gradient-to-br from-red-700 via-red-600 to-gray-900 p-5 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold">Marketplace</h1>
            <p className="text-[12px] text-white/80">Compra y vende dentro de LatiNova. La reputación te cuida.</p>
          </div>
          <div className="hidden gap-2 sm:flex"><Tag>Seguro</Tag><Tag>Escrow</Tag><Tag>Reseñas</Tag></div>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
        <select value={filter} onChange={(e)=>setFilter(e.target.value)} className="rounded-2xl border px-2 py-2">
          <option>Todos</option>
          <option>Servicios</option>
          <option>Productos</option>
          <option>Cursos</option>
        </select>
        <button className="rounded-2xl border px-2 py-2 hover:bg-gray-50">Mejor valor</button>
        <button className="rounded-2xl border px-2 py-2 hover:bg-gray-50">Más vendidos</button>
      </div>

      <div className="mt-3 grid gap-3">
        {list.map((p) => (
          <Card key={p.id}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold">{p.title}</p>
                <p className="text-[12px] text-gray-500">${p.price} • ⭐ {p.rating} • {p.reviews} reseñas</p>
              </div>
              <div className="flex flex-col items-end gap-1">
                <button onClick={()=>onOpen(p)} className="rounded-xl border px-3 py-1.5 text-xs hover:bg-gray-50">Ver</button>
                <button onClick={()=>onAdd(p)} className="rounded-xl bg-black px-3 py-1.5 text-xs text-white">Añadir</button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function Detail({ product, seller, onBack, onAdd }) {
  return (
    <div>
      <button onClick={onBack} className="text-xs text-gray-500">← Volver</button>
      <Card className="mt-2">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold">{product.title}</p>
            <p className="text-[12px] text-gray-500">${product.price} • ⭐ {product.rating} ({product.reviews}) • Stock {product.stock}</p>
          </div>
          <div className="text-right">
            <div className="text-[10px] uppercase text-gray-500">Vendedor</div>
            <div className="text-sm font-semibold">{seller.name}</div>
            <div className="text-[12px] text-gray-500">{seller.city}</div>
          </div>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2 text-center">
          <div className="rounded-2xl border p-3">
            <div className="text-[10px] uppercase text-gray-500">CredScore</div>
            <div className="text-lg font-bold text-red-600">{seller.cred}</div>
          </div>
          <div className="rounded-2xl border p-3">
            <div className="text-[10px] uppercase text-gray-500">Badge</div>
            <div className="text-[12px]">{seller.badge}</div>
          </div>
          <div className="rounded-2xl border p-3">
            <div className="text-[10px] uppercase text-gray-500">Seguridad</div>
            <div className="text-[12px]">Pago en escrow</div>
          </div>
        </div>
        <div className="mt-3 flex gap-2">
          <button onClick={onAdd} className="rounded-2xl bg-black px-4 py-2 text-sm text-white">Añadir al carrito</button>
          <button className="rounded-2xl border px-4 py-2 text-sm">Preguntar al vendedor</button>
        </div>
      </Card>

      <Card className="mt-3">
        <p className="text-sm font-semibold">Reseñas</p>
        <ul className="mt-2 space-y-2 text-sm">
          <li className="flex items-center justify-between"><span>Servicio excelente</span><span>⭐ 5</span></li>
          <li className="flex items-center justify-between"><span>Tiempo y calidad</span><span>⭐ 4</span></li>
        </ul>
      </Card>
    </div>
  );
}

function Cart({ cart, setCart, total, onCheckout }) {
  const updateQty = (id, d) => {
    setCart((c) => c.map((x) => (x.id === id ? { ...x, qty: Math.max(1, Math.min(9, x.qty + d)) } : x)));
  };
  const remove = (id) => setCart((c) => c.filter((x) => x.id !== id));

  return (
    <div>
      <h2 className="text-base font-semibold">Carrito</h2>
      {cart.length === 0 ? (
        <Card className="mt-2"><p className="text-sm">Tu carrito está vacío.</p></Card>
      ) : (
        <>
          <div className="mt-2 grid gap-2">
            {cart.map((it) => {
              const p = seedProducts.find((s) => s.id === it.id);
              return (
                <Card key={it.id} className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-sm font-semibold">{p.title}</p>
                    <p className="text-[12px] text-gray-500">${p.price} x {it.qty}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <button onClick={()=>updateQty(it.id,-1)} className="rounded-lg border px-2">-</button>
                    <span className="w-6 text-center text-sm">{it.qty}</span>
                    <button onClick={()=>updateQty(it.id,1)} className="rounded-lg border px-2">+</button>
                    <button onClick={()=>remove(it.id)} className="ml-2 rounded-xl border px-2 py-1 text-[11px] hover:bg-gray-50">Quitar</button>
                  </div>
                </Card>
              );
            })}
          </div>
          <Card className="mt-2">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold">Total</p>
              <p className="text-sm font-bold text-red-600">${total}</p>
            </div>
            <button onClick={onCheckout} className="mt-2 w-full rounded-2xl bg-black py-2 text-sm text-white">Proceder al pago</button>
          </Card>
        </>
      )}
    </div>
  );
}

function Checkout({ escrow, total, onPlaceOrder }) {
  return (
    <div>
      <h2 className="text-base font-semibold">Checkout seguro</h2>
      <Card className="mt-2">
        <div className="grid gap-2 text-sm">
          <label className="text-[12px] text-gray-500">Método de pago</label>
          <select className="rounded-2xl border px-3 py-2 text-sm">
            <option>Tarjeta</option>
            <option>Débito</option>
            <option>Wallet</option>
          </select>
          <div className="rounded-2xl bg-gray-50 p-3 text-[12px] text-gray-700">
            Tu pago se deposita en <strong>escrow</strong> y se libera cuando confirmas la entrega. Protege a ambas partes y suma reputación por cumplimiento.
          </div>
          <div className="flex items-center justify-between">
            <span>Total a depositar</span>
            <span className="text-sm font-bold text-red-600">${total}</span>
          </div>
          <button onClick={onPlaceOrder} className="mt-2 w-full rounded-2xl bg-black py-2 text-white">Pagar y crear orden</button>
        </div>
      </Card>
      <Card className="mt-2 text-[12px] text-gray-600">
        <p>Fondo en escrow (simulado): <span className="font-semibold">${escrow}</span></p>
      </Card>
    </div>
  );
}

function Order({ order, escrow, onConfirm, onReview }) {
  return (
    <div>
      <h2 className="text-base font-semibold">Orden</h2>
      <Card className="mt-2">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold">Estado</p>
          <span className="rounded-full border px-2 py-0.5 text-[11px]">{order.status}</span>
        </div>
        <div className="mt-2 text-sm">
          <p>Items: {order.items.length}</p>
          <p>Total: <span className="font-semibold">${order.total}</span> • Escrow: <span className="font-semibold">${escrow}</span></p>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
          <button onClick={onConfirm} className="rounded-xl border px-3 py-2 hover:bg-gray-50">Confirmar entrega</button>
          <button onClick={onReview} className="rounded-xl border px-3 py-2 hover:bg-gray-50">Dejar reseña</button>
        </div>
        <p className="mt-2 text-[12px] text-gray-600">Confirmar a tiempo y reseñar con honestidad mejora tu reputación.</p>
      </Card>
    </div>
  );
}

function Review({ rating, setRating, comment, setComment, onSubmit }) {
  return (
    <div>
      <h2 className="text-base font-semibold">Dejar reseña</h2>
      <Card className="mt-2">
        <div className="grid gap-2 text-sm">
          <label className="text-[12px] text-gray-500">Calificación</label>
          <select value={rating} onChange={(e)=>setRating(Number(e.target.value))} className="rounded-2xl border px-3 py-2 text-sm">
            {[5,4,3,2,1].map(n=> <option key={n} value={n}>⭐ {n}</option>)}
          </select>
          <label className="text-[12px] text-gray-500">Comentario</label>
          <textarea value={comment} onChange={(e)=>setComment(e.target.value)} rows={3} className="rounded-2xl border p-3 text-sm" placeholder="¿Qué tal la experiencia?" />
          <button onClick={onSubmit} className="mt-2 w-full rounded-2xl bg-black py-2 text-white">Enviar reseña</button>
        </div>
        <p className="mt-2 text-[12px] text-gray-600">Las reseñas de calidad ayudan a todos y ajustan la reputación del vendedor en el ranking.</p>
      </Card>
    </div>
  );
}
