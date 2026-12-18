# Sumaq Natura

Sitio React 19 con Vite y npm. La portada está en `/` y Kafka Commerce en `/tienda`.

## Instalación

Usa Node 22 según `.node-version`. El archivo `.npmrc` del proyecto dirige
`@ecustodio123` a GitHub Packages y lee `GITHUB_TOKEN` del entorno de npm.
Usa un token clásico de GitHub con `read:packages` y acceso al paquete privado.
No lo incluyas en archivos del repositorio ni uses un prefijo `VITE_`.

Para instalar localmente desde zsh sin guardar el token en el historial, usa
el siguiente bloque si no tienes ya la variable exportada.

```zsh
(
  read -rs 'GITHUB_TOKEN?Token de lectura de GitHub Packages: '
  export GITHUB_TOKEN
  npm ci
)
```

## Cloudflare Pages

En el proyecto `sumaq-natura`, configura en **Settings → Variables and Secrets**
el entorno **Production** antes de lanzar un build de `main`.

- Guarda `GITHUB_TOKEN` como secreto cifrado. Pages ejecuta `npm clean-install`
  antes del comando de build. Definir el token dentro del comando llega tarde.
- Añade las cinco variables públicas indicadas a continuación.
- Usa `npm run build` como comando y `dist` como directorio de salida.
- Para previews de confianza, configura ese entorno por separado. Evita compartir
  secretos con ramas que puedan ejecutar código de terceros.

## Configuración pública

Copia `.env.example` a `.env.local` si aún no existe. En producción configura estos
cinco valores en el entorno de compilación antes de ejecutar `npm run build`.

| Variable | Valor |
| --- | --- |
| VITE_SUPABASE_URL | URL de proyecto de Kafka Core |
| VITE_SUPABASE_ANON_KEY | Clave publishable o anon de ese proyecto |
| VITE_STORE_ID | 18, identificador numérico de Sumaq Natura en Kafka Core |
| VITE_STORE_NAME | Sumaq Natura |
| VITE_WHATSAPP_PHONE | 51997686671 |

Los valores VITE_ son públicos. Nunca incluyas claves secretas ni service_role.
Vuelve a compilar si cambian. Sin conexión configurada la tienda muestra un acceso
a Contacto. Sin teléfono válido se omite el checkout por WhatsApp.

## Servir el sitio

Ejecuta `npm run dev` en desarrollo. Para validar la salida usa `npm run build`
y `npm run preview`. Publica el contenido de `dist/` en la raíz del dominio.
El build genera también `tienda/index.html` para servidores estáticos. Si el
hosting no resuelve índices de directorios o añade una barra final, configura
una reescritura interna de `/tienda` a `/tienda/index.html` con estado 200.
Comprueba la recarga directa y el regreso a `/#productos`.
