"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import ArticleCard from "./ArticleCard";
import CategoryDropdown from "./CategoryDropdown";
import { Aparecer, SUAVE } from "./Animaciones";

const POSTS_POR_PAGINA = 9;

const categorias = [
  { label: "Todos", value: "todas" },
  { label: "Diseño UI/UX", value: "diseno-ui-ux" },
  { label: "Desarrollo web", value: "desarrollo-web" },
  { label: "Diseño", value: "diseño" },
  { label: "Noticias de Aurigital", value: "noticias" },
];

export default function BlogFilters({ posts }) {
  const [categoria, setCategoria] = useState("todas");
  const [busqueda, setBusqueda] = useState("");
  const [pagina, setPagina] = useState(1);

  const filtrados = useMemo(() => {
    const q = busqueda.trim().toLowerCase();
    return posts.filter((post) => {
      if (categoria !== "todas" && post.category !== categoria) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        (post.description || "").toLowerCase().includes(q)
      );
    });
  }, [posts, categoria, busqueda]);

  const totalPaginas = Math.max(
    1,
    Math.ceil(filtrados.length / POSTS_POR_PAGINA)
  );
  const paginaActual = Math.min(pagina, totalPaginas);
  const visibles = filtrados.slice(
    (paginaActual - 1) * POSTS_POR_PAGINA,
    paginaActual * POSTS_POR_PAGINA
  );

  const irAPagina = (n) => {
    setPagina(n);
    document
      .getElementById("blog-listado")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="blog-listado"
      className="mx-auto max-w-[110rem] scroll-mt-24 px-5 pb-20"
    >
      {/* BARRA: CATEGORÍA + BUSCAR */}
      <Aparecer
        alCargar
        delay={0.45}
        className="relative z-20 flex flex-col gap-4 border-b border-white/10 pb-8 sm:flex-row sm:items-center sm:justify-between"
      >
        <CategoryDropdown
          options={categorias}
          value={categoria}
          onChange={(valor) => {
            setCategoria(valor);
            setPagina(1);
          }}
        />

        <label className="relative flex w-full items-center rounded-2xl border border-[#2e2e2e] bg-[#181818] focus-within:bg-[#242424] sm:w-80">
          <Search size={18} className="pointer-events-none absolute left-5 text-gray-500" />
          <input
            type="search"
            value={busqueda}
            onChange={(e) => {
              setBusqueda(e.target.value);
              setPagina(1);
            }}
            placeholder="Buscar artículos"
            aria-label="Buscar artículos"
            className="w-full bg-transparent py-3.5 pl-12 pr-5 font-mansfield text-white placeholder-gray-500 outline-none"
          />
        </label>
      </Aparecer>

      {/* RESULTADOS */}
      {visibles.length === 0 ? (
        <p className="py-20 text-center font-mansfield text-gray-400">
          No encontramos artículos con ese criterio.
        </p>
      ) : (
        <div className="relative mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visibles.map((post, i) => (
              <motion.div
                key={post.slug}
                layout
                initial={{ opacity: 0, y: 48 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.6, delay: (i % 3) * 0.12, ease: SUAVE }}
              >
                <ArticleCard post={post} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* PAGINACIÓN */}
      {totalPaginas > 1 && (
        <nav
          aria-label="Paginación"
          className="mt-16 flex items-center justify-center gap-1 font-mansfield"
        >
          <button
            type="button"
            onClick={() => irAPagina(paginaActual - 1)}
            disabled={paginaActual === 1}
            aria-label="Página anterior"
            className="rounded-md bg-white/10 p-2.5 text-white transition-colors hover:bg-white/20 disabled:opacity-30"
          >
            <ChevronLeft size={16} />
          </button>

          {Array.from({ length: totalPaginas }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => irAPagina(n)}
              aria-current={n === paginaActual ? "page" : undefined}
              className={`px-2.5 py-1 text-lg transition-colors ${
                n === paginaActual
                  ? "font-bold text-[#B2FF00]"
                  : "text-gray-500 hover:text-white"
              }`}
            >
              {n}
            </button>
          ))}

          <button
            type="button"
            onClick={() => irAPagina(paginaActual + 1)}
            disabled={paginaActual === totalPaginas}
            aria-label="Página siguiente"
            className="rounded-md bg-white/10 p-2.5 text-white transition-colors hover:bg-white/20 disabled:opacity-30"
          >
            <ChevronRight size={16} />
          </button>
        </nav>
      )}
    </section>
  );
}
