"use client";
import { useEffect, useState } from "react";

interface Post {
  id: number;
  title: string;
  body: string;
  completed?: boolean;
}

export default function Home() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  // Fetch inicial
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=5");
        const data: Post[] = await res.json();
        setPosts(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchPosts();
  }, []);

  // Agregar post
  const handleAddPost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;

    const newPost: Post = {
      id: Date.now(),
      title,
      body,
      completed: false,
    };

    setPosts([newPost, ...posts]);
    setTitle("");
    setBody("");
  };

  // Eliminar post
  const handleDeletePost = (id: number) => {
    setPosts(posts.filter((post) => post.id !== id));
  };

  // Marcar como completado
  const toggleComplete = (id: number) => {
    setPosts(
      posts.map((post) =>
        post.id === id ? { ...post, completed: !post.completed } : post
      )
    );
  };

  return (
    <main className="p-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-center">📌 Muro de Publicaciones</h1>

      {/* Formulario */}
      <form
        onSubmit={handleAddPost}
        className="mb-6 p-4 border rounded-lg shadow-sm bg-gray-50"
      >
        <h2 className="text-xl font-semibold mb-4">Agregar publicación</h2>
        <input
          type="text"
          placeholder="Título"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full mb-2 p-2 border rounded"
        />
        <textarea
          placeholder="Contenido"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          className="w-full mb-2 p-2 border rounded"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Agregar
        </button>
      </form>

      {/* Lista de posts */}
      {posts.length === 0 ? (
        <p className="text-center text-gray-500">No hay publicaciones disponibles.</p>
      ) : (
        <ul className="space-y-4">
          {posts.map((post) => (
            <li
              key={post.id}
              className={`p-4 border rounded-lg shadow-sm ${
                post.completed ? "bg-green-100 line-through" : "bg-white"
              }`}
            >
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-semibold">{post.title}</h3>
                  <p className="text-gray-700">{post.body}</p>
                </div>
                <button
                  onClick={() => handleDeletePost(post.id)}
                  className="ml-4 text-red-500 hover:text-red-700"
                >
                  Eliminar
                </button>
              </div>
              <div className="mt-2">
                <label className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={post.completed || false}
                    onChange={() => toggleComplete(post.id)}
                  />
                  <span>Marcar como completado</span>
                </label>
              </div>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
