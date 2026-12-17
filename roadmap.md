# Roadmap

## Ajustes de reserva
- [x] Encajar los horarios de mediodía en la sección en todos los tamaños
- [x] Exigir privacidad en datos y al guardar; probar el flujo

## Reserva progresiva
- [x] Sustituir el formulario plano por selección de fecha, personas, hora, datos y revisión en cuatro idiomas
- [x] Comprobar el flujo completo y su guardado en escritorio y móvil

## Formulario de reservas: que funcione de verdad
- [x] Tabla `reservation_requests` en la base de datos (guardar cada envío)
- [x] Conectar el formulario para que guarde la reserva al enviar
- [x] Probar enviando una reserva real, comprobar la fila y borrar la prueba
- [ ] Avisar de cada reserva a info@restauranteferran.com, ferran.helen@gmail.com y laia.dinamic@gmail.com — bloqueado: configurar y verificar un dominio de envío propio; después conectar y probar los avisos
- [x] Confirmar que el cliente recibe email con día, hora y comensales, indicando que la reserva está sujeta a confirmación
- [x] Recibir el texto del cliente: agradecimiento y datos de nombre, correo, referencia real de reserva, día, hora y comensales; mantener la aclaración de reserva sujeta a confirmación
- [ ] Crear las dos plantillas de correo con los textos ya recibidos: cliente (agradecimiento con referencia real de reserva) y restaurante (asunto «¡Nueva Reserva!» con nombre, correo, teléfono, número, día, hora, comensales, alergias y hora de envío) — bloqueado: configurar y verificar el dominio de envío antes de crear las plantillas
- [ ] Conectar y probar el correo al cliente al enviar su solicitud — bloqueado: configurar y verificar el dominio de envío propio
