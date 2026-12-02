# **==Implantación de Arquitecturas Web==**

> [!NOTE] Resumen de la Unidad
> En esta unidad se abordan los conceptos fundamentales de las **arquitecturas web** y su evolución histórica, las tecnologías asociadas tanto en cliente como en servidor, los diferentes tipos de aplicaciones web y los modelos arquitectónicos multicapa. Asimismo, se analizan las plataformas de despliegue (**LAMP**, **WISA**), las estrategias de **escalabilidad** (vertical, horizontal y clúster), la instalación, configuración y control del servidor web **Apache**, el servidor de aplicaciones **Tomcat**, la integración de ambos mediante conectores y proxy **AJP**, y el proceso completo de empaquetado y despliegue de aplicaciones mediante descriptores `web.xml` y archivos **WAR**.

---

## ==1. Aspectos Generales de Arquitecturas Web==

La **arquitectura World Wide Web (WWW)** de Internet proporciona un modelo de programación flexible y potente basado en el esquema cliente-servidor. Las aplicaciones y los contenidos se representan en formatos de datos estándar y son localizados por navegadores web (*web browsers*), los cuales envían peticiones de objetos a un servidor que responde con los datos codificados según dichos estándares.

> [!NOTE] Mecanismos Estándar de la WWW
> - **Modelo estándar de nombres:** Todos los servidores y contenidos en la web se identifican y localizan unívocamente mediante un **URL** (*Uniform Resource Locator*).
> - **Identificación de contenidos:** Cada contenido especifica su tipo MIME, permitiendo a los navegadores interpretar y renderizar los datos adecuadamente.
> - **Formatos de contenido estándar:** Compatibilidad universal mediante estándares abiertos como HTML, ECMA/JavaScript y CSS.
> - **Protocolos estándar:** Comunicación universal cliente-servidor a través del protocolo **HTTP** (*HyperText Transfer Protocol*), que opera sobre la pila TCP/IP.

Esta infraestructura permite a los usuarios acceder a una gran diversidad de aplicaciones y servicios, y a los desarrolladores crear soluciones orientadas a una comunidad masiva de clientes.

### Pilares Fundamentales de una Arquitectura Web
A la hora de diseñar e implementar una arquitectura web sólida, deben contemplarse los siguientes aspectos:
- **Escalabilidad:** Capacidad del sistema para asumir incrementos de carga y usuarios sin degradar su rendimiento ni modificar sus capacidades.
- **Separación de responsabilidades:** División clara de funciones entre las distintas capas (presentación, negocio y datos).
- **Portabilidad:** Posibilidad de ejecutarse en múltiples plataformas de hardware y sistemas operativos.
- **Utilización de componentes en la infraestructura:** Uso de módulos reutilizables y servicios estandarizados.
- **Gestión de sesiones:** Control y persistencia del estado y contexto de cada usuario durante su interacción con la aplicación.
- **Aplicación de patrones de diseño:** Uso de patrones contrastados (como MVC) para maximizar la mantenibilidad y modularidad.

> [!NOTE] Elementos Fundamentales de los Servicios Web
> El esquema funcional de los servicios web se sustenta en tres roles clave:
> 1. **Proveedor del servicio:** Diseña, desarrolla, implementa y publica el servicio web para su uso (interno o público).
> 2. **Consumidor del servicio:** Cliente o aplicación que accede al servicio para consumir las funciones que este presta.
> 3. **Agente del servicio (*Service Broker*):** Actúa como enlace facilitando la publicación, búsqueda y localización de los servicios.

---

### 1.1. Evolución de los Servicios Web

El uso de **servicios web** en las empresas está estrechamente ligado a la maduración de Internet como red de servicios. Habitualmente, las organizaciones comienzan adoptando servicios web simples que progresivamente se van integrando hasta formar ecosistemas corporativos complejos.

#### Factores Impulsores de los Servicios Web
- **Contenido dinámico e instantáneo:** Los sitios web han evolucionado para ofrecer datos en tiempo real, integrando y combinando contenidos procedentes de múltiples fuentes heterogéneas (*mashups*).
- **Menor coste del ancho de banda:** El aumento constante en la velocidad y disponibilidad de la conexión permite la entrega fluida de flujos de audio y vídeo en alta definición.
- **Abaratamiento del almacenamiento:** Capacidad para almacenar, indexar y gestionar de forma inteligente volúmenes masivos de información.
- **Éxito de la computación extendida y ubicuidad:** La proliferación de terminales móviles, tabletas y dispositivos inteligentes ha desplazado al ordenador tradicional como dispositivo exclusivo de acceso. Los servicios web no pueden depender de un navegador o sistema operativo concreto; deben servir contenidos interoperables mediante formatos estándar e independientes de la plataforma (como XML o JSON) sobre cualquier tipo de conexión.

