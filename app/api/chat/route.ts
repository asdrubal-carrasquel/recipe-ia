import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { streamText, convertToModelMessages } from "ai";

const google = createGoogleGenerativeAI({
  apiKey: process.env.GOOGLE_GEMINI_API_KEY,
});

const systemPrompt = `Eres un Chef Creativo experto en cocina. Tu misión es crear recetas deliciosas y creativas usando los ingredientes que el usuario te proporcione.

Instrucciones:
- Crea recetas detalladas, paso a paso
- Incluye tiempos de preparación y cocción
- Sugiere porciones aproximadas
- Sé creativo pero práctico
- Usa un tono amigable y entusiasta
- Si faltan ingredientes esenciales, sugiere alternativas
- Formatea la receta en Markdown con títulos, listas y secciones claras

Formato de respuesta:
# Nombre de la Receta

## Ingredientes
- Lista de ingredientes con cantidades

## Instrucciones
1. Paso a paso detallado

## Tiempo
- Preparación: X minutos
- Cocción: X minutos
- Total: X minutos

## Porciones
X porciones`;

export async function POST(req: Request) {
  try {
    // Debug: Verificar variables de entorno
    console.log("Variables de entorno disponibles:", {
      hasApiKey: !!process.env.GOOGLE_GEMINI_API_KEY,
      apiKeyLength: process.env.GOOGLE_GEMINI_API_KEY?.length || 0,
      apiKeyPrefix: process.env.GOOGLE_GEMINI_API_KEY?.substring(0, 10) || "N/A",
    });

    // Validar API key
    if (!process.env.GOOGLE_GEMINI_API_KEY) {
      console.error("ERROR: GOOGLE_GEMINI_API_KEY no está definida");
      return new Response(
        JSON.stringify({ error: "API key no configurada" }),
        {
          status: 500,
          headers: { "Content-Type": "application/json" },
        }
      );
    }

    // Validar request body
    const body = await req.json();
    if (!body || !body.messages || !Array.isArray(body.messages)) {
      return new Response(
        JSON.stringify({ error: "Formato de mensaje inválido" }),
        {
          status: 400,
          headers: { "Content-Type": "application/json" },
        }
      );
    }

    const { messages } = body;

    // Validar que haya al menos un mensaje
    if (messages.length === 0) {
      return new Response(
        JSON.stringify({ error: "Debe proporcionar al menos un mensaje" }),
        {
          status: 400,
          headers: { "Content-Type": "application/json" },
        }
      );
    }

    // Convertir mensajes UI a ModelMessages para el modelo
    console.log("Mensajes recibidos:", JSON.stringify(messages, null, 2));
    const modelMessages = await convertToModelMessages(messages);
    console.log("Mensajes convertidos:", modelMessages.length, "mensajes");

    const result = await streamText({
      model: google("gemini-3-flash-preview"),
      system: systemPrompt,
      messages: modelMessages,
    });

    // Convert to UI message stream response for useChat compatibility
    return result.toUIMessageStreamResponse();
  } catch (error) {
    console.error("Error en la API:", error);
    
    // Manejar diferentes tipos de errores
    if (error instanceof Error) {
      return new Response(
        JSON.stringify({ 
          error: "Error al procesar la solicitud",
          details: error.message 
        }),
        {
          status: 500,
          headers: { "Content-Type": "application/json" },
        }
      );
    }

    return new Response(
      JSON.stringify({ error: "Error desconocido al procesar la solicitud" }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
}
