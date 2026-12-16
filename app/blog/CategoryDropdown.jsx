"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";
import { SUAVE } from "./Animaciones";

// Filtro de categoría. Reemplaza al <select> nativo, cuyo menú no se puede estilizar.
export default function CategoryDropdown({ options, value, onChange }) {
  const [abierto, setAbierto] = useState(false);
  const raiz = useRef(null);
  const boton = useRef(null);
  const lista = useRef(null);

  const actual = options.find((o) => o.value === value) ?? options[0];

  const cerrar = () => {
    setAbierto(false);
    boton.current?.focus();
  };

  // Al abrir, el foco va a la opción elegida; un clic afuera cierra
  useEffect(() => {
    if (!abierto) return;
    lista.current?.querySelector('[aria-selected="true"]')?.focus();

    const clicAfuera = (e) => {
      if (!raiz.current?.contains(e.target)) setAbierto(false);
    };
    document.addEventListener("pointerdown", clicAfuera);
    return () => document.removeEventListener("pointerdown", clicAfuera);
  }, [abierto]);

  const teclado = (e) => {
    if (e.key === "Escape" && abierto) {
      e.preventDefault();
      cerrar();
      return;
    }
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(e.key)) return;
    e.preventDefault();
    if (!abierto) {
      setAbierto(true);
      return;
    }
    const items = [...lista.current.querySelectorAll('[role="option"]')];
    const i = items.indexOf(document.activeElement);
    const destino = {
      ArrowDown: (i + 1) % items.length,
      ArrowUp: (i - 1 + items.length) % items.length,
      Home: 0,
      End: items.length - 1,
    }[e.key];
    items[destino].focus();
  };

  return (
    <div
      ref={raiz}
      className="relative w-full font-mansfield sm:w-80"
      onKeyDown={teclado}
      onBlur={(e) => {
        // Salir con Tab también cierra
        if (e.relatedTarget && !raiz.current.contains(e.relatedTarget)) {
          setAbierto(false);
        }
      }}
    >
      <button
        ref={boton}
        type="button"
        onClick={() => setAbierto((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={abierto}
        className={`flex w-full items-center justify-between gap-3 rounded-2xl border border-[#2e2e2e] px-5 py-3.5 text-left outline-none focus-visible:bg-[#242424] ${
          abierto ? "bg-[#242424]" : "bg-[#181818]"
        }`}
      >
        <span className="text-sm text-gray-400">Categoría</span>
        <span className="ml-auto truncate text-white">{actual.label}</span>
        <ChevronDown
          size={16}
          className={`shrink-0 text-[#B2FF00] transition-transform duration-300 ${
            abierto ? "rotate-180" : ""
          }`}
        />
      </button>

      <AnimatePresence>
        {abierto && (
          <motion.ul
            initial={{ opacity: 0, y: -10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            transition={{ duration: 0.25, ease: SUAVE }}
            ref={lista}
            role="listbox"
            aria-label="Filtrar por categoría"
            className="absolute left-0 right-0 top-full z-30 mt-2 origin-top rounded-2xl border border-[#2e2e2e] bg-[#181818] p-2 shadow-[0_24px_60px_rgba(0,0,0,0.6)]"
          >
            {options.map((o) => {
              const elegida = o.value === value;
              return (
                <li key={o.value} role="presentation">
                  <button
                    type="button"
                    role="option"
                    aria-selected={elegida}
                    onClick={() => {
                      onChange(o.value);
                      cerrar();
                    }}
                    className={`flex w-full items-center justify-between gap-3 rounded-xl px-4 py-3 text-left text-[15px] outline-none hover:bg-white/5 focus-visible:bg-white/10 ${
                      elegida
                        ? "bg-[#B2FF00]/10 font-semibold text-[#B2FF00]"
                        : "text-gray-300"
                    }`}
                  >
                    {o.label}
                    {elegida && <Check size={16} className="shrink-0" />}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