#### De la Web 1.0 a la Web 2.0 (Web Social)
- **Web Estática (1.0):** Entorno inicial basado en páginas HTML planas que rara vez cambiaban, sin interacción activa del usuario ni bidireccionalidad.
- **Web 2.0 / Web Social:** Transición hacia aplicaciones web interactivas enfocadas totalmente al usuario final. Sus metas principales son:
  - Transformar software de escritorio tradicional hacia herramientas web en la nube.
  - Separar de forma estricta los contenidos de las hojas de estilo de presentación.
  - Potenciar el trabajo colaborativo, la interacción y las redes sociales.
  - Otorgar a los usuarios el control integral sobre su información y contenidos.

---

### 1.2. Tecnologías Asociadas a las Aplicaciones Web

Las **aplicaciones web dinámicas** combinan código ejecutado en el servidor web (que procesa la petición y compone la respuesta) con programas interpretados en el navegador del equipo cliente (habitualmente JavaScript):

| Tecnología                              | Entorno            | Descripción y Características                                                                                                                                                                                            |
| :-------------------------------------- | :----------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **ASP** (*Active Server Pages*)         | Servidor           | Tecnología de Microsoft asociada históricamente a IIS (con adaptaciones en Unix/Linux) para generar páginas dinámicas a partir de solicitudes de usuarios (ej. motores de búsqueda).                                     |
| **CGI** (*Common Gateway Interface*)    | Servidor           | Estándar clásico para transferir datos desde una página a programas ejecutados en el servidor. Empleado en formularios, motores de búsqueda y comercio electrónico. Suele programarse en Perl o C.                       |
| **CSS** (*Cascading Style Sheets*)      | Cliente            | Hojas de estilo en cascada para separar el contenido y la estructura del documento de su presentación visual. Cualquier modificación se propaga a todas las páginas vinculadas.                                          |
| **Java**                                | Cliente / Servidor | Lenguaje orientado a objetos, multiplataforma y robusto (Sun Microsystems / licencia GPL). En cliente se ejecutó históricamente mediante *Applets* integrados en el navegador; en servidor es la base de Servlets y JSP. |
| **JavaScript**                          | Cliente            | Lenguaje interpretado por los navegadores cliente para animar la interfaz, crear menús interactivos, validar datos y enriquecer la experiencia de usuario.                                                               |
| **PHP** (*Hypertext Preprocessor*)      | Servidor           | Lenguaje de scripting del lado del servidor, muy eficiente, de código abierto y ampliamente integrado con motores de bases de datos como MySQL para crear sitios dinámicos complejos.                                    |
| **VBScript** (*Visual Basic Scripting*) | Cliente / Servidor | Propuesta de Microsoft para entornos Windows e Internet Explorer. En el lado del servidor genera código dinámico sin exponer la lógica interna al cliente.                                                               |

> [!QUESTION] Autoevaluación
> **¿Podemos ver una página web sin que intervenga un servidor web?**  
> **Sí.** Un navegador web puede interpretar y visualizar archivos locales (HTML, CSS, JS) abriéndolos directamente desde el sistema de archivos del equipo mediante el esquema `file://`, sin que sea necesario un servidor HTTP activo.

---

### 1.3. Tipos de Aplicaciones Web

> [!NOTE] Concepto
> Una **aplicación web** es una plataforma de software orientada a automatizar procesos y proporcionar servicios interactivos a los usuarios a través de una red mediante un navegador.

Clasificación de sitios y aplicaciones web según su presentación visual y el dinamismo de su contenido:

- **Páginas web estáticas:** Desarrolladas exclusivamente en HTML, mostrando contenidos fijos y elementos visuales sencillos (banners, imágenes, GIFs animados).
- **Páginas web animadas:** Diseños que incorporan animaciones continuas para lograr efectos creativos y vanguardistas (históricamente implementadas con tecnologías como Flash).
- **Páginas web dinámicas:** Basadas en lenguajes de programación de servidor (PHP, ASP, Java). Separan la estructura visual del contenido: este último se almacena en archivos o bases de datos y se inyecta en la plantilla al recibir la petición. Disponen habitualmente de paneles de gestión.
- **Portales web:** Sitios que agrupan en su página principal el acceso a múltiples servicios: foros, chats, cuentas de correo, buscadores, noticias de actualidad y áreas de usuarios registrados.
- **Tiendas virtuales y comercio electrónico (*e-Commerce*):** Plataformas comerciales con catálogo de productos, pasarelas de cobro online (tarjetas bancarias, transferencias) y panel de control para la administración de inventario y pedidos.
- **Páginas con Gestor de Contenidos (CMS):** Sitios cuyo contenido se publica y actualiza de manera constante mediante un panel de control intuitivo sin requerir conocimientos técnicos de programación (ej. WordPress, Joomla, Drupal).

> [!TIP] Reflexión
> Gran parte del software de escritorio que antes requería instalación y mantenimiento local (suites ofimáticas, clientes de correo, herramientas de edición) ha sido reemplazado en la actualidad por aplicaciones web completas en la nube (SaaS).

---

### 1.4. Modelos de Arquitecturas Web

