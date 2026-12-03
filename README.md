# Ventas Belleza 6.5.4

Aplicación personal, local y sin conexión para registrar ventas de productos de belleza, abonos, saldos, clientes, notas, fechas y fotos.

## Inicio rápido

1. Mantén `index.html` en una carpeta estable del dispositivo.
2. Ábrelo con una versión moderna de Microsoft Edge, Google Chrome, Brave o Firefox.
3. La primera apertura puede migrar automáticamente datos encontrados en `vb_glass_v4` o `vbv3`.
4. No borres ni muevas la versión anterior hasta revisar las ventas y crear un respaldo.

## Versión y arquitectura

- **Aplicación:** 6.5.4
- **Esquema de datos:** 2
- **Formato de respaldo:** 2
- **Base local:** `ventasBelleza_v654_mobilefix`
- **Almacenes:** `sales`, `photos`, `meta`, `safety`
- **Dependencias externas:** ninguna
- **Almacenamiento:** IndexedDB
- **Límite de fotos:** 12 por venta
- **Tamaño máximo por archivo de entrada:** 20 MB
- **Dimensión máxima:** 1280 px
- **Objetivo aproximado:** 900 KB por foto

## Funciones principales

- Crear, editar y eliminar ventas.
- Registrar, corregir y eliminar abonos individuales.
- Marcar una venta como pagada.
- Calcular automáticamente total cobrado y saldo pendiente.
- Consultar clientes con adeudo.
- Consultar ventas completamente pagadas.
- Buscar clientes sin depender de mayúsculas o acentos.
- Filtrar ventas por fecha.
- Guardar y mostrar fotografías de productos.
- Capturar fotos con la cámara del dispositivo.
- Crear y restaurar respaldos JSON.
- Migrar información de versiones anteriores.

## Rendimiento móvil en 6.5.4

- Los efectos costosos de `backdrop-filter` se desactivan en pantallas de hasta 760 CSS px.
- El Resumen es la única sección renderizada durante el inicio.
- La lista de ventas se renderiza al abrir **Ventas**.
- Los adeudos y las ventas pagadas se renderizan al abrir **Estado**.
- Las fotos no se leen durante el inicio general.
- Las URL temporales de fotografías se liberan al reconstruir listas o cerrar la página.
- IndexedDB dispone de un tiempo máximo de inicialización de aproximadamente ocho segundos.
- La interfaz informa cuando el almacenamiento local no está disponible.
- El diseño admite pantallas desde 320 CSS px sin desplazamiento horizontal esperado.

## Auditoría de la versión 5.2

### Formato y comportamiento encontrados

- Almacenamiento principal: arreglo JSON completo en `localStorage` bajo `vb_glass_v4`, con lectura alternativa de `vbv3`.
- Venta guardada: `id`, `cliente`, `tel`, `total`, `recibido`, `pendiente`, `estado`, `fecha`, `notas` y `fotos`.
- Respaldo: `{ app, version, exportedAt, sales }` o un arreglo directo al importar.
- Dinero: números decimales de JavaScript; `pendiente = total - recibido`.
- Fotos: Data URL Base64 JPEG dentro de cada venta, con 720 px, calidad 0.58 y máximo anunciado de 30.
- Abonos: aumentaban `recibido`, pero no generaban movimientos individuales.
- Estado: se conservaba como texto y también se recalculaba parcialmente, con posibilidad de contradicción.
- Fechas: `new Date().toISOString().slice(0,10)`, susceptible a cambios de día por UTC.
- Renderizado: reconstrucción completa de panel, ventas y adeudos después de cada persistencia.
- Interacciones críticas: `prompt()` y `confirm()`.

### Riesgos principales corregidos

- Las fotos Base64 y las ventas ya no comparten la cuota reducida de `localStorage`.
- Los guardados usan transacciones IndexedDB.
- La migración no elimina automáticamente `vb_glass_v4` o `vbv3`.
- Un fallo en una foto no descarta todo el grupo seleccionado.
- Los cálculos de dinero usan centavos enteros.
- La importación valida IDs, tipos, montos y fotos.
- La restauración crea una copia interna antes de reemplazar datos.
- El estado se deriva del saldo y no puede contradecirlo.
- La búsqueda tolera acentos, mayúsculas y espacios.
- Las listas ocultas ya no se renderizan durante el inicio.

## Preservación de funciones

| # | Función de 5.2 | Resultado en 6.5.4 |
|---:|---|---|
| 1 | Interfaz en español | Preservada |
| 2 | Diseño compacto móvil | Preservado y reforzado desde 320 px |
| 3 | Panel de tres valores | Mejorado a cuatro valores y conteos |
| 4 | Crear ventas | Preservado |
| 5 | Editar y eliminar ventas | Preservado con confirmaciones accesibles |
| 6 | Nombre y teléfono | Preservado |
| 7 | Total y recibido | Preservado; recibido deriva del historial |
| 8 | Saldo automático | Preservado con centavos enteros |
| 9 | Estados pagado, parcial y pendiente | Calculados automáticamente |
| 10 | Fecha de venta | Preservada con fecha local |
| 11 | Notas | Preservadas |
| 12 | Varias fotos | Preservado; límite seguro de 12 fotos nuevas |
| 13 | Captura con cámara | Preservada mediante `capture="environment"` |
| 14 | Compresión automática | Mejorada a 1280 px y ajuste gradual |
| 15 | Historial de ventas | Preservado |
| 16 | Búsqueda de cliente | Mejorada para mayúsculas, acentos y espacios |
| 17 | Filtros desde y hasta | Preservados con validación |
| 18 | Vista de adeudos | Mejorada con saldo combinado y número de ventas |
| 19 | Abono parcial | Mejorado con movimiento individual |
| 20 | Marcar pagado | Preservado como pago exacto restante |
| 21 | Enlace telefónico | Preservado |
| 22 | WhatsApp y recordatorio | Preservados; requieren conexión |
| 23 | Exportar respaldo | Mejorado con pagos, fotos y versiones |
| 24 | Importar respaldo | Mejorado con validación y copia interna previa |
| 25 | Borrar todos los datos | Preservado con confirmación `BORRAR` |
| 26 | Persistencia local | Migrada a IndexedDB |
| 27 | Navegación inferior | Cuatro pestañas: Resumen, Nueva, Ventas y Estado |
| 28 | Movimiento reducido | Preservado |
| 29 | Indicadores de foco | Preservados y reforzados |

