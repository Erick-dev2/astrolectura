"use client";

import { useState } from "react";
import { PaymentElement, useStripe, useElements } from "@stripe/react-stripe-js";

interface Props {
  sessionId: string;
  precioMXN: number;
}

export function CheckoutForm({ sessionId, precioMXN }: Props) {
  const stripe = useStripe();
  const elements = useElements();
  const [error, setError] = useState("");
  const [processing, setProcessing] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!stripe || !elements) return;
    setProcessing(true);
    setError("");

    const { error } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}/resultado?token=${sessionId}`,
      },
    });

    if (error) {
      setError(error.message ?? "Error al procesar el pago. Inténtalo de nuevo.");
      setProcessing(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      <PaymentElement options={{ layout: "tabs" }} />

      {error && (
        <p style={{ fontSize: "13px", color: "#f87171", margin: 0 }}>{error}</p>
      )}

      <button
        type="submit"
        disabled={!stripe || processing}
        style={{
          background: (!stripe || processing) ? "rgba(201,168,76,0.4)" : "linear-gradient(135deg, #C9A84C 0%, #e8c96a 100%)",
          color: (!stripe || processing) ? "rgba(13,27,42,0.5)" : "#0D1B2A",
          fontWeight: 700,
          fontSize: "16px",
          padding: "14px",
          borderRadius: "9999px",
          border: "none",
          width: "100%",
          cursor: processing ? "not-allowed" : "pointer",
          transition: "all 0.2s",
        }}
      >
        {processing ? "Procesando pago..." : `Pagar $${precioMXN} MXN y revelar mi lectura`}
      </button>

      <p style={{ fontSize: "11px", color: "rgba(245,240,255,0.35)", textAlign: "center", margin: 0 }}>
        🔒 Pago seguro · Al continuar aceptas los{" "}
        <a href="/terminos" target="_blank" style={{ color: "#C9A84C" }}>
          términos y condiciones
        </a>
      </p>
    </form>
  );
}