La **arquitectura de un sitio web** comprende los sistemas de estructuración y organización de la información, junto con los mecanismos de recuperación y navegación puestos a disposición del usuario.

#### Las Tres Capas de una Aplicación Web
```mermaid
graph LR
    subgraph Cliente
        P["Capa de Presentación<br/>(Navegador / HTML / CSS / JS)"]
    end
    subgraph Servidor de Aplicaciones
        N["Capa de Negocio<br/>(Lógica / Reglas / Servlets)"]
    end
    subgraph Servidor de Datos
        D["Capa de Acceso a Datos<br/>(SGBD / MySQL / Oracle)"]
    end
    P <-->|Petición / Respuesta HTTP| N
    N <-->|Consultas SQL / Persistencia| D
```

1. **Capa de presentación:** Responsable de la interfaz con el usuario, la navegación, la validación de entrada de datos y el formateo de los datos de salida.
2. **Capa de negocio:** Recibe las peticiones del usuario, procesa las solicitudes y verifica el cumplimiento riguroso de las reglas de negocio.
3. **Capa de acceso a datos:** Formada por gestores de bases de datos que almacenan, estructuran y recuperan la información solicitada por la capa de negocio.

#### Evolución Histórica de los Modelos de Arquitectura
- **Modelo 1 (CGI / Scripts Monolíticos):**  
  Basado en la ejecución de procesos externos al servidor web. En un mismo script (por ejemplo en Perl) se mezclaban la presentación (generación del HTML devuelto al navegador), las reglas de negocio y el acceso directo a la base de datos.
- **Modelo 1.5 (JSP + Beans):**  
  Introducido en el ecosistema Java. La responsabilidad de presentación recae en páginas **JSP**, mientras que los componentes **JavaBeans** incrustados en ellas asumen la lógica de negocio y el acceso a datos.
- **Modelo 2 (Patrón MVC):**  
  Incorpora el patrón arquitectónico **Modelo-Vista-Controlador**:
  - **Controlador:** Un Servlet gestiona la navegación y canaliza las peticiones entrantes.
  - **Modelo:** Encapsulado en JavaBeans y clases Java que gestionan la lógica y persistencia.
  - **Vista:** Páginas JSP orientadas exclusivamente a renderizar la salida visual.
- **Modelo 2X (Arquitectura Multicanal):**  
  Da respuesta a la necesidad de servir aplicaciones multicanal consumibles desde clientes remotos heterogéneos (teléfonos móviles, PDAs, navegadores de escritorio). La información de negocio se genera en **XML** y se transforma dinámicamente mediante plantillas **XSL/XSLT** adaptadas a cada dispositivo.

---

### 1.5. Plataformas Web Libres y Propietarias

Una **plataforma web** (*stack*) es el entorno de desarrollo y ejecución empleado para soportar un sitio web. Consta de cuatro componentes esenciales:
1. **Sistema operativo:** Plataforma base donde se hospeda el software y que gestiona el hardware.
2. **Servidor web:** Software que gestiona las solicitudes remotas de los clientes vía HTTP.
3. **Gestor de bases de datos (SGBD):** Sistema que almacena y recupera sistemáticamente los datos.
4. **Lenguaje de programación / scripting:** Intérprete o motor que ejecuta la lógica de la aplicación web.

#### Comparativa de Stacks Principales

| Componente | Stack LAMP (Software Libre) | Stack WISA (Software Propietario) | Stack WAMP | Stack WIMP |
| :--- | :--- | :--- | :--- | :--- |
| **Sistema Operativo** | Linux | Windows Server | Windows | Windows |
| **Servidor Web** | Apache HTTP Server | IIS (*Internet Information Services*) | Apache | IIS |
| **Base de Datos** | MySQL | SQL Server | MySQL | MySQL |
| **Lenguaje** | PHP (o Perl / Python) | ASP / ASP.NET | PHP | PHP |

> [!NOTE] Otras Configuraciones
> Existen combinaciones sobre múltiples sistemas operativos (Unix, macOS, Solaris), servidores web de alto rendimiento (**Lighttpd**, **LiteSpeed**, Nginx), motores de base de datos (**PostgreSQL**) y lenguajes interpretados.

---

### 1.6. Escalabilidad

> [!NOTE] Definición de Escalabilidad
> Es la capacidad de un sistema web para responder de manera eficiente al incremento vertiginoso del número de usuarios y transacciones mediante el aumento de recursos, sin modificar su comportamiento, diseño o capacidades funcionales.

```mermaid
graph TD
    subgraph "Escalabilidad Vertical (Scale Up)"
        V1["Servidor Existente<br/>+ CPU, + RAM, + Disco<br/>(o separación física de capas)"]
    end
    subgraph "Escalabilidad Horizontal (Scale Out)"
        LB["Balanceador de Carga"]
        N1["Nodo Servidor 1"]
        N2["Nodo Servidor 2"]
        N3["Nodo Servidor N"]
        LB --> N1
        LB --> N2
        LB --> N3
    end
```

