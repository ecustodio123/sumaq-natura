# Sumaq Natura

Sitio React 19 con Vite y npm. La portada está en `/` y Kafka Commerce en `/tienda`.

## Instalación

Usa Node 22 según `.node-version`. El archivo `.npmrc` del proyecto dirige el scope
`@ecustodio123` a GitHub Packages. Si ya tienes acceso en tu configuración de usuario,
consérvalo. Comprueba el acceso con `npm view @ecustodio123/kafka-commerce version`.

En CI, guarda `GITHUB_TOKEN` como secreto de instalación con lectura de paquetes
(`read:packages`) y acceso al paquete privado. Configura el siguiente valor literal
en el archivo de usuario `~/.npmrc` del entorno de compilación antes de instalar.
En un agente limpio puedes ejecutar este bloque como comando de instalación.

```sh
printf '%s\n' '//npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}' >> "$HOME/.npmrc"
npm ci
```

Nunca uses un prefijo VITE_ para el token. Si la plataforma instala dependencias
automáticamente, configura su paso de instalación para que incluya la autenticación.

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
