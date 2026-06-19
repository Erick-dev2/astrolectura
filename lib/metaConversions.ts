import { PIXEL_ID } from "./pixel";

interface PurchaseEventParams {
  eventId: string;
  value: number;
  currency: string;
  clientIp?: string;
  userAgent?: string;
  fbp?: string;
  fbc?: string;
}

export async function sendPurchaseEvent(params: PurchaseEventParams) {
  const token = process.env.META_CAPI_TOKEN;
  if (!token) {
    console.warn("META_CAPI_TOKEN no configurado, se omite el evento de compra server-side");
    return;
  }

  const userData: Record<string, string> = {};
  if (params.clientIp) userData.client_ip_address = params.clientIp;
  if (params.userAgent) userData.client_user_agent = params.userAgent;
  if (params.fbp) userData.fbp = params.fbp;
  if (params.fbc) userData.fbc = params.fbc;

  try {
    const res = await fetch(
      `https://graph.facebook.com/v21.0/${PIXEL_ID}/events?access_token=${token}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          data: [
            {
              event_name: "Purchase",
              event_time: Math.floor(Date.now() / 1000),
              event_id: params.eventId,
              action_source: "website",
              user_data: userData,
              custom_data: { value: params.value, currency: params.currency },
            },
          ],
        }),
      }
    );
    const data = await res.json();
    if (!res.ok) {
      console.error("Error en Meta Conversions API:", data);
    } else {
      console.log("Evento Purchase enviado a Meta CAPI:", data);
    }
  } catch (err) {
    console.error("Error de red enviando evento a Meta Conversions API:", err);
  }
}