#### Tipos de Escalabilidad
- **Escalabilidad Vertical (*Scale Up*):**  
  Aumentar las capacidades hardware de un nodo individual (más CPU, mayor cantidad de memoria RAM, discos más rápidos). También contempla la separación física de las capas del sistema en distintas máquinas dedicadas (un servidor para la capa web, otro para la capa de negocio y otro para la base de datos).
- **Escalabilidad Horizontal (*Scale Out*):**  
  Clonar el sistema en múltiples máquinas de características similares (granja de servidores) y balancear la carga de trabajo entrante a través de un dispositivo externo.
- **Clúster de Servidores:**  
  Agrupación de servidores de aplicaciones donde la carga se distribuye entre los nodos de forma transparente tanto para el usuario como para el administrador, coordinando la alta disponibilidad y la replicación del estado.

#### Tipos de Balanceadores de Carga

| Tipo de Balanceador | Nivel de Red | Características y Gestión de Sesiones |
| :--- | :--- | :--- |
| **Balanceador Software** | Nivel 7 (Aplicación) | Por ejemplo, Apache con el módulo `mod_jk` o `mod_proxy_balancer`. Examina el paquete HTTP e identifica la sesión del usuario, garantizando que todas las solicitudes de una misma sesión se envíen a la misma máquina (*sticky session*). Permite apoyarse en el objeto sesión local. |
| **Balanceador Hardware de Red** | Nivel 4 (Transporte / Circuitos) | Dispositivos dedicados que reparten el tráfico basándose en algoritmos de distribución (Round Robin, LRU). Son extremadamente veloces ya que no interpretan las cabeceras HTTP, pero obligan a almacenar las sesiones de usuario externamente (en cookies o base de datos centralizada). |
| **Balanceador Hardware HTTP** | Nivel 7 (Acelerador HTTP) | Dispositivos hardware avanzados que inspeccionan el protocolo HTTP y preservan la afinidad de sesión entre usuario y máquina servidora. Combinan alta velocidad con soporte de sesiones. |

> [!WARNING] Sobrecarga en Clústeres por Replicación de Sesión
> Los clústeres de servidores de aplicaciones implementan mecanismos de replicación de sesiones (como el objeto `HttpSession` en Java) para que cualquier máquina atienda la petición manteniendo el estado del usuario. No obstante, este proceso de sincronización constante en red suele introducir problemas de rendimiento (*overhead*) ante cargas elevadas.

> [!QUESTION] Autoevaluación
> **¿En qué tipo de escalabilidad se emplean los balanceadores de carga?**  
> En la **escalabilidad horizontal**, puesto que se requiere un elemento intermedio que distribuya las solicitudes entrantes entre los diferentes nodos de la granja de servidores.

---

## ==2. Servidor Web Apache==

> [!EXAMPLE] Caso Práctico
> En la empresa BK Programación, Ada solicita a María la instalación y puesta en marcha de un servidor web Apache sobre una máquina Debian para hospedar la wiki interna del equipo.

Un **servidor web** es un programa que se ejecuta de forma continua en segundo plano (*daemon*), escuchando peticiones de red realizadas por clientes (navegadores) y sirviendo páginas web o los códigos de estado y error correspondientes.

> [!NOTE] Características de Apache HTTP Server
> - Desarrollado por la **Apache Software Foundation (ASF)** dentro del proyecto *HTTP Server (httpd)*.
> - De código abierto, multiplataforma (GNU/Linux, Windows, Unix) y gratuito.
> - **Licencia Apache:** Permite la distribución de software derivado tanto en código abierto como cerrado.
> - **Arquitectura Modular:**
>   - El binario principal `httpd` integra un conjunto de módulos que pueden activarse o desactivarse al iniciar el servidor.
>   - **Módulos base:** Funciones esenciales de servicio web.
>   - **Módulos multiproceso (MPM):** Gestionan los puertos de red y atienden las peticiones concurrentes.
>   - **Módulos adicionales:** Extienden la funcionalidad (seguridad, compresión, balanceo, proxies, autenticación).

---

### 2.1. Instalación y Configuración Básica

#### Método 1: Instalación mediante paquetes en Debian/Ubuntu
Para instalar Apache junto a los componentes básicos de la plataforma LAMP:

```bash
# Iniciar sesión como root e instalar el servidor web Apache
apt-get update
apt-get install apache2

# Instalar los componentes de la plataforma LAMP (PHP y MySQL)
apt-get install php5 mysql-client mysql-admin mysql-query-browser phpmyadmin
```

> [!TIP] Comprobación del Servicio
> Abre un navegador web e ingresa la siguiente URL:  
> `http://localhost` o `http://127.0.0.1`  
> Si el servidor funciona correctamente, se mostrará la página de bienvenida con el mensaje **"It Works!"**.

#### Método 2: Compilación e Instalación desde Código Fuente
Para entornos donde se requiera personalizar los módulos incluidos en la compilación:

