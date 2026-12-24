import Link from "next/link";

export default function NotFound() {
  return (
    <section className="py-20">
      <div className="wrap max-w-2xl text-center">
        <div className="rounded-[2.25rem] border border-[#e6d4c3] bg-white p-10 shadow-sm">
          <span className="font-script-note text-3xl font-bold text-[#c87d4b]">
            medida no encontrada
          </span>
          <h1 className="mt-2 font-display text-4xl font-black text-[#2c1d14]">
            Esta página no existe o cambió de ruta
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#594133]">
            Puedes calcular tu talla exacta de anillo en milímetros o explorar nuestras guías y comparativas activas de joyería y anillos inteligentes.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/calculadora-tallas/"
              className="rounded-full bg-[#2c1d14] px-6 py-3 text-xs font-extrabold text-[#faf3ec] hover:bg-[#432d20]"
            >
              Abrir Calculadora de Tallas →
            </Link>
            <Link
              href="/"
              className="rounded-full border border-[#2c1d14]/20 bg-[#faf3ec] px-6 py-3 text-xs font-extrabold text-[#2c1d14] hover:border-[#2c1d14]"
            >
              Volver al Inicio
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
