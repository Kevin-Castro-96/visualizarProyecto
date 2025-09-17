'use client'
import React, { useMemo, useState } from "react";

/**
 * LATINOVA — CMS de Cursos (creación, lecciones, quiz, certificación)
 *
 * Objetivo: permitir a creadores/ONGs armar cursos cortos alineados al MVP:
 *  - Crear curso (título, categoría, nivel, tag)
 *  - Lecciones (lista, orden, contenido corto)
 *  - Quiz (preguntas de opción múltiple)
 *  - Publicación (estado Borrador → Publicado)
 *  - Alumnos & analíticas (inscritos, finalización, rating)
 *  - Certificación (plantilla y simulación de emisión)
 *
 * Stack: React + Tailwind. Mock navegable (sin dependencias externas).
 */

const Card = ({ children, className = "" }) => (
  <div className={`rounded-2xl border bg-white p-4 shadow-sm ${className}`}>{children}</div>
);
const Tag = ({ children }) => (
  <span className="inline-flex items-center rounded-full border px-2 py-0.5 text-[11px]">{children}</span>
);

export default function LatinovaCMSCursos() {
  const [tab, setTab] = useState("overview"); // overview | create | lessons | quiz | publish | students | cert

  // Estado del curso
  const [title, setTitle] = useState("Marketing para Emprendedores");
  const [category, setCategory] = useState("Negocios");
  const [level, setLevel] = useState("Básico");
  const [tag, setTag] = useState("Ventas");
  const [status, setStatus] = useState("Borrador"); // Borrador | Publicado

  // Lecciones
  const [lessons, setLessons] = useState([
    { id: 1, name: "Introducción al embudo", mins: 6 },
    { id: 2, name: "Propuesta de valor", mins: 7 },
    { id: 3, name: "Guion de cierre por chat", mins: 8 },
  ]);
  const [newLesson, setNewLesson] = useState({ name: "", mins: 5 });

  // Quiz simple
  const [questions, setQuestions] = useState([
    { q: "¿Qué parte del embudo ocurre después de atraer?", a: ["Convertir", "Retener", "Adquirir"], correct: 0 },
    { q: "¿Qué NO debe tener una propuesta de valor?", a: ["Claridad", "Vaguedad", "Beneficio"], correct: 1 },
  ]);
  const [newQ, setNewQ] = useState({ q: "", a: ["", "", ""], correct: 0 });

  // Alumnos & analíticas
  const [students, setStudents] = useState([
    { id: 1, name: "María R.", progress: 100, score: 92, cert: true },
    { id: 2, name: "Luis A.", progress: 70, score: 68, cert: false },
    { id: 3, name: "Diana C.", progress: 40, score: 0, cert: false },
  ]);
  const avgProgress = useMemo(() => Math.round(students.reduce((s, x) => s + x.progress, 0) / students.length), [students]);
  const avgScore = useMemo(() => Math.round(students.reduce((s, x) => s + x.score, 0) / students.length), [students]);

  // Certificación
  const [issuer, setIssuer] = useState("LatiNova Academy");
  const [template, setTemplate] = useState("Básica"); // Básica | Distinción | ONG

  const publishCourse = () => setStatus("Publicado");

  // Utils
  const addLesson = () => {
    if (!newLesson.name.trim()) return;
    setLessons((l) => [...l, { id: Date.now(), ...newLesson }]);
    setNewLesson({ name: "", mins: 5 });
  };
  const moveLesson = (id, dir) => {
    setLessons((L) => {
      const idx = L.findIndex((x) => x.id === id);
      if (idx < 0) return L;
      const arr = [...L];
      const swap = dir === "up" ? idx - 1 : idx + 1;
      if (swap < 0 || swap >= arr.length) return L;
      [arr[idx], arr[swap]] = [arr[swap], arr[idx]];
      return arr;
    });
  };
  const removeLesson = (id) => setLessons((L) => L.filter((x) => x.id !== id));

  const addQuestion = () => {
    if (!newQ.q.trim() || newQ.a.some((t) => !t.trim())) return;
    setQuestions((Q) => [...Q, newQ]);
    setNewQ({ q: "", a: ["", "", ""], correct: 0 });
  };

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
              { k: "overview", t: "Resumen" },
              { k: "create", t: "Crear" },
              { k: "lessons", t: "Lecciones" },
              { k: "quiz", t: "Quiz" },
              { k: "publish", t: "Publicar" },
              { k: "students", t: "Alumnos" },
              { k: "cert", t: "Certificación" },
            ].map((x) => (
              <button
                key={x.k}
                onClick={() => setTab(x.k)}
                className={`rounded-2xl px-3 py-1.5 ${tab === x.k ? "bg-black text-white" : "border"}`}
              >
                {x.t}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Contenido */}
      <div className="p-4">
        {tab === "overview" && (
          <Overview status={status} title={title} category={category} level={level} tag={tag} lessons={lessons} students={students} avgProgress={avgProgress} avgScore={avgScore} />
        )}
        {tab === "create" && (
          <Create title={title} setTitle={setTitle} category={category} setCategory={setCategory} level={level} setLevel={setLevel} tag={tag} setTag={setTag} />
        )}
        {tab === "lessons" && (
          <Lessons lessons={lessons} newLesson={newLesson} setNewLesson={setNewLesson} addLesson={addLesson} moveLesson={moveLesson} removeLesson={removeLesson} />
        )}
        {tab === "quiz" && (
          <QuizBuilder questions={questions} newQ={newQ} setNewQ={setNewQ} addQuestion={addQuestion} />
        )}
        {tab === "publish" && (
          <Publish status={status} publishCourse={publishCourse} />
        )}
        {tab === "students" && (
          <Students students={students} setStudents={setStudents} />
        )}
        {tab === "cert" && (
          <Cert issuer={issuer} setIssuer={setIssuer} template={template} setTemplate={setTemplate} students={students} setStudents={setStudents} />
        )}
      </div>

      <footer className="mx-auto mt-6 max-w-md px-4 pb-8 text-center text-[11px] text-gray-500">
        “El amanecer de nuevas conexiones latinas rumbo hacia la grandeza.” — CMS Cursos
      </footer>
    </div>
  );
}