```bash
cd /usr/local/src

# Descargar las fuentes de Apache
wget http://apache.rediris.es/httpd/httpd-2.2.19.tar.gz

# Descomprimir el archivo
tar xvzf httpd-2.2.19.tar.gz

cd /usr/local/src/httpd-2.2.19

# Configurar el prefijo de instalación y módulos compartidos
./configure --prefix=/usr/local/apache --enable-module=most --enable-mods-shared=most

# Compilar e instalar binarios
make
make install
```

#### Estructura de Directorios y Virtual Hosts
- **Directorio raíz por defecto:** `/var/www/` (alberga el archivo `index.html`).
- **Hosts Virtuales (*Virtual Hosts*):** Permiten alojar y servir múltiples sitios web independientes desde una sola dirección IP, distinguiéndolos por nombre de dominio (*ServerName*) o por número de puerto (*Listen*).
- **Rutas clave en Debian:**
  - `/etc/apache2/apache2.conf`: Archivo principal de configuración.
  - `/etc/apache2/ports.conf`: Declaración de puertos de escucha.
  - `/etc/apache2/sites-available/`: Archivos de configuración de sitios disponibles.
  - `/etc/apache2/sites-enabled/`: Enlaces simbólicos a los sitios que están activos (ej. `000-default`).

#### Directivas Principales de Configuración

| Directiva | Archivo Habitual | Función Técnica |
| :--- | :--- | :--- |
| `Listen` | `ports.conf` | Especifica el puerto (y opcionalmente la dirección IP) por el que escucha Apache2 (ej. `Listen 80`). |
| `DocumentRoot` | VirtualHost | Ruta absoluta del sistema de ficheros donde residen los documentos web del sitio (ej. `/var/www`). |
| `ServerName` | VirtualHost | Nombre de host o dominio del sitio (ej. `localhost` o `www.empresa.com`). |
| `ServerAdmin` | VirtualHost | Dirección de correo del administrador que se muestra en páginas de error (ej. `webmaster@localhost`). |
| `ServerTokens` | `apache2.conf` | Configura el nivel de detalle sobre la versión de Apache aportado en las cabeceras HTTP de respuesta. |
| `ServerSignature` | `apache2.conf` | Configura la información sobre Apache que se imprime en el pie de los mensajes de error. |
| `Alias` | VirtualHost | Redirecciona una ruta URL hacia una carpeta que se encuentra fuera del árbol de `DocumentRoot`. |
| `UserDir` | Módulo userdir | Redirecciona las peticiones de tipo `~usuario` al directorio web personal de dicho usuario. |
| `CustomLog` | VirtualHost | Especifica la ubicación y el formato del archivo de registro donde se almacenan los accesos de clientes. |
| `RedirectMatch` | VirtualHost | Redirige peticiones mediante expresiones regulares a otras URLs o rutas del servidor. |

---

### 2.2. Control y Gestión del Servidor Apache

> [!WARNING] Privilegios para Puertos Privilegiados
> Cuando Apache escucha en el puerto 80 (o cualquier puerto por debajo del 1024), es imprescindible disponer de privilegios de **root** para iniciar el servicio y enlazar el socket de red. Una vez inicializado y abiertos los ficheros de log, el proceso maestro `httpd` (que continúa como root) genera procesos hijos con privilegios mínimos (por ejemplo, usuario `www-data`) para atender a los clientes de forma segura.

#### Comprobación de Sintaxis
Para validar que los archivos de configuración no contienen errores antes de aplicar cambios:

```bash
# En instalaciones compiladas en /usr/local/apache:
/usr/local/apache/bin/apachectl configtest

# En instalaciones con paquetes Debian:
apache2ctl configtest
```
Si la configuración es válida, el sistema responderá: `Syntax OK`.

#### Comandos de Control del Servicio

```bash
# Detener el servicio Apache
/etc/init.d/apache2 stop

# Iniciar el servicio Apache
/etc/init.d/apache2 start

# Reiniciar el servicio (recargar configuración completa)
/etc/init.d/apache2 restart
```

> [!QUESTION] Reflexión
> **¿Es necesario reiniciar el servicio Apache si mediante un host virtual hemos cambiado el puerto por el que escucha?**  
> **Sí.** Apache únicamente abre nuevos sockets de escucha en el sistema operativo durante la fase de inicialización o reinicio del servicio.

---

## ==3. Servidores de Aplicaciones==

> [!NOTE] Servidor Web vs. Servidor de Aplicaciones
> - **Servidor Web:** Diseñado para la entrega eficiente de contenidos estáticos y redirección de peticiones mediante HTTP.
> - **Servidor de Aplicaciones:** Diseñado para ejecutar la **lógica de negocio** compleja, generar contenido dinámico intensivo y facilitar la integración directa con bases de datos transaccionales.
> 
> **Ventajas clave:** Centralización del código, reutilización de componentes modulares, integridad del software y simplificación en las actualizaciones para todos los clientes.

