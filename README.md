# RIEMSA — página estática

Proyecto web en HTML, CSS y JavaScript sin pasos de compilación. La carpeta `assets/images` contiene las imágenes que usa el sitio, así que la página no depende de que un servidor externo entregue sus imágenes.

## Abrir en el computador

En PowerShell, ejecuta:

```powershell
cd "C:\Users\camilo\Desktop\proyectos y cositas\PROYECTO DEL COSO DE DIAMANTES"
py -m http.server 8000
```

Abre `http://localhost:8000` en el navegador. Para detener el servidor, vuelve a PowerShell y presiona `Ctrl+C`. Si `py` no existe, intenta `python -m http.server 8000`.

## Publicar en GitHub y Vercel

Sube la carpeta del proyecto completa al repositorio. En Vercel importa ese repositorio y deja el directorio raíz como `.`. No configures comando de compilación ni carpeta de salida: Vercel publicará `index.html` y sus archivos relativos tal cual.

## Imágenes

- `free-fire.jpg`: imagen servida por ImageKit, usada como arte promocional de Free Fire.
- `mobile-legends.webp`: ilustración de Mobile Legends publicada en [Arab Hardware](https://arabhardware.net/storage/uploads/2024-02/65bf817e23e4b.mobile-legends-bang-bang-logo-fight-2ia0z1qrfbimzsgi.jpgmain65bf817e323c4.webp).
- `pubg-reference.jpg`, `blood-strike.jpg`, `arena-breakout.jpg`, `honor-of-kings.jpg`, `delta-force.jpg` y `marvel-rivals.jpg`: recortes de las capturas de referencia entregadas para este proyecto.
- `weekly-lite-product.jpg`, `weekly-product.jpg` y `monthly-product.jpg`: recortes de las imágenes de tarjetas de Free Fire de las referencias entregadas.


## Nota

Los botones de recarga y consulta muestran una selección visual. Esta versión es estática, sin base de datos ni pasarela de pago; confirma disponibilidad y precio manualmente antes de cobrar.
