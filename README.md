# Ventas Belleza 6.5.0

Aplicación personal, local y sin conexión para registrar ventas de productos de belleza, abonos, saldos, clientes, notas, fechas y fotos.

## Inicio rápido
1. Mantén `ventas-belleza-v6.5.0.html` en una carpeta estable.
2. Ábrelo con una versión moderna de Microsoft Edge, Google Chrome o Firefox.
3. La primera apertura migra automáticamente datos encontrados en `vb_glass_v4` o `vbv3`.
4. No borres ni muevas la versión anterior hasta revisar las ventas y crear un respaldo.

## Versión y arquitectura
- Aplicación: **6.5.0**
- Esquema de datos: **2**
- Formato de respaldo: **2**
- Base local: `ventas_belleza_db`
- Almacenes: `sales`, `photos`, `meta`, `safety`
- Dependencias externas: ninguna
- Límite: 12 fotos por venta, 20 MB por archivo de entrada, dimensión máxima 1280 px, objetivo aproximado de 900 KB por foto.

## Auditoría de la versión 5.2

### Formato y comportamiento encontrados
- Almacenamiento principal: un arreglo JSON completo en `localStorage` bajo `vb_glass_v4`; lectura alternativa de `vbv3`.
- Venta guardada: `id`, `cliente`, `tel`, `total`, `recibido`, `pendiente`, `estado`, `fecha`, `notas`, `fotos`.
- Respaldo: `{ app, version, exportedAt, sales }` o un arreglo directo al importar.
- Dinero: números decimales de JavaScript; `pendiente = total - recibido`.
- Fotos: arreglos de Data URL Base64 JPEG dentro de cada venta; 720 px y calidad 0.58; máximo anunciado de 30.
- Abonos: aumentan `recibido`, pero no crean movimientos individuales.
- Estado: conservado como texto y también recalculado parcialmente, con posibilidad de contradicción.
- Fechas: `new Date().toISOString().slice(0,10)` para el día actual, susceptible a cambio de día por UTC.
- Renderizado: reconstrucción total de panel, ventas y adeudos después de cada persistencia.
- Interacciones críticas: `prompt()` y `confirm()`.

### Riesgos principales
1. Fotos Base64 y ventas comparten una cuota pequeña de `localStorage`; una foto puede impedir todo guardado posterior.
2. `persist()` modifica memoria antes de confirmar almacenamiento; un fallo puede dejar la interfaz y los datos persistidos desalineados.
3. La carga elimina `vbv3` después de guardar, sin validación detallada de registros y fotos.
4. Un fallo en una sola foto dentro de `Promise.all()` descarta todo el grupo seleccionado.
5. Decimales binarios pueden acumular diferencias en abonos repetidos.
6. Importación valida únicamente que haya un arreglo; no valida IDs duplicados, tipos, montos o fotos.
7. Una importación o borrado incorrectos pueden reemplazar todos los datos con una sola confirmación nativa.
8. El estado manual puede contradecir el saldo.
9. Búsqueda no tolera acentos y no informa conteo o filtros activos.
10. Menús y confirmaciones tienen gestión de foco limitada.
11. `renderAll()` vuelve a crear listas completas incluso cuando cambia una sola venta.
12. Funciones amplias: `submitSale`, `renderSales`, `buildSaleMenu`, `importData` y `persist` mezclan reglas, almacenamiento y vista.
13. Nombres y versión mezclan `v4`, `v3` y visible `5.2`.
14. “Datos” y “archivo JSON” son términos poco claros para la usuaria normal.
15. WhatsApp requiere conexión, aunque el guardado local no depende de él.

## Inventario y lista formal de preservación

| # | Función de 5.2 | Resultado en 6.5.0 |
|---|---|---|
|1|Interfaz en español|Preservada|
|2|Diseño compacto móvil|Preservado y reforzado a 320 px|
|3|Panel de tres valores|Mejorado a cuatro valores más conteos|
|4|Crear ventas|Preservado|
|5|Editar y eliminar ventas|Preservado con confirmaciones accesibles|
|6|Nombre y teléfono|Preservado|
|7|Total y recibido|Preservado; recibido se deriva del historial|
|8|Saldo automático|Preservado con centavos enteros|
|9|Estados pagado/parcial/pendiente|Preservados y calculados automáticamente|
|10|Fecha de venta|Preservada con fecha local|
|11|Notas|Preservadas|
|12|Varias fotos|Preservado; límite seguro de 12|
|13|Captura con cámara|Preservada mediante `capture="environment"`|
|14|Compresión automática|Mejorada a 1280 px y ajuste gradual|
|15|Historial de ventas|Preservado|
|16|Búsqueda de cliente|Mejorada, tolerante a mayúsculas, acentos y espacios|
|17|Filtros desde/hasta|Preservados con validación|
|18|Vista de adeudos|Mejorada con saldo combinado y número de ventas|
|19|Abono parcial|Mejorado con registro individual|
|20|Marcar pagado|Preservado como pago exacto restante|
|21|Enlace telefónico|Preservado|
|22|WhatsApp y recordatorio|Preservados como acciones opcionales que pueden requerir internet|
|23|Exportar respaldo|Mejorado con pagos, fotos, versiones y ajustes|
|24|Importar respaldo|Mejorado con validación y copia automática previa|
|25|Borrar todos los datos|Preservado en zona separada con palabra BORRAR|
|26|Persistencia local|Migrada a IndexedDB|
|27|Navegación inferior|Preservada; “Datos” cambia a “Respaldo”|
|28|Movimiento reducido|Preservado|
|29|Indicadores de foco|Preservados y reforzados|