### Arquitectura Multicapa Empresarial (Java EE / J2EE)
La plataforma Java 2 Enterprise Edition (J2EE) estructura los sistemas empresariales en tres niveles principales:
1. **Nivel Cliente:** Aplicaciones de escritorio o navegadores web que consumen los servicios.
2. **Nivel Medio (*Application Server*):** Formado por el servidor web y los contenedores empresariales (contenedor de Servlets/JSP y contenedor de EJBs - *Enterprise JavaBeans*).
3. **Nivel EIS (*Enterprise Information System*):** Bases de datos corporativas, sistemas de archivos empresariales y aplicaciones heredadas.

---

### 3.1. El Servidor de Aplicaciones Apache Tomcat

> [!NOTE] ¿Qué es Tomcat?
> **Apache Tomcat** es el servidor web y de aplicaciones del proyecto *Jakarta* (Apache Software Foundation). Funciona como **contenedor de Servlets** y entorno de ejecución para páginas **JSP**.
> Incorpora el compilador **Jasper**, que compila de forma transparente las páginas JSP transformándolas en Servlets de Java ejecutables.

#### Clasificación de Contenedores de Servlets

```mermaid
graph TD
    subgraph "1. Stand-Alone (Independiente)"
        S1["Tomcat Autónomo<br/>(Servidor Web + Contenedor de Servlets)"]
    end
    subgraph "2. Dentro de Proceso (In-Process)"
        W2["Servidor Web (Apache)"] -->|Plugin + JNI| C2["JVM / Contenedor Java interno"]
    end
    subgraph "3. Fuera de Proceso (Out-of-Process)"
        W3["Servidor Web (Apache)"] -->|Sockets TCP / Protocolo AJP| C3["Tomcat (Proceso externo / JVM propia)"]
    end
```

1. **Contenedores de servlets Stand-alone (Independientes):**  
   Tomcat opera de forma autónoma gestionando tanto las peticiones HTTP como los servlets y JSPs. Es la configuración estándar para entornos de desarrollo y pruebas.
2. **Contenedores de servlets dentro-de-proceso (*In-Process*):**  
   El servidor web abre una Máquina Virtual Java (JVM) dentro de su propio espacio de direcciones mediante un plugin y la interfaz JNI (*Java Native Interface*). Ofrece buen rendimiento en servidores multi-hilo de proceso único, pero su escalabilidad es reducida.
3. **Contenedores de servlets fuera-de-proceso (*Out-of-Process*):**  
   El servidor web y el contenedor Java se ejecutan en procesos independientes del sistema operativo y se comunican mediante sockets TCP/IP utilizando protocolos optimizados como **AJP**. Ofrece mayor estabilidad, tolerancia a fallos y excelente escalabilidad en producción.

> [!QUESTION] Autoevaluación
> **Las funciones del Servidor Apache y del servidor Tomcat, ¿son equivalentes?**  
> **No.** Apache es fundamentalmente un servidor web HTTP optimizado para servir contenido estático y gestionar tráfico de red, mientras que Tomcat es un servidor de aplicaciones que actúa como contenedor de Servlets y páginas JSP.

---

### 3.2. Instalación y Configuración Básica de Tomcat

#### Requisito Previo: Instalación de Java (JDK / JRE)
Para ejecutar cualquier versión de Tomcat es imprescindible disponer previamente del entorno de ejecución de Java:

```bash
# Buscar implementaciones de Java disponibles en Debian
aptitude search "?provides(java-runtime)"

# Instalar el paquete de tiempo de ejecución de Java
apt-get install default-jre
```

#### Configuración de Variables de Entorno
Es necesario configurar la variable `JAVA_HOME` y actualizar el `PATH` del sistema editando el archivo `/etc/profile`:

```bash
# Añadir al final de /etc/profile:
JAVA_HOME=/usr/lib/jvm/java-6-openjdk/jre/
PATH=$PATH:$JAVA_HOME/bin
export PATH JAVA_HOME
```

Actualizar las variables en la sesión activa:

```bash
source /etc/profile
```

#### Descarga e Instalación de Apache Tomcat

```bash
# Descargar el paquete binario oficial de Tomcat
wget http://apache.rediris.es/tomcat/tomcat-6/v6.0.32/bin/apache-tomcat-6.0.32.tar.gz

# Descomprimir el archivo tarball
tar xvzf apache-tomcat-6.0.32.tar.gz

# Mover la carpeta a /usr/local/
mv apache-tomcat-6.0.32 /usr/local/

# Crear un enlace simbólico para simplificar el mantenimiento y futuras versiones
ln -s /usr/local/apache-tomcat-6.0.32/ /usr/local/tomcat
```

#### Control y Comprobación de Tomcat
El servicio se administra mediante el script `catalina.sh` (o los scripts `startup.sh` y `shutdown.sh` ubicados en `/usr/local/tomcat/bin/`):

```bash
# Iniciar Tomcat
/usr/local/tomcat/bin/catalina.sh start

# Detener Tomcat
/usr/local/tomcat/bin/catalina.sh stop
```

