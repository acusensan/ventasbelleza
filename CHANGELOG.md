# Registro de cambios

## 6.5.0 - 2026-11-13
### Mejorado
- Diseño responsivo específico para 320–350 px, 351–430 px, 431–760 px y tabletas hasta 1024 px.
- Formularios pasan a una columna en teléfonos estrechos.
- Tarjetas de resumen, montos, acciones de cobro y navegación se adaptan sin desplazamiento horizontal.
- Menú de tres puntos se convierte en una hoja inferior en teléfonos.
- Diálogos y visor de fotos respetan la altura dinámica del navegador móvil.
- Selector de fotos, historial de pagos, adeudos y configuración usan controles apilados y táctiles.
- Encabezado compacto permanece visible mientras se desplaza la pantalla.

### Compatibilidad
- Esquema 2 y formato de respaldo 2 sin cambios.

## 6.4.0 - 2026-11-13
### Cambiado
- **Respaldo** dejó de ser pestaña y ahora está dentro de **Configuración y respaldo** en Resumen.
- **Adeudos** y **Pagados** se unificaron en la pestaña **Estado**.
- Buscar y filtrar ahora es un panel plegable nativo.

### Corregido
- El menú de tres puntos se cierra al tocar o hacer clic fuera, también antes de que otros controles procesen el evento.
- La tecla Escape cierra cualquier menú de tres puntos abierto.

### Compatibilidad
- Esquema de datos 2 y formato de respaldo 2 permanecen sin cambios.

## 6.3.0 - 2026-11-13
### Corregido
- Los menús de tres puntos ahora elevan la tarjeta activa y usan una capa superior para evitar que otras tarjetas los cubran.
- Se eliminó el desplazamiento vertical de tarjetas al pasar el puntero, evitando nuevos contextos de apilamiento.

### Añadido
- Nueva pestaña **Resumen** como pantalla inicial.
- Acciones rápidas **Nueva venta** y **Ver adeudos** dentro de Resumen.
- Selector de fotos visual con cámara, explicación clara y botón **Elegir**.

### Cambiado
- El resumen general ya no aparece dentro de **Nueva venta**.
- La navegación inferior ahora contiene seis secciones.
- Esquema de datos 2 y formato de respaldo 2 permanecen sin cambios.

## 6.2.0 - 2026-11-13
### Añadido
- Visor ampliado de fotografías, operable con toque, clic o teclado.
- Acción **Cambiar foto** desde el visor; abre la venta correcta y reemplaza la imagen seleccionada.
- Menú translúcido de tres puntos para acciones secundarias de cada venta.
- Superficies estilo vidrio, desenfoque, profundidad y transiciones suaves.

### Cambiado
- Editar, llamar, WhatsApp/recordatorio y eliminar se movieron al menú de tres puntos.
- Registrar abono y marcar como pagado permanecen visibles como acciones principales.
- Se retiró el resumen repetido ubicado al final del formulario de venta.
- Las miniaturas ahora anuncian que pueden abrirse.

### Compatibilidad
- Esquema de datos 2 y formato de respaldo 2 sin cambios.
- Información y respaldos de 6.0.0 y 6.1.0 siguen siendo compatibles.

## 6.1.0 - 2026-11-13
### Añadido
- Nueva pestaña **Pagados** para consultar solamente ventas completamente pagadas.
- Resumen con cantidad de ventas pagadas y valor total.
- Actualización automática de la pestaña cuando cambia el historial de abonos.

### Compatibilidad
- No cambia el esquema de datos 2 ni el formato de respaldo 2.
- Todos los datos y respaldos de 6.0.0 permanecen compatibles.

## 6.0.0 - 2026-11-13
### Añadido
- IndexedDB con almacenes separados para ventas, fotos, metadatos y copias de seguridad internas.
- Esquema de datos 2 y formato de respaldo 2.
- Historial individual de abonos con ID, centavos, fecha, nota y timestamp.
- Edición y eliminación de abonos.
- Validación estructural de respaldos e IDs duplicados.
- Copia automática antes de restauración y borrado.
- Vista previa y eliminación individual de fotos.
- Diagnóstico local de ventas, fotos y totales.
- Conteos de resultados, ventas, clientes y clientes con adeudo.

### Cambiado
- Versión mayor por cambio de almacenamiento y esquema.
- Dinero almacenado como centavos enteros.
- Estado calculado como Pendiente, Pago parcial o Pagado.
- Fotos nuevas guardadas como blobs en IndexedDB.
- Límite de fotos nuevas reducido de 30 a 12.
- “Datos” renombrado a “Respaldo”.
- Fechas de calendario manejadas sin conversión UTC.
- Confirmaciones nativas reemplazadas por diálogos internos.

### Compatibilidad
- Lee `vb_glass_v4` y `vbv3` y conserva esas claves.
- Importa respaldos 5.2 y arreglos antiguos directos.
- Convierte `recibido` antiguo en “Pago anterior migrado”.
- Conserva fotos Base64 válidas durante migración.