## Cambios deliberados y compatibilidad
- **Versión 6.5.0:** cambio mayor porque el esquema persistente y el modelo de pagos cambian. La interfaz sigue siendo compatible con el uso anterior.
- **Estado manual retirado:** se reemplaza por `total - suma de abonos`. Evita contradicciones. Los textos antiguos se aceptan, pero no gobiernan el resultado.
- **30 fotos reducido a 12:** 30 fotos por venta elevan el riesgo de cuota, respaldos muy grandes y lentitud. Se conservan todas las fotos antiguas durante migración, aunque una venta legada supere 12; el límite aplica a selección nueva.
- **`localStorage` reemplazado:** IndexedDB admite blobs y transacciones. `vb_glass_v4` y `vbv3` se leen, se copian internamente y no se eliminan automáticamente.
- **Pago recibido antiguo:** se convierte en un movimiento “Pago anterior migrado”. El total cobrado permanece igual.
- **Respaldos 5.2:** se aceptan objetos con `sales`, `app`, `version`, `exportedAt`, decimales y fotos Base64, además de arreglos directos.

## Nueva pestaña Pagados
- La navegación incluye **Pagados** entre **Adeudos** y **Respaldo**.
- Muestra únicamente ventas cuyo saldo calculado es exactamente cero.
- El resumen indica la cantidad de ventas pagadas y su valor total.
- Las tarjetas conservan fotos, notas, historial de pagos, edición, contacto y eliminación.
- La vista se actualiza inmediatamente al registrar, corregir o eliminar un abono.

## Cambios visuales y de tarjetas en 6.5.0
- Las fotos se pueden ampliar y reemplazar desde un visor.
- Las acciones secundarias están dentro de un menú de tres puntos para reducir saturación.
- Las acciones de cobro permanecen visibles.
- Se eliminó el resumen inferior repetido del formulario.
- Tarjetas, navegación, menús y diálogos usan vidrio translúcido y desenfoque local, sin recursos externos.
- Las animaciones se desactivan automáticamente cuando el dispositivo solicita movimiento reducido.

## Interfaz 6.5.0
- **Resumen** es la pantalla inicial y contiene los indicadores generales.
- **Nueva** queda dedicada exclusivamente al formulario.
- El menú de tres puntos se muestra sobre las tarjetas adyacentes.
- El selector de fotos usa una superficie visual con cámara, texto explicativo y botón Elegir.

## Navegación 6.5.0
- Cuatro pestañas: Resumen, Nueva, Ventas y Estado.
- Configuración y respaldo está plegado dentro de Resumen.
- Estado reúne Clientes con adeudo y Ventas pagadas en paneles plegables.
- Buscar y filtrar puede mantenerse cerrado para despejar la lista.

## Optimización móvil 6.5.0
- Objetivo mínimo: 320 CSS px sin desplazamiento horizontal.
- Campos a una columna por debajo de 430 px.
- Navegación de cuatro pestañas compacta y compatible con áreas seguras.
- Menú de acciones presentado como panel inferior en móviles.
- Modales usan `dvh` para no quedar ocultos por las barras del navegador.
- Los controles mantienen objetivos táctiles de aproximadamente 44 px o más.

## Decisiones técnicas
- Centavos enteros para totales y pagos.
- Estado y saldo derivados, nunca almacenados como autoridad.
- Transacciones IndexedDB para venta y fotos.
- Fotos nuevas como blobs JPEG separados.
- Fechas de calendario `AAAA-MM-DD`; timestamps ISO separados.
- Seguridad de restauración: validación completa antes de reemplazo y copia interna previa.
- Contenido del usuario escapado antes de insertarse en plantillas HTML.
- Sin frameworks, fuentes externas, CDN, telemetría ni red obligatoria.

## Limitaciones conocidas
- Abrir el mismo archivo desde otra carpeta o navegador puede crear un origen de almacenamiento distinto; por eso debe mantenerse en una carpeta estable.
- Los límites y persistencia de IndexedDB dependen del navegador, espacio libre, modo privado y políticas del dispositivo.
- La orientación fotográfica depende de cómo el navegador decodifique EXIF; navegadores modernos suelen corregirla al dibujar en canvas.
- Una copia interna de seguridad no sustituye un archivo de respaldo externo si el dispositivo falla o se borra el almacenamiento del navegador.
- WhatsApp requiere conexión y una instalación o navegador compatible.
- No se ejecutaron pruebas manuales reales en cinco tamaños de pantalla ni con lectores de pantalla en este entorno; ver `PRUEBAS.md`.

## Mensaje de commit sugerido
`feat!: publica Ventas Belleza 6.5.0 con IndexedDB, centavos, historial de pagos y restauración validada`

## Nota de publicación
Ventas Belleza 6.5.0 protege mejor la información al separar las fotos, usar cálculos exactos en centavos y conservar un historial de abonos. Migra automáticamente datos 5.2 sin borrar las claves anteriores y mantiene compatibilidad con respaldos previos.
