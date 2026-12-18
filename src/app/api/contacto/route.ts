import { NextResponse } from "next/server";

/**
 * Recibe el formulario de contacto.
 *
 * PENDIENTE: ahora mismo el mensaje solo queda en el registro del servidor.
 * Para que llegue a algún lado hay que conectar uno de estos:
 *   - un servicio de correo (Resend, Postmark, SendGrid)
 *   - un formulario alojado (Formspree, Basin)
 *   - un CRM o una hoja de cálculo
 */
export async function POST(request: Request) {
  let datos: Record<string, unknown>;

  try {
    datos = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Cuerpo no válido" }, { status: 400 });
  }

  const nombre = String(datos.nombre ?? "").trim();
  const email = String(datos.email ?? "").trim();
  const mensaje = String(datos.mensaje ?? "").trim();

  if (!nombre || !email || !mensaje) {
    return NextResponse.json({ ok: false, error: "Faltan campos" }, { status: 422 });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return NextResponse.json({ ok: false, error: "Correo no válido" }, { status: 422 });
  }

  console.log("[orvanta] contacto recibido:", {
    nombre,
    email,
    negocio: String(datos.negocio ?? ""),
    tipo: String(datos.tipo ?? ""),
    mensaje: mensaje.slice(0, 2000),
    cuando: new Date().toISOString(),
  });

  return NextResponse.json({ ok: true });
}