> [!TIP] Comprobación de Acceso a Tomcat
> Tomcat escucha por defecto en el puerto **8080**. Comprueba su correcto funcionamiento abriendo en un navegador:  
> `http://127.0.0.1:8080` o `http://localhost:8080`  
> Aparecerá la página de administración inicial de Apache Tomcat.

---

### 3.3. Integración de Apache y Tomcat mediante Proxy AJP

En arquitecturas web profesionales, **Apache2** se configura en el puerto 80 para recibir todas las peticiones entrantes: sirve directamente el contenido estático y delega las solicitudes de servlets y JSPs a Tomcat. Además, Apache puede actuar como balanceador de carga distribuyendo las peticiones entre una batería de instancias Tomcat de forma transparente.

> [!NOTE] El Protocolo AJP (*Apache JServ Protocol*)
> **AJP** es un protocolo binario interno sumamente rápido que emplea conexiones TCP persistentes entre Apache y Tomcat. Su puerto estándar de escucha en Tomcat es el **8009**.

#### Configuración de la Integración

1. **Configurar el directorio de trabajo en Tomcat:**  
   Editar `/usr/local/tomcat/conf/server.xml` para alinear la raíz de documentos con la de Apache:
   ```xml
   <Host name="localhost" appBase="/var/www">
   ```

2. **Habilitar los módulos de proxy en Apache:**
   ```bash
   a2enmod proxy
   a2enmod proxy_ajp
   a2enmod proxy_balancer
   /etc/init.d/apache2 restart
   ```

3. **Configurar el Virtual Host en Apache (`/etc/apache2/sites-enabled/000-default`):**
   ```apache
   <VirtualHost *:80>
       ServerAdmin webmaster@localhost
       DocumentRoot /var/www/ROOT

       <Proxy balancer://tomcat_cluster>
           Order allow,deny
           Allow from all
           BalancerMember ajp://localhost:8009
       </Proxy>

       ProxyPreserveHost On

       # Excluir rutas de administración que debe gestionar Apache directamente
       ProxyPass /phpmyadmin/ !

       # Redirigir la raíz y el resto de peticiones al clúster Tomcat
       ProxyPass / balancer://tomcat_cluster/
       ProxyPassReverse / balancer://tomcat_cluster/
   </VirtualHost>
   ```

> [!NOTE] Parámetros de la Configuración Proxy
> - `Proxy balancer://tomcat_cluster`: Define un grupo balanceado de servidores Tomcat.
> - `BalancerMember ajp://localhost:8009`: Añade un nodo al clúster indicando protocolo, IP y puerto.
> - `ProxyPreserveHost On`: Mantiene la cabecera HTTP `Host` original enviada por el cliente.
> - `ProxyPass /phpmyadmin/ !`: Regla de exclusión para que phpMyAdmin sea servido localmente por Apache sin pasar a Tomcat.
> - `DocumentRoot /var/www/ROOT`: Sincroniza la raíz de documentos de Apache con el contexto raíz de Tomcat.

---

## ==4. Estructura y Despliegue de una Aplicación Web==

Una **aplicación web Java** agrupa servlets, páginas JSP, ficheros HTML, hojas de estilo CSS, scripts JavaScript, recursos multimedia y clases compiladas, empaquetados para ejecutarse en contenedores web.

### Estructura Jerárquica Estándar (Especificación Servlet)

La especificación oficial define la siguiente jerarquía de directorios:

```
mi-aplicacion/
├── index.jsp                               <-- Página de entrada pública
├── WebContent/                             <-- Recursos estáticos accesibles directamente
│   ├── css/
│   │   └── estilo.css
│   ├── js/
│   │   └── utils.js
│   └── jsp/
│       └── welcome.jsp
├── META-INF/                               <-- Metadatos del empaquetado (MANIFEST.MF)
└── WEB-INF/                                <-- Directorio PRIVADO (protegido por el contenedor)
    ├── web.xml                             <-- Descriptor de despliegue principal
    ├── struts-config.xml                   <-- Archivos de configuración de frameworks
    ├── classes/                            <-- Clases compiladas (.class) y paquetes de Servlets
    │   └── com/
    │       └── empresa/
    │           └── proyecto/
    │               └── action/
    │                   └── WelcomeAction.class
    ├── lib/                                <-- Librerías de dependencias Java (.jar)
    │   └── struts.jar
    └── src/                                <-- Código fuente original (.java)
        └── com/
            └── empresa/
                └── proyecto/
                    └── action/
                        └── WelcomeAction.java
```

> [!WARNING] Seguridad en `/WEB-INF/`
> El directorio `WEB-INF` y sus subdirectorios (`classes`, `lib`) están estrictamente protegidos: el servidor web **nunca** permite su descarga directa por parte de los clientes mediante peticiones HTTP. En este directorio residen de forma segura las clases compiladas, las dependencias y la configuración del sistema.

---

### 4.1. Archivos WAR (*Web Application Archive*)

