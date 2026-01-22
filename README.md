# 🍳 Generador de Recetas con IA

Una aplicación web moderna construida con Next.js 15 que utiliza Google Gemini para generar recetas creativas basadas en los ingredientes que tengas disponibles.

![Next.js](https://img.shields.io/badge/Next.js-15.5.9-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-19.2.3-61DAFB?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-3178C6?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1.18-38B2AC?style=for-the-badge&logo=tailwind-css)

## ✨ Características

- 🤖 **Generación de recetas con IA**: Utiliza Google Gemini para crear recetas personalizadas
- ⚡ **Streaming en tiempo real**: Ve la receta generándose mientras la IA escribe
- 🎨 **Diseño moderno**: Interfaz atractiva con paleta de colores cálidos (naranjas y verdes)
- 📱 **Responsive**: Funciona perfectamente en móvil, tablet y desktop
- 🎭 **Animaciones suaves**: Transiciones y efectos visuales para una mejor experiencia
- 📝 **Renderizado Markdown**: Las recetas se muestran con formato profesional
- ⚠️ **Manejo de errores**: Mensajes de error claros y útiles
- 🔄 **Estados de carga**: Indicadores visuales durante la generación

## 🛠️ Tecnologías

- **Framework**: Next.js 15.5.9 (App Router)
- **Lenguaje**: TypeScript 5.9.3
- **IA**: Google Gemini (via @ai-sdk/google)
- **UI**: React 19.2.3
- **Estilos**: Tailwind CSS 4.1.18
- **Iconos**: Lucide React
- **Markdown**: react-markdown

## 📋 Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:

- **Node.js** 18 o superior ([Descargar](https://nodejs.org/))
- **npm** o **yarn** (viene con Node.js)
- **API Key de Google AI Studio** ([Obtener aquí](https://makersuite.google.com/app/apikey))

## 🚀 Instalación

### Paso 1: Clonar el repositorio

```bash
git clone https://github.com/tu-usuario/recipe-ia.git
cd recipe-ia
```

### Paso 2: Instalar dependencias

```bash
npm install
```

### Paso 3: Configurar variables de entorno

Crea un archivo `.env.local` en la raíz del proyecto:

```bash
# Windows PowerShell
New-Item -Path .env.local -ItemType File

# Linux/Mac
touch .env.local
```

Abre el archivo `.env.local` y agrega tu API key de Google:

```env
GOOGLE_GEMINI_API_KEY=tu_api_key_aqui
```

**⚠️ Importante**: 
- Reemplaza `tu_api_key_aqui` con tu API key real de Google AI Studio
- No compartas este archivo ni lo subas a Git (ya está en `.gitignore`)
- Obtén tu API key en: https://makersuite.google.com/app/apikey

### Paso 4: Ejecutar el servidor de desarrollo

```bash
npm run dev
```

La aplicación estará disponible en: **http://localhost:3000**

## 📖 Uso

1. **Abre la aplicación** en tu navegador (http://localhost:3000)

2. **Ingresa tus ingredientes** en el campo de texto:
   ```
   pollo, tomates, cebolla, ajo, arroz, especias
   ```

3. **Haz clic en "Generar Receta"**

4. **Observa cómo se genera** la receta en tiempo real con:
   - Nombre de la receta
   - Lista de ingredientes con cantidades
   - Instrucciones paso a paso
   - Tiempos de preparación y cocción
   - Número de porciones

## 📁 Estructura del Proyecto

```
recipe-ia/
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.ts          # API Route Handler para Gemini
│   ├── layout.tsx                 # Layout principal de la aplicación
│   ├── page.tsx                   # Página principal (componente del generador)
│   └── globals.css                # Estilos globales con Tailwind
├── lib/
│   └── utils.ts                   # Utilidades (cn para className)
├── .env.local                     # Variables de entorno (NO subir a Git)
├── .gitignore                     # Archivos ignorados por Git
├── next.config.ts                 # Configuración de Next.js
├── package.json                   # Dependencias del proyecto
├── postcss.config.js              # Configuración de PostCSS
├── tailwind.config.ts             # Configuración de Tailwind CSS
└── tsconfig.json                  # Configuración de TypeScript
```

## 🎨 Características de Diseño

- **Paleta de colores cálidos**:
  - Naranjas: #F97316, #FB923C
  - Verdes: #22C55E, #4ADE80
- **Cards con sombras suaves** y bordes redondeados
- **Animaciones sutiles** en estados de carga
- **Diseño responsive** para todos los dispositivos
- **Tipografía clara** y legible

## 📜 Scripts Disponibles

```bash
# Desarrollo
npm run dev          # Inicia el servidor de desarrollo en http://localhost:3000

# Producción
npm run build        # Construye la aplicación para producción
npm run start        # Inicia el servidor de producción

# Calidad de código
npm run lint         # Ejecuta el linter para verificar el código
```

## 🔧 Configuración Avanzada

### Cambiar el modelo de IA

Edita `app/api/chat/route.ts` y cambia el modelo:

```typescript
const result = await streamText({
  model: google("gemini-3-flash-preview"), // Cambia aquí
  // ...
});
```

Modelos disponibles:
- `gemini-3-flash-preview` (recomendado)
- `gemini-2.5-flash`
- `gemini-2.0-flash`
- `gemini-1.5-pro`

### Personalizar el prompt del sistema

Edita la constante `systemPrompt` en `app/api/chat/route.ts` para cambiar cómo la IA genera las recetas.

## 🐛 Solución de Problemas

### Error: "API key no configurada"

**Solución**:
1. Verifica que el archivo `.env.local` existe en la raíz del proyecto
2. Verifica que la variable se llama exactamente `GOOGLE_GEMINI_API_KEY`
3. Reinicia el servidor después de crear/modificar `.env.local`

### Error: "Module not found: Package path ./react is not exported"

**Solución**:
```bash
npm install @ai-sdk/react
```

### Error: "models/gemini-X is not found"

**Solución**: Cambia el modelo en `app/api/chat/route.ts` a uno disponible:
- `gemini-3-flash-preview`
- `gemini-2.5-flash`
- `gemini-2.0-flash`

### Los estilos no se aplican

**Solución**:
1. Verifica que `tailwind.config.ts` existe
2. Verifica que `postcss.config.js` existe
3. Reinicia el servidor

### El texto no aparece en el textarea

**Solución**: Ya está corregido en el código actual. Si persiste, verifica que estás usando la versión más reciente del código.

## 🌐 Despliegue

### Vercel (Recomendado)

1. Conecta tu repositorio a [Vercel](https://vercel.com)
2. Agrega la variable de entorno `GOOGLE_GEMINI_API_KEY` en la configuración del proyecto
3. Vercel detectará Next.js automáticamente y desplegará la aplicación

### Otras plataformas

La aplicación puede desplegarse en cualquier plataforma que soporte Next.js:
- Netlify
- Railway
- Render
- AWS Amplify

**Importante**: No olvides configurar la variable de entorno `GOOGLE_GEMINI_API_KEY` en tu plataforma de despliegue.

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📝 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 🙏 Agradecimientos

- [Next.js](https://nextjs.org/) - Framework React
- [Vercel AI SDK](https://sdk.vercel.ai/) - SDK para integración con IA
- [Google Gemini](https://ai.google.dev/) - Modelo de IA
- [Tailwind CSS](https://tailwindcss.com/) - Framework CSS
- [Lucide Icons](https://lucide.dev/) - Iconos

## 📞 Soporte

Si tienes problemas o preguntas:

1. Revisa la sección de [Solución de Problemas](#-solución-de-problemas)
2. Abre un [Issue](https://github.com/tu-usuario/recipe-ia/issues) en GitHub
3. Revisa la [documentación de Next.js](https://nextjs.org/docs)
4. Revisa la [documentación de Vercel AI SDK](https://sdk.vercel.ai/docs)

---

⭐ Si te gustó este proyecto, ¡dale una estrella en GitHub!
