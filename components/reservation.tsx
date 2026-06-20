"use client";

import { useState } from "react";
import { CalendarCheck, Clock, Scissors } from "lucide-react";
import { BUSINESS, SERVICES, WHATSAPP_LINK } from "@/lib/data";

const labelClass = "text-xs font-bold uppercase tracking-wide text-wood-500";
const fieldClass =
  "w-full rounded-sm border-2 border-walnut-800/15 bg-parchment-50 px-4 py-3 text-sm text-walnut-900 outline-none transition-colors duration-200 [color-scheme:light] placeholder:text-wood-400 focus:border-barber-500";

export function Reservation() {
  const [form, setForm] = useState({
    nombre: "",
    servicio: SERVICES[0].name,
    fecha: "",
    hora: "",
  });

  function update(key: keyof typeof form, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const message =
      `Hola ${BUSINESS.brand}, quiero agendar una cita.\n\n` +
      `Nombre: ${form.nombre || "(sin especificar)"}\n` +
      `Servicio: ${form.servicio}\n` +
      `Fecha: ${form.fecha || "(por confirmar)"}\n` +
      `Hora: ${form.hora || "(por confirmar)"}`;
    window.open(
      `${WHATSAPP_LINK}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
  }

  return (
    <section id="reservar" className="bg-parchment-100 py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-[45fr_55fr] lg:gap-16">
        {/* Copy */}
        <div className="text-left">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.28em] text-barber-600">
            <Scissors className="h-4 w-4" strokeWidth={2} />
            Reserva
          </span>
          <h2 className="display mt-3 text-4xl text-walnut-800 lg:text-5xl">
            Agenda tu cita
            <span className="gothic mt-2 block text-3xl normal-case text-barber-500">
              sin llamadas, sin esperas
            </span>
          </h2>
          <p className="mt-5 max-w-md text-walnut-700">
            Elige servicio y horario. Te llevamos directo a WhatsApp con tu
            solicitud lista para enviar.
          </p>
          <div className="mt-7 flex flex-col gap-3">
            <span className="inline-flex items-center gap-2 text-sm text-walnut-700">
              <Clock className="h-4 w-4 text-barber-500" strokeWidth={1.9} />
              Lun–Sáb 10–20h · Dom 10–15h
            </span>
          </div>
        </div>

        {/* Formulario */}
        <form
          onSubmit={handleSubmit}
          className="rounded-sm border-4 border-wood-500 bg-parchment-50 p-6 shadow-soft sm:p-8"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="flex flex-col gap-2 sm:col-span-2">
              <label htmlFor="nombre" className={labelClass}>
                Nombre
              </label>
              <input
                id="nombre"
                type="text"
                required
                placeholder="Tu nombre"
                value={form.nombre}
                onChange={(e) => update("nombre", e.target.value)}
                className={fieldClass}
              />
            </div>

            <div className="flex flex-col gap-2 sm:col-span-2">
              <label htmlFor="servicio" className={labelClass}>
                Servicio
              </label>
              <select
                id="servicio"
                value={form.servicio}
                onChange={(e) => update("servicio", e.target.value)}
                className={fieldClass}
              >
                {SERVICES.map((s) => (
                  <option key={s.name} value={s.name}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="fecha" className={labelClass}>
                Fecha
              </label>
              <input
                id="fecha"
                type="date"
                required
                value={form.fecha}
                onChange={(e) => update("fecha", e.target.value)}
                className={fieldClass}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="hora" className={labelClass}>
                Hora
              </label>
              <input
                id="hora"
                type="time"
                required
                value={form.hora}
                onChange={(e) => update("hora", e.target.value)}
                className={fieldClass}
              />
            </div>
          </div>

          <button
            type="submit"
            className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-sm bg-barber-500 px-7 py-4 text-sm font-bold uppercase tracking-wide text-parchment-50 transition-all duration-300 hover:bg-barber-600 active:scale-[0.98]"
          >
            <CalendarCheck className="h-5 w-5" strokeWidth={2} />
            Enviar por WhatsApp
          </button>
          <p className="mt-3 text-center text-xs text-wood-500">
            Te responderemos para confirmar tu cita.
          </p>
        </form>
      </div>
    </section>
  );
}
