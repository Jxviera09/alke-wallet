# Alke Wallet (J-Wallet) 💳

Proyecto final del Módulo 2 — Fundamentos del desarrollo Front-end.
Billetera digital que permite iniciar sesión, ver el saldo, depositar,
enviar dinero a contactos y revisar el historial de transacciones.

## Tecnologías
- HTML / CSS / Bootstrap 5
- JavaScript / jQuery
- localStorage para persistencia del saldo

## Cómo probarla

🔗 [Ver la aplicación en línea](https://jxviera09.github.io/alke-wallet/)

O descargar el repositorio y abrir `index.html` en el navegador.

Credenciales de prueba:
- **Email:** usuario1@jwallet.com
- **Contraseña:** 123456789

## Funcionalidades
- Login con validación y alertas Bootstrap
- Menú con saldo actualizado dinámicamente
- Depósitos que persisten entre pantallas (localStorage)
- Envío de dinero con agenda de contactos, búsqueda y validaciones
- Historial de movimientos de ejemplo, con filtro por tipo

## Alcance del proyecto

Este proyecto corresponde al Módulo 2 (Fundamentos del desarrollo Front-end),
por lo que trabaja solo del lado del cliente, sin backend ni base de datos.

Esto implica dos cosas al probarlo:

- El **saldo** sí se actualiza al depositar o enviar dinero, y se conserva en el
  navegador mediante `localStorage`.
- El **historial de transacciones** muestra una colección de movimientos de
  ejemplo definida en el código, que simula los registros de una base de datos.
  Por eso no refleja los depósitos realizados durante la sesión.

Conectar ambas partes requiere persistencia real, que se aborda en los módulos
de backend. La implementación con base de datos puede verse en mi proyecto
[m8_blog](https://github.com/Jxviera09/m8_blog).

## Autora
Javiera Saavedra — [@Jxviera09](https://github.com/Jxviera09)
