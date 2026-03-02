# 🏋️‍♂️ Enforcer - Guía de Desarrollo

¡Bienvenido a la guía de desarrollo de **Enforcer**! Esta es una aplicación multiplataforma diseñada para combinar la productividad y el fitness, obligando a los usuarios a completar rutinas de ejercicio verificadas por Inteligencia Artificial para desbloquear sus aplicaciones o tiempo de ocio.

---

## 🚀 Tecnologías Open Source Utilizadas

Este proyecto está construido enteramente con tecnologías modernas y de código abierto (Open Source) para garantizar que sea multiplataforma, rápido y accesible:

*   **⚛️ React 18+ & TypeScript:** Biblioteca principal para la construcción de la interfaz de usuario con tipado estricto para mayor seguridad.
*   **⚡ Vite:** Herramienta de construcción ultrarrápida para el entorno de desarrollo.
*   **🎨 Tailwind CSS:** Framework de CSS de utilidad para un diseño responsivo y "mobile-first".
*   **🧠 TensorFlow.js & MoveNet (`@tensorflow/tfjs`, `@tensorflow-models/pose-detection`):** Modelos de IA de código abierto que se ejecutan directamente en el navegador para la detección de poses y análisis de ejercicios en tiempo real.
*   **✨ Motion (Framer Motion):** Biblioteca para animaciones fluidas y transiciones de pantalla.
*   **🔣 Lucide React:** Colección de iconos SVG limpios y consistentes.

---

## 📂 Estructura del Proyecto

La arquitectura del proyecto está pensada para ser escalable y fácil de mantener:

```text
/
├── public/               # Recursos estáticos (imágenes, favicon, etc.)
├── src/
│   ├── components/       # Componentes de la interfaz de usuario
│   │   ├── AIVerification.tsx  # 🤖 Motor de IA para detección de poses y conteo
│   │   ├── App.tsx             # 📱 Enrutador principal y gestor de estado de pantallas
│   │   ├── BottomNav.tsx       # 🧭 Barra de navegación inferior
│   │   ├── CalendarScreen.tsx  # 📅 Calendario para planificación de rutinas
│   │   ├── CreateRoutine.tsx   # 📋 Biblioteca de ejercicios y creador de rutinas
│   │   ├── Dashboard.tsx       # 🏠 Pantalla principal con resumen del usuario
│   │   ├── LockScreen.tsx      # 🔒 Pantalla de bloqueo con PIN
│   │   ├── Profile.tsx         # 👤 Perfil de usuario y ajustes
│   │   ├── Register.tsx        # 📝 Registro de nuevos usuarios
│   │   ├── ScheduleBlock.tsx   # 🚫 Configuración de bloqueo de aplicaciones
│   │   └── Success.tsx         # 🎉 Pantalla de éxito post-entrenamiento
│   ├── index.css         # Estilos globales y configuración de Tailwind
│   └── main.tsx          # Punto de entrada de la aplicación React
├── package.json          # Dependencias y scripts del proyecto
├── tailwind.config.js    # Configuración del diseño (colores, fuentes)
├── tsconfig.json         # Configuración de TypeScript
└── README.md             # 📖 Esta guía
```

---

## 🛠️ Configuración y Desarrollo Local

Sigue estos pasos para levantar el entorno de desarrollo en tu máquina local:

1.  **Instalar dependencias:**
    ```bash
    npm install
    ```

2.  **Iniciar el servidor de desarrollo:**
    ```bash
    npm run dev
    ```
    *El servidor se iniciará (usualmente en el puerto 3000 o 5173). Abre la URL en tu navegador.*

3.  **Construir para producción:**
    ```bash
    npm run build
    ```

---

## 🧠 Arquitectura de la IA (Verificación de Ejercicios)

El corazón de la aplicación reside en `AIVerification.tsx`.
*   **Privacidad por diseño:** Todo el procesamiento de video se realiza **localmente en el dispositivo del usuario** utilizando WebGL a través de TensorFlow.js. Ningún video se envía a servidores externos.
*   **Modelo MoveNet:** Utilizamos la variante `SinglePose.Lightning` por su excelente equilibrio entre velocidad (FPS) y precisión en dispositivos móviles y webcams estándar.
*   **Feedback de Voz:** Se integra la `Web Speech API` nativa del navegador para dar indicaciones motivacionales y correcciones de postura en tiempo real sin depender de APIs de pago.

---

## 🔐 Sistema de Autenticación Local

Actualmente, la aplicación utiliza un sistema de registro y bloqueo basado en PIN que persiste en el `localStorage` del navegador.
*   **Flujo:** `App.tsx` verifica si existe un usuario registrado. Si no, muestra `Register.tsx`. Si existe, muestra `LockScreen.tsx` exigiendo el PIN.
*   *Nota para el futuro:* Para sincronización entre dispositivos, este sistema puede ser fácilmente migrado a un backend real (ej. Firebase Auth o Supabase).

---

## 🗺️ Hoja de Ruta (Roadmap) Sugerida

Si deseas seguir expandiendo la aplicación, aquí tienes algunas ideas:

1.  **🏋️ Ampliar la IA:** Agregar algoritmos matemáticos en `AIVerification.tsx` para detectar otros ejercicios además de las sentadillas (ej. flexiones, jumping jacks) calculando los ángulos de los codos y rodillas.
2.  **📊 Base de Datos Real:** Migrar el almacenamiento de `localStorage` a una base de datos en la nube (PostgreSQL, Firebase) para guardar el historial de entrenamientos.
3.  **📱 PWA Completa:** Configurar el archivo `manifest.json` y un Service Worker para que la aplicación pueda ser instalada nativamente en iOS y Android y funcione sin conexión.
4.  **🔌 APIs de Bloqueo Nativas:** Para que el bloqueo de aplicaciones sea 100% real en móviles, se requeriría empaquetar la app con React Native o Capacitor para acceder a los permisos de uso de aplicaciones del sistema operativo (Screen Time API en iOS, UsageStatsManager en Android).

---

¡Feliz código! 💻✨ Siéntete libre de modificar y adaptar esta arquitectura según las necesidades del producto.