function Overview({ status, title, category, level, tag, lessons, students, avgProgress, avgScore }) {
  return (
    <div>
      <div className="rounded-3xl bg-gradient-to-br from-red-700 via-red-600 to-gray-900 p-5 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold">{title}</h1>
            <p className="text-[12px] text-white/80">{category} • {level} • {tag}</p>
          </div>
          <Tag>{status}</Tag>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2">
        <K label="Lecciones" value={lessons.length} />
        <K label="Inscritos" value={students.length} />
        <K label="Avance" value={`${avgProgress}%`} />
      </div>

      <Card className="mt-3">
        <p className="text-sm font-semibold">Calidad del curso</p>
        <div className="mt-2 grid grid-cols-3 gap-2 text-center">
          <div className="rounded-2xl border p-3">
            <div className="text-[10px] uppercase text-gray-500">Quiz promedio</div>
            <div className="text-lg font-bold">{avgScore}</div>
          </div>
          <div className="rounded-2xl border p-3">
            <div className="text-[10px] uppercase text-gray-500">Compleción</div>
            <div className="text-lg font-bold">{avgProgress}%</div>
          </div>
          <div className="rounded-2xl border p-3">
            <div className="text-[10px] uppercase text-gray-500">Satisfacción</div>
            <div className="text-lg font-bold">4.6 ⭐</div>
          </div>
        </div>
      </Card>
    </div>
  );
}

function K({ label, value }) {
  return (
    <div className="rounded-2xl border bg-gray-50 p-3 text-center">
      <div className="text-[11px] uppercase tracking-wide text-gray-500">{label}</div>
      <div className="text-lg font-bold">{value}</div>
    </div>
  );
}

