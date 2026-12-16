import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { formatearFechaCorta, nombreCategoria } from "./utils";

// Tarjeta de artículo: la usan el listado del blog y "Otros artículos".
// `titulo` es el nivel de encabezado que corresponde en cada página.
export default function ArticleCard({ post, titulo: Titulo = "h2" }) {
  const conCategoria = post.category && post.category !== "sin-categoria";

  return (
    <Link
      href={`/blog/${post.slug}`}
      className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#2e2e2e] bg-[#181818] transition-transform duration-300 hover:scale-[1.03]"
    >
      <div className="aspect-video w-full shrink-0 overflow-hidden border-b border-[#2e2e2e] bg-[#101010]">
        {post.coverImage && (
          <img
            src={post.coverImage}
            alt={post.title}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        )}
      </div>

      <div className="flex flex-1 flex-col p-5 font-mansfield md:p-6">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="whitespace-nowrap rounded-full bg-[#B2FF00] px-3 py-1.5 font-bold uppercase text-black">
            {formatearFechaCorta(post.publishedDate)}
          </span>
          {conCategoria && (
            <span className="whitespace-nowrap rounded-full border border-white/15 px-3 py-1.5 text-gray-300">
              {nombreCategoria(post.category)}
            </span>
          )}
        </div>

        <Titulo className="mt-4 line-clamp-3 text-lg font-semibold uppercase leading-snug text-white">
          {post.title}
        </Titulo>

        {post.description && (
          <p className="mt-3 line-clamp-3 text-[15px] leading-relaxed text-gray-400">
            {post.description}
          </p>
        )}

        <div className="mt-auto pt-5">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-white/10 pt-4 text-sm">
            <span className="text-gray-400">Por {post.author}</span>
            <span className="ml-auto inline-flex items-center gap-1.5 font-semibold text-[#B2FF00]">
              Leer más
              <ArrowRight size={16} />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
