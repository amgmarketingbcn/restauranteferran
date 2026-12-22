# Restaurante Ferran

Web multilingüe del restaurante, migrada de TanStack Start a Astro con salida de servidor Node.js. El objetivo es conservar el diseño de Lovable: estructura, colores, tipografía, espaciado, animaciones e imágenes.

## Desarrollo local

Requiere Node.js 22 o superior.

```sh
npm ci
npm run dev
```

## Compilar y ejecutar

```sh
npm run build
npm run start
```

Astro usa el adaptador Node en modo standalone. SiteGround debe iniciar `npm run start` y proporcionar `PORT` según su configuración de aplicaciones Node.

## Variables de entorno

- `PUBLIC_SITE_ORIGIN`: origen canónico del sitio, por ejemplo `https://restauranteferran.com`.
- `DATABASE_URL`: cadena de conexión PostgreSQL privada del servidor.
- `DATABASE_SSL`: usa `true` si la instancia PostgreSQL exige TLS.

No guardes credenciales en el repositorio. La API de reservas valida la solicitud en el servidor y la guarda en PostgreSQL mediante Drizzle. Para preparar una base vacía, revisa primero las migraciones de `drizzle/siteground-migrations/`; no ejecutes migraciones contra una base con datos sin verificar su esquema. `drizzle/migrations/` conserva archivos históricos de Supabase y no se usa para SiteGround.

## Imágenes y fuentes

Las imágenes y las fuentes personalizadas no están incluidas en la exportación de Lovable. Coloca los originales en `public/images/` con los nombres indicados en [ASSETS.md](ASSETS.md).

## Rutas

El español usa rutas sin prefijo (`/`, `/carta`, `/menus`). Catalán, inglés y francés usan `/ca/`, `/en/` y `/fr/`. Las rutas antiguas y las equivalentes con `/es/` redirigen a sus URL canónicas.
# Email de reservas en SiteGround

La API guarda cada solicitud en PostgreSQL y envía un aviso temporal de validación a `laia.dinamic@gmail.com`. Para activar el envío, añade estas variables privadas en la configuración del proyecto Node.js de SiteGround:

- `SMTP_HOST`: opcional; por defecto `mail.restauranteferran.com`.
- `SMTP_PORT`: opcional; por defecto `465`.
- `SMTP_USER`: dirección del buzón de SiteGround autorizado para enviar, por ejemplo `info@restauranteferran.com`.
- `SMTP_PASS`: contraseña de ese buzón.
- `SMTP_FROM`: dirección remitente autorizada; si se omite, se usa `SMTP_USER`.
- `SMTP_SECURE`: opcional; por defecto `true` para SSL/TLS directo en el puerto 465.

No pongas la contraseña en el repositorio. Tras añadir las variables, vuelve a desplegar y envía una reserva de prueba para confirmar la entrega.

Para desplegar en SiteGround, configura el gestor de paquetes como `npm` y el comando de compilación como `run build`. El script `prebuild` aplica las migraciones de PostgreSQL cuando `DATABASE_URL` está configurada y, si terminan correctamente, npm ejecuta la compilación normal de Astro.