function Create({ title, setTitle, category, setCategory, level, setLevel, tag, setTag }) {
  return (
    <div>
      <h2 className="text-base font-semibold">Crear curso</h2>
      <Card className="mt-2">
        <div className="grid gap-2 text-sm">
          <label className="text-[12px] text-gray-500">Título</label>
          <input value={title} onChange={(e)=>setTitle(e.target.value)} className="rounded-2xl border px-3 py-2" />

          <label className="text-[12px] text-gray-500">Categoría</label>
          <select value={category} onChange={(e)=>setCategory(e.target.value)} className="rounded-2xl border px-3 py-2">
            <option>Negocios</option>
            <option>Idiomas</option>
            <option>Tecnología</option>
            <option>Salud</option>
          </select>

          <label className="text-[12px] text-gray-500">Nivel</label>
          <select value={level} onChange={(e)=>setLevel(e.target.value)} className="rounded-2xl border px-3 py-2">
            <option>Básico</option>
            <option>Intermedio</option>
            <option>Avanzado</option>
          </select>

          <label className="text-[12px] text-gray-500">Tag</label>
          <input value={tag} onChange={(e)=>setTag(e.target.value)} className="rounded-2xl border px-3 py-2" />
        </div>
      </Card>

      <Card className="mt-3 text-[12px] text-gray-600">
        <p>Consejo: cursos cortos (15–30 min) con práctica inmediata generan mejor reputación y empleabilidad.</p>
      </Card>
    </div>
  );
}

