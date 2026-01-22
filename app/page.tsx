"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import ReactMarkdown from "react-markdown";
import { ChefHat, Loader2, AlertCircle, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

export default function Home() {
  const { messages, sendMessage, status, error } = useChat({
    transport: new DefaultChatTransport({
      api: "/api/chat",
    }),
  });

  // Debug: Log de todos los mensajes
  console.log("Todos los mensajes:", messages);
  console.log("Número de mensajes:", messages.length);

  const lastMessage = messages[messages.length - 1];
  
  // Debug: Ver estructura del mensaje
  if (lastMessage) {
    console.log("Último mensaje:", lastMessage);
    console.log("Keys del mensaje:", Object.keys(lastMessage));
  }
  
  // En AI SDK v6, el contenido puede estar en diferentes propiedades
  // Intentar acceder al contenido de diferentes formas
  let messageContent = '';
  if (lastMessage) {
    // Primero intentar 'text' directamente
    if ('text' in lastMessage && typeof (lastMessage as any).text === 'string') {
      messageContent = (lastMessage as any).text;
    } 
    // Luego intentar 'parts' (estructura más común en AI SDK v6)
    else if ('parts' in lastMessage && Array.isArray((lastMessage as any).parts)) {
      const parts = (lastMessage as any).parts;
      // Buscar todas las partes de tipo 'text' y concatenarlas
      const textParts = parts
        .filter((part: any) => part.type === 'text' || typeof part === 'string')
        .map((part: any) => part.text || part);
      messageContent = textParts.join('');
    }
    // Intentar 'content' como string
    else if ('content' in lastMessage && typeof (lastMessage as any).content === 'string') {
      messageContent = (lastMessage as any).content;
    }
    // Intentar 'content' como array
    else if ('content' in lastMessage && Array.isArray((lastMessage as any).content)) {
      const content = (lastMessage as any).content;
      const textParts = content
        .filter((part: any) => part.type === 'text' || typeof part === 'string')
        .map((part: any) => part.text || part);
      messageContent = textParts.join('');
    }
  }
  
  // Mostrar receta si hay contenido, incluso si está en proceso de streaming
  const hasRecipe = lastMessage?.role === "assistant" && messageContent && messageContent.trim().length > 0;
  
  // También mostrar si hay un mensaje del asistente aunque esté vacío (puede estar cargando)
  const hasAssistantMessage = lastMessage?.role === "assistant";

  // Estado local para el input
  const [localInput, setLocalInput] = useState("");

  // Handler para el textarea
  const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setLocalInput(e.target.value);
  };

  const isLoading = status === "streaming" || status === "submitted";

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-green-50">
      <div className="container mx-auto px-4 py-8 md:py-12 max-w-4xl">
        {/* Header Component */}
        <header className="text-center mb-8 md:mb-12 animate-fade-in">
          <div className="inline-flex items-center justify-center mb-4">
            <ChefHat className="w-12 h-12 md:w-16 md:h-16 text-orange-500 animate-bounce-slow" />
            <Sparkles className="w-8 h-8 md:w-10 md:h-10 text-green-500 ml-2 animate-pulse" />
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-green-500 mb-4">
            Generador de Recetas con IA
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            Describe los ingredientes que tienes disponibles y nuestro chef de IA creará una receta deliciosa para ti
          </p>
        </header>

        {/* Ingredients Input Form */}
        <form 
          onSubmit={async (e) => {
            e.preventDefault();
            const inputValue = localInput.trim();
            if (inputValue && !isLoading) {
              try {
                await sendMessage({
                  text: inputValue,
                });
                setLocalInput(""); // Limpiar el input después de enviar
              } catch (err) {
                console.error("Error al enviar mensaje:", err);
              }
            }
          }} 
          className="mb-8 animate-fade-in-up"
        >
          <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 border border-orange-100 transition-all duration-300 hover:shadow-xl">
            <label htmlFor="ingredients" className="block text-sm font-semibold text-gray-700 mb-3">
              Ingredientes Disponibles
            </label>
            <textarea
              id="ingredients"
              value={localInput}
              onChange={handleTextareaChange}
              placeholder="Ejemplo: pollo, tomates, cebolla, ajo, arroz, especias..."
              disabled={isLoading}
              rows={4}
              className={cn(
                "w-full px-4 py-3 md:py-4 rounded-xl border-2 transition-all duration-300",
                "focus:outline-none focus:ring-4 focus:ring-orange-200 focus:border-orange-400",
                "disabled:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-60",
                "text-gray-800 placeholder-gray-400 resize-none",
                "border-orange-200 hover:border-orange-300"
              )}
            />
            
            {/* Generate Button */}
            <button
              type="submit"
              disabled={isLoading || !localInput?.trim()}
              className={cn(
                "w-full mt-4 md:mt-6 px-6 py-3 md:py-4 rounded-xl font-semibold text-white",
                "bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700",
                "disabled:opacity-50 disabled:cursor-not-allowed",
                "transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98]",
                "shadow-lg hover:shadow-xl flex items-center justify-center gap-2",
                "focus:outline-none focus:ring-4 focus:ring-orange-300"
              )}
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Generando receta...</span>
                </>
              ) : (
                <>
                  <ChefHat className="w-5 h-5" />
                  <span>Generar Receta</span>
                </>
              )}
            </button>
          </div>
        </form>

        {/* Error States */}
        {error && (
          <div className="mb-8 animate-fade-in">
            <div className="bg-red-50 border-2 border-red-200 rounded-xl p-4 md:p-6 flex items-start gap-3 shadow-md">
              <AlertCircle className="w-5 h-5 md:w-6 md:h-6 text-red-500 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <h3 className="font-semibold text-red-800 mb-1">Error al generar la receta</h3>
                <p className="text-sm md:text-base text-red-700">
                  {error.message || "Ocurrió un error inesperado. Por favor, intenta nuevamente."}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Loading States - Skeleton */}
        {isLoading && !hasRecipe && (
          <div className="mb-8 animate-fade-in">
            <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 border border-green-100">
              <div className="space-y-4">
                <div className="h-8 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 rounded-lg animate-pulse w-3/4"></div>
                <div className="h-4 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 rounded-lg animate-pulse"></div>
                <div className="h-4 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 rounded-lg animate-pulse w-5/6"></div>
                <div className="mt-6 space-y-2">
                  <div className="h-4 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 rounded-lg animate-pulse"></div>
                  <div className="h-4 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 rounded-lg animate-pulse w-4/5"></div>
                  <div className="h-4 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 rounded-lg animate-pulse w-3/4"></div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Recipe Container */}
        {hasAssistantMessage && (
          <div className="animate-fade-in-up">
            <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 border border-green-100 overflow-hidden">
              <div className="flex items-center gap-2 mb-6 pb-4 border-b border-green-100">
                <ChefHat className="w-6 h-6 md:w-7 md:h-7 text-green-500" />
                <h2 className="text-xl md:text-2xl font-bold text-gray-800">Tu Receta</h2>
              </div>
              
              {/* React Markdown Integration */}
              {messageContent ? (
                <div className="prose prose-lg max-w-none prose-headings:text-gray-800 prose-headings:font-bold prose-h1:text-3xl md:prose-h1:text-4xl prose-h1:text-orange-600 prose-h1:mb-4 prose-h2:text-2xl md:prose-h2:text-3xl prose-h2:text-green-600 prose-h2:mt-8 prose-h2:mb-4 prose-p:text-gray-700 prose-p:leading-relaxed prose-ul:text-gray-700 prose-ol:text-gray-700 prose-li:text-gray-700 prose-strong:text-gray-900 prose-strong:font-semibold prose-code:text-orange-600 prose-code:bg-orange-50 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-pre:bg-gray-50 prose-pre:border prose-pre:border-gray-200">
                  <ReactMarkdown>{messageContent}</ReactMarkdown>
                </div>
              ) : (
                <div className="text-gray-500 italic">
                  Generando receta...
                </div>
              )}
            </div>
          </div>
        )}

        {/* Empty State */}
        {!hasRecipe && !isLoading && !error && (
          <div className="text-center py-12 md:py-16 animate-fade-in">
            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 md:p-12 border-2 border-dashed border-orange-200">
              <ChefHat className="w-16 h-16 md:w-20 md:h-20 text-orange-300 mx-auto mb-4" />
              <p className="text-gray-500 text-lg md:text-xl">
                Ingresa tus ingredientes arriba para comenzar
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