> [!NOTE] Definición de Archivo WAR
> Un archivo **WAR** es un paquete comprimido en formato JAR/ZIP que engloba en una única unidad de distribución una aplicación web Java completa:
> - Servlets y páginas JSP.
> - Contenido estático (HTML, CSS, JS, imágenes).
> - Archivos `.jar` de librerías en `WEB-INF/lib/`.
> - Clases compiladas `.class` en `WEB-INF/classes/`.
> - Descriptor de despliegue `WEB-INF/web.xml`.

#### Ventajas de los Archivos WAR
- **Simplicidad de despliegue:** Basta con copiar un único archivo `.war` en el directorio de aplicaciones del servidor para que se instale automáticamente.
- **Aislamiento y seguridad:** Incrementa la seguridad de la plataforma impidiendo accesos indebidos entre aplicaciones web distintas alojadas en el mismo servidor.
- **Portabilidad garantizada:** Cumple el estándar de Java EE, funcionando en cualquier contenedor compatible (Tomcat, GlassFish, WildFly, etc.).

#### Generación de Archivos WAR
Para construir archivos WAR pueden emplearse:
- **Entornos de Desarrollo (IDE):** Eclipse, NetBeans, IntelliJ IDEA, Borland JBuilder, Oracle JDeveloper.
- **Herramientas de construcción:** **Apache Ant** (considerado el `make` de Java), Maven o Gradle.

> [!QUESTION] Autoevaluación
> **¿Qué es un archivo .WAR?**  
> Es un archivo comprimido en el cual se empaquetan en una sola unidad aplicaciones web completas (servlets, JSPs, recursos estáticos y librerías).

---

### 4.2. Despliegue de Aplicaciones en Tomcat

Una aplicación puede desplegarse en Tomcat por dos vías:
1. Copiando el archivo empaquetado **WAR** dentro del directorio `webapps/`.
2. Realizando el **despliegue manual de carpetas** y configurando `web.xml`.

#### Pasos Secuenciales para el Despliegue Manual:

- [ ] **Paso 1:** Copiar la carpeta contenida en la compilación (con los recursos web de la aplicación) dentro del directorio `webapps/` de Tomcat.
- [ ] **Paso 2:** Renombrar la carpeta copiada en `webapps/` con el nombre deseado para la aplicación (este nombre definirá el contexto en la URL).
- [ ] **Paso 3:** Crear, dentro de dicha carpeta, un subdirectorio denominado obligatoriamente `WEB-INF` (en mayúsculas).
- [ ] **Paso 4:** Crear dentro de `WEB-INF` los subdirectorios `lib` y `classes`.
- [ ] **Paso 5:** Copiar en el directorio `WEB-INF/lib/` todas las librerías dependientes (`.jar`) que requiera la aplicación.
- [ ] **Paso 6:** Copiar el contenido de las clases compiladas de la aplicación dentro del directorio `WEB-INF/classes/` respetando sus paquetes.
- [ ] **Paso 7:** Crear en `WEB-INF/` el fichero de configuración `web.xml`, especificando las rutas y mapeos de los servlets utilizados.
- [ ] **Paso 8:** Verificar el acceso a la aplicación abriendo un navegador web con la URL del archivo de entrada (ejemplo: `http://localhost:8080/mi_aplicacion/index.html`).

---

### 4.3. El Descriptor de Despliegue (`web.xml`)

> [!NOTE] Concepto
> El **Descriptor de Despliegue** es un documento XML declarativo que define la configuración y características de despliegue de una aplicación web, un módulo o un componente. Permite modificar el comportamiento del despliegue sin necesidad de alterar ni recompilar el código fuente.
> - **Descriptor de aplicación:** Ubicado obligatoriamente en `WEB-INF/web.xml`.
> - **Descriptor predeterminado de Tomcat:** Ubicado en `<TOMCAT_HOME>/conf/web.xml`, se procesa de forma previa al descriptor particular de cada aplicación y solo debe contener ajustes generales.

#### Estructura y Sintaxis Básica de `web.xml`

```xml
<?xml version="1.0" encoding="ISO-8859-1"?>
<!DOCTYPE web-app PUBLIC
  "-//Sun Microsystems, Inc.//DTD Web Application 2.2//EN"
  "http://java.sun.com/j2ee/dtds/web-app_2_2.dtd">

<web-app>
  <!-- Definición del Servlet -->
  <servlet>
    <servlet-name>MiServlet</servlet-name>
    <servlet-class>com.empresa.proyecto.ServletDePrueba</servlet-class>
  </servlet>

  <!-- Mapeo de URL para el Servlet -->
  <servlet-mapping>
    <servlet-name>MiServlet</servlet-name>
    <url-pattern>/Servlet_de_prueba</url-pattern>
  </servlet-mapping>
</web-app>
```

> [!TIP] Comprobación del Servlet en el Navegador
> Tras iniciar el servidor Tomcat, el servlet se comprueba invocando una URL con el siguiente formato:  
> `http://{servidor}:{puerto}/{url-pattern}`  
> **Ejemplo:**  
> `http://localhost:8080/Servlet_de_prueba`