function Lessons({ lessons, newLesson, setNewLesson, addLesson, moveLesson, removeLesson }) {
  return (
    <div>
      <h2 className="text-base font-semibold">Lecciones</h2>
      <div className="mt-2 grid gap-2">
        {lessons.map((l, idx) => (
          <Card key={l.id}>
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="text-sm font-semibold">{idx + 1}. {l.name}</p>
                <p className="text-[12px] text-gray-500">{l.mins} min</p>
              </div>
              <div className="flex gap-1 text-[11px]">
                <button onClick={()=>moveLesson(l.id, "up")} className="rounded-xl border px-2 py-1 hover:bg-gray-50">↑</button>
                <button onClick={()=>moveLesson(l.id, "down")} className="rounded-xl border px-2 py-1 hover:bg-gray-50">↓</button>
                <button onClick={()=>removeLesson(l.id)} className="rounded-xl border px-2 py-1 hover:bg-gray-50">Eliminar</button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Card className="mt-3">
        <p className="text-sm font-semibold">Nueva lección</p>
        <div className="mt-2 grid grid-cols-3 gap-2 text-sm">
          <input value={newLesson.name} onChange={(e)=>setNewLesson({...newLesson, name:e.target.value})} placeholder="Nombre" className="col-span-2 rounded-2xl border px-3 py-2" />
          <input type="number" value={newLesson.mins} onChange={(e)=>setNewLesson({...newLesson, mins: Number(e.target.value)})} className="rounded-2xl border px-3 py-2" />
        </div>
        <button onClick={addLesson} className="mt-2 w-full rounded-2xl bg-black py-2 text-sm text-white">Añadir</button>
      </Card>
    </div>
  );
}

function QuizBuilder({ questions, newQ, setNewQ, addQuestion }) {
  return (
    <div>
      <h2 className="text-base font-semibold">Quiz</h2>
      <Card className="mt-2">
        <p className="text-sm font-semibold">Preguntas</p>
        <div className="mt-2 space-y-2 text-sm">
          {questions.map((q, i) => (
            <div key={i} className="rounded-2xl border p-3">
              <p className="font-medium">{i + 1}. {q.q}</p>
              <ul className="mt-1 list-disc pl-5">
                {q.a.map((a, j) => (
                  <li key={j} className={j === q.correct ? "font-semibold" : ""}>{a}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Card>

      <Card className="mt-3">
        <p className="text-sm font-semibold">Nueva pregunta</p>
        <div className="mt-2 grid gap-2 text-sm">
          <input value={newQ.q} onChange={(e)=>setNewQ({...newQ, q: e.target.value})} placeholder="Pregunta" className="rounded-2xl border px-3 py-2" />
          <div className="grid grid-cols-3 gap-2">
            {newQ.a.map((opt, idx) => (
              <input key={idx} value={opt} onChange={(e)=>{
                const a = [...newQ.a]; a[idx] = e.target.value; setNewQ({...newQ, a});
              }} placeholder={`Opción ${idx+1}`} className="rounded-2xl border px-3 py-2" />
            ))}
          </div>
          <div className="grid grid-cols-3 gap-2 text-[12px]">
            <label className="col-span-1 self-center text-gray-500">Respuesta correcta</label>
            <select value={newQ.correct} onChange={(e)=>setNewQ({...newQ, correct: Number(e.target.value)})} className="col-span-2 rounded-2xl border px-3 py-2">
              <option value={0}>Opción 1</option>
              <option value={1}>Opción 2</option>
              <option value={2}>Opción 3</option>
            </select>
          </div>
          <button onClick={addQuestion} className="mt-2 w-full rounded-2xl bg-black py-2 text-sm text-white">Añadir pregunta</button>
        </div>
      </Card>
    </div>
  );
}

function Publish({ status, publishCourse }) {
  return (
    <div>
      <h2 className="text-base font-semibold">Publicar</h2>
      <Card className="mt-2">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold">Estado actual</p>
          <Tag>{status}</Tag>
        </div>
        <p className="mt-2 text-[12px] text-gray-600">Al publicar, el curso aparece en el catálogo y activa el sistema de reputación (reseñas, compleción, recomendación).</p>
        <button onClick={publishCourse} className="mt-2 w-full rounded-2xl bg-black py-2 text-sm text-white">Publicar curso</button>
      </Card>
      <Card className="mt-2 text-[12px] text-gray-600">
        <p>Tip: integra un quiz al final. Completar curso con buen puntaje suma CredScore al alumno.</p>
      </Card>
    </div>
  );
}

function Students({ students, setStudents }) {
  const markCert = (id, val) => setStudents((S) => S.map((s) => (s.id === id ? { ...s, cert: val } : s)));
  return (
    <div>
      <h2 className="text-base font-semibold">Alumnos</h2>
      <Card className="mt-2">
        <div className="space-y-2 text-sm">
          {students.map((s) => (
            <div key={s.id} className="flex items-center justify-between rounded-2xl border p-3">
              <div>
                <p className="font-medium">{s.name}</p>
                <p className="text-[12px] text-gray-500">Avance {s.progress}% • Quiz {s.score}</p>
              </div>
              <div className="flex items-center gap-2 text-[11px]">
                <button className="rounded-xl border px-2 py-1 hover:bg-gray-50">Ver</button>
                <button onClick={()=>markCert(s.id, !s.cert)} className="rounded-xl border px-2 py-1 hover:bg-gray-50">{s.cert ? "Revocar" : "Certificar"}</button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function Cert({ issuer, setIssuer, template, setTemplate, students, setStudents }) {
  const issueAll = () => setStudents((S) => S.map((s) => (s.progress === 100 && s.score >= 70 ? { ...s, cert: true } : s)));
  return (
    <div>
      <h2 className="text-base font-semibold">Certificación</h2>
      <Card className="mt-2">
        <div className="grid gap-2 text-sm">
          <label className="text-[12px] text-gray-500">Emisor</label>
          <input value={issuer} onChange={(e)=>setIssuer(e.target.value)} className="rounded-2xl border px-3 py-2" />

          <label className="text-[12px] text-gray-500">Plantilla</label>
          <select value={template} onChange={(e)=>setTemplate(e.target.value)} className="rounded-2xl border px-3 py-2">
            <option>Básica</option>
            <option>Distinción</option>
            <option>ONG</option>
          </select>

          <div className="rounded-2xl bg-gray-50 p-3 text-[12px] text-gray-700">
            La certificación confirma habilidades y suma señales al CV vivo del alumno. Se muestra en su Perfil y Ranking.
          </div>

          <button onClick={issueAll} className="mt-2 w-full rounded-2xl bg-black py-2 text-sm text-white">Certificar elegibles</button>
        </div>
      </Card>

      <Card className="mt-2">
        <p className="text-sm font-semibold">Vista previa</p>
        <div className="mt-2 rounded-2xl border p-4 text-center text-sm">
          <p className="font-bold">{issuer}</p>
          <p>Certifica la finalización satisfactoria de</p>
          <p className="font-semibold">“Marketing para Emprendedores”</p>
          <p className="mt-2 text-[12px] text-gray-500">Plantilla: {template}</p>
        </div>
      </Card>
    </div>
  );
}