## Cambios deliberados y compatibilidad

### Estado manual retirado

El estado se calcula mediante `total - suma de abonos`. Los textos antiguos pueden importarse, pero no gobiernan el resultado.

### Límite de fotografías

El límite de selección nueva se redujo de 30 a 12 fotos por venta para reducir la cuota necesaria, el tamaño de los respaldos y la lentitud. Las fotos antiguas se conservan durante la migración aunque una venta anterior supere el límite.

### IndexedDB

IndexedDB reemplaza `localStorage` para admitir blobs y transacciones. Las claves `vb_glass_v4` y `vbv3` se leen durante la migración y no se eliminan automáticamente.

### Pago recibido antiguo

El pago recibido anterior se convierte en un movimiento llamado **Pago anterior migrado**. El total cobrado permanece igual.

### Respaldos anteriores

Se aceptan respaldos con `sales`, `app`, `version`, `exportedAt`, montos decimales y fotos Base64, además de arreglos directos compatibles.

## Interfaz 6.5.4

- **Resumen:** pantalla inicial con indicadores generales, acciones rápidas, configuración y respaldo.
- **Nueva:** formulario para crear o editar una venta.
- **Ventas:** historial, búsqueda, filtros, pagos, contacto, fotos y acciones.
- **Estado:** clientes con adeudo y ventas pagadas en paneles plegables.

Las acciones de cobro permanecen visibles. Las acciones secundarias se encuentran en un menú de tres puntos. Las fotos pueden ampliarse y reemplazarse desde el visor.

## Optimización móvil

- Objetivo mínimo de 320 CSS px sin desplazamiento horizontal.
- Campos a una columna por debajo de 430 px.
- Navegación compacta de cuatro pestañas compatible con áreas seguras.
- Menú de acciones presentado como panel inferior en móviles.
- Modales con `dvh` para evitar que las barras del navegador los oculten.
- Controles táctiles de aproximadamente 44 px o más.
- Reducción de efectos visuales costosos en dispositivos móviles.

## Decisiones técnicas

- Centavos enteros para totales y pagos.
- Estado y saldo derivados, nunca almacenados como autoridad.
- Transacciones IndexedDB para ventas y fotos.
- Fotos nuevas guardadas como blobs JPEG separados.
- Fechas de calendario en formato `AAAA-MM-DD` y timestamps ISO separados.
- Validación completa antes de restaurar.
- Copia interna antes de restaurar o borrar.
- Contenido del usuario escapado antes de insertarse en HTML.
- Sin frameworks, fuentes externas, CDN, telemetría ni red obligatoria.

## Almacenamiento y privacidad

Toda la información se guarda localmente en el navegador. La aplicación no tiene servidor, cuentas de usuario, telemetría ni sincronización en la nube.

- Chrome, Brave, Edge y Firefox mantienen almacenamientos separados.
- El modo privado puede usar un almacenamiento temporal diferente.
- Abrir el archivo desde otra carpeta puede crear un contexto de almacenamiento diferente.
- Borrar los datos del navegador puede eliminar ventas, pagos y fotos.
- La información no se sincroniza entre teléfonos o computadoras.

Crea respaldos JSON con regularidad y guárdalos fuera del navegador.

## Respaldo recomendado

Crea un respaldo:

- Después de registrar ventas importantes.
- Antes de borrar datos del navegador.
- Antes de cambiar de teléfono o navegador.
- Antes de actualizar a otra versión que use una base IndexedDB diferente.
- Al menos una vez por semana si la aplicación se usa diariamente.

## Limitaciones conocidas

- IndexedDB depende del navegador, el espacio libre, el modo privado y las políticas del dispositivo.
- Los datos no se sincronizan entre navegadores ni dispositivos.
- Una copia interna de seguridad no sustituye un respaldo externo.
- WhatsApp requiere conexión y una aplicación o navegador compatible.
- La orientación fotográfica depende de cómo el navegador decodifique EXIF antes de dibujar en canvas.
- Abrir el mismo archivo desde otra carpeta puede producir un origen o contexto de almacenamiento diferente.

## Mensaje de commit sugerido

```text
perf: publica Ventas Belleza 6.5.4 con mejoras de inicio y rendimiento móvil
```

## Nota de publicación

Ventas Belleza 6.5.4 mejora el rendimiento en Android al limitar el renderizado inicial al Resumen, cargar las listas únicamente cuando se abren y reducir efectos visuales costosos en pantallas móviles. También conserva IndexedDB, cálculos en centavos, historial de abonos, fotografías separadas y restauración validada.
