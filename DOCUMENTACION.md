# Documentación Técnica: Servicio Web Nexus

## 1. Introducción
Este proyecto consiste en la implementación de un servicio web que facilita el intercambio de información entre un cliente y un servidor. Se centra en el uso de estándares modernos como JSON, Fetch API y PHP con PDO para garantizar una comunicación eficiente y segura.

## 2. Arquitectura del Sistema
El sistema sigue un modelo **Cliente-Servidor** desacoplado:

- **Frontend (Cliente)**: Desarrollado en HTML5, CSS3 (Vanilla) y JavaScript. Se encarga de la interfaz de usuario y de realizar peticiones asíncronas.
- **Backend (Servidor)**: Una API RESTful en PHP que procesa las solicitudes, interactúa con la base de datos MySQL y responde en formato JSON.

```mermaid
graph LR
    A[Navegador Cliente] -- "Fetch (JSON)" --> B[API PHP]
    B -- "SQL" --> C[(MySQL DB)]
    C -- "Resultados" --> B
    B -- "JSON Response" --> A
```

## 3. Tecnologías Utilizadas
- **Frontend**: 
    - HTML5 Semántico.
    - CSS3 (Variables, Flexbox, Grid, Animaciones).
    - JavaScript (Fetch API, Async/Await).
- **Backend**: 
    - PHP 7.4+.
    - PDO (PHP Data Objects) para seguridad contra inyección SQL.
- **Base de Datos**: 
    - MariaDB / MySQL.

## 4. Detalles de la API (`api.php`)

### GET /api.php
- **Descripción**: Recupera todos los servicios almacenados en la base de datos.
- **Respuesta**: 
  ```json
  {
    "status": "success",
    "data": [ ... ]
  }
  ```

### POST /api.php
- **Descripción**: Registra un nuevo servicio en el sistema.
- **Cuerpo de la petición**:
  ```json
  {
    "name": "Nombre",
    "price": 99.99,
    "description": "Texto..."
  }
  ```

## 5. Diseño de la Interfaz
Se implementó un diseño de alta gama (*Premium*) basado en:
- **Glassmorphism**: Uso de transparencias y desenfoque (`backdrop-filter`) para un aspecto moderno.
- **Responsive Design**: Adaptabilidad total a dispositivos móviles y tablets.
- **UX**: Feedback visual inmediato mediante *loaders* y notificaciones *toast*.

## 6. Instalación y Configuración
1. Clonar el repositorio.
2. Ejecutar el script `database.sql` en phpMyAdmin para crear la base de datos `nexus_db`.
3. Asegurarse de que XAMPP esté configurado sin contraseña para el usuario `root` (o ajustar `api.php` según corresponda).
4. Abrir la URL local en el navegador.

---
*Documentación generada para la Práctica de Intercambio de Información en Servicios Web.*
