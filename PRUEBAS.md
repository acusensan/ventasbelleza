# Pruebas y validación - Ventas Belleza 6.5.0

Fecha: 2026-11-13

## Evidencia automatizada realizada
- JavaScript extraído y validado con `node --check`: aprobado.
- Un solo bloque `<script>` y un solo bloque `<style>`: aprobado.
- Referencias externas `src`/`href` HTTP en HTML estático: ninguna.
- IDs HTML duplicados: ninguno encontrado.
- Uso de `prompt()` o `confirm()`: ninguno encontrado.
- Presencia de claves legadas `vb_glass_v4` y `vbv3`: comprobada.
- Presencia de `totalCents` y versión separada de respaldo: comprobada.
- Pruebas unitarias de cálculo, migración de dinero, búsqueda normalizada y fecha local: aprobadas, ver `RESULTADOS-PRUEBAS.txt`.

- Pestaña Pagados y función de renderizado: comprobadas.
- Filtro de pagados usa saldo derivado igual a cero: comprobado.

- Visor de imagen, cierre con Escape y devolución de foco: comprobados por inspección.
- Reemplazo de una foto conserva las demás y requiere **Actualizar venta**: comprobado por inspección.
- Menú de tres puntos contiene acciones secundarias y se cierra al seleccionar o tocar fuera: comprobado por inspección.
- Resumen inferior del formulario: eliminado.
- Glass design no introduce dependencias externas y respeta movimiento reducido.

- Menú abierto eleva la tarjeta mediante `:has()` y usa `z-index: 1000`: comprobado.
- Resumen general existe únicamente en `summaryView`: comprobado.
- Selector visual mantiene un `input type=file` nativo y accesible mediante etiqueta: comprobado.
- Navegación de seis pestañas y acciones rápidas: comprobadas.

- Cierre exterior usa `pointerdown` en fase de captura: comprobado.
- Escape cierra los menús abiertos: comprobado.
- Respaldo reside dentro de `settingsPanel` en Resumen: comprobado.
- `searchPanel` usa `details/summary`: comprobado.
- Estado renderiza adeudos y pagados juntos: comprobado.
- Referencias antiguas a `debtsView`, `paidView`, `backupView` y `toggleFilters`: ninguna.

- Breakpoints 760, 430 y 350 px, más tableta 761–1024 px: comprobados.
- Formularios, filtros y botones no dependen de anchos fijos: comprobado.
- Navegación usa `minmax(0,1fr)` y área segura: comprobado.
- Menú móvil usa panel fijo inferior dentro del viewport: comprobado.
- Diálogos usan `100dvh`: comprobado.
- Validación real en dispositivos físicos sigue recomendada.

## Validación por inspección de código
| Flujo | Resultado | Método |
|---|---|---|
|Sin internet y sin dependencias|Aprobado por inspección|No hay CDN, scripts, estilos, fuentes ni imágenes remotas obligatorias|
|Sin registros|Aprobado por inspección|IndexedDB vacío produce panel en cero y estados vacíos|
|Leer `vb_glass_v4` y `vbv3`|Aprobado por inspección|Migrador recorre ambas claves|
|No borrar claves legadas|Aprobado por inspección|No existe `removeItem`|
|Migrar decimales|Aprobado automatizado|Redondeo a centavos verificado|
|Migrar Base64|Aprobado por inspección|Data URL se convierte a blob por foto|
|Venta sin pago, parcial y pagada|Aprobado automatizado para reglas|Estados derivados verificados|
|Rechazar pago excesivo|Aprobado por inspección|Validación contra saldo restante|
|Varios pagos|Aprobado automatizado|Suma íntegra en centavos|
|Editar sin cambiar original antes de guardar|Aprobado por inspección|Copia en formulario y escritura transaccional|
|Cancelar edición|Aprobado por inspección|`resetForm()` no persiste|
|Eliminar venta y pagos|Aprobado por inspección|Confirmación y transacción de venta/fotos|
|Fotos individuales|Aprobado por inspección|Procesamiento secuencial, vista previa y retiro individual|
|Búsqueda por acentos y espacios|Aprobado automatizado|Normalización NFD y espacios|
|Rango de fechas inválido|Aprobado por inspección|Mensaje persistente y lista no renderizada|
|Panel contra registros|Aprobado automatizado para aritmética|Totales derivados de ventas y pagos|
|Respaldo completo|Aprobado por inspección|Incluye metadatos, ventas, pagos, clientes, notas y fotos|
|Respaldo 5.2|Aprobado por inspección|Reconoce objeto o arreglo y decimales|
|Rechazar archivo malformado|Aprobado por inspección|Parseo y validación antes de reemplazar|
|Rechazar IDs duplicados|Aprobado por inspección|Sets de ventas, pagos y fotos|
|Doble envío rápido|Aprobado por inspección|Bandera `busy` y botón deshabilitado|
|Error de cuota|Aprobado por inspección|Captura error, conserva formulario y muestra mensaje|
|Fechas sin cambio de día|Aprobado automatizado/inspección|Cadena local y creación a mediodía|
|WhatsApp independiente|Aprobado por inspección|Solo enlace opcional; no participa en persistencia|

## Pruebas manuales no ejecutadas en este entorno
No se afirma que las siguientes pruebas se hayan ejecutado físicamente. Deben realizarse en el dispositivo final:
- Cámara real, EXIF y reemplazo de fotos de distintos fabricantes.
- Cuota real del navegador y simulación de disco lleno.
- Restauración completa con archivos reales grandes.
- Recarga y persistencia en Edge, Chrome y Firefox instalados en el dispositivo.
- Anchos 320, 375, 768, 1024 y 1440 CSS px.
- Navegación completa solo con teclado y lector de pantalla.
- Modo `prefers-reduced-motion` del sistema.
- Apertura de teléfono y WhatsApp.
- Consola del navegador durante todos los flujos.

## Lista de aceptación manual recomendada
1. Copia el HTML a su carpeta definitiva.
2. Conserva 5.2 y crea un respaldo 5.2.
3. Abre 6.5.0 y compara número de ventas, totales y fotos.
4. Crea una venta de prueba de $200.00 con pago inicial de $75.00; debe mostrar $125.00 pendiente.
5. Registra $50.25 y luego $74.75; debe quedar en $0.00.
6. Crea un respaldo 6.5.0, cierra, abre y restaura en un perfil de prueba.
7. Comprueba la vista a 320 px y el teclado antes de usarla como archivo principal.
