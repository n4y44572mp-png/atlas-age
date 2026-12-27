const LABS={
 hardware:['Informática básica',[
 ['Un equipo se apaga antes de guardar. ¿Dónde estaba normalmente el documento en edición?',['En RAM','En el SSD de forma garantizada','En el monitor','En el teclado'],0,'La aplicación mantiene datos de trabajo en RAM. Guardar escribe el archivo en almacenamiento persistente.'],
 ['Una copia está en el mismo disco que el original. ¿Qué mejora protege frente al fallo físico del disco?',['Guardar otra copia en un soporte separado','Cambiar el nombre de la copia','Mover ambos archivos a otra carpeta','Reducir el tamaño de pantalla'],0,'Mantén una copia independiente y comprueba su restauración.'],
 ['Un mensaje pide tu contraseña mediante un enlace desconocido. ¿Qué haces primero?',['Verificar remitente y dominio por un canal fiable','Introducir la contraseña','Reenviar a toda la agenda','Desactivar las actualizaciones'],0,'Comprueba el dominio real. Accede al servicio mediante una dirección conocida y comunica la sospecha según la política del organismo.']
 ]],
 windows:['Windows 11',[
 ['Quieres ver los procesos que consumen memoria. ¿Qué herramienta abres?',['Administrador de tareas','Bloc de notas','Papelera','Calculadora'],0,'Abre el Administrador de tareas y consulta Procesos y Rendimiento. Identifica el proceso antes de cerrar cualquier aplicación.'],
 ['Necesitas bloquear la sesión al salir. ¿Qué combinación usas?',['Windows + L','Windows + E','Alt + Tab','Ctrl + C'],0,'Windows + L bloquea la sesión. Al volver, autentícate para continuar.'],
 ['Deseas cambiar la resolución de pantalla. ¿Dónde buscas?',['Configuración, Sistema, Pantalla','Configuración, Cuentas','Explorador, Propiedades de archivo','Administrador de tareas, Inicio'],0,'Abre Configuración, entra en Sistema y después en Pantalla. Selecciona la resolución disponible.']
 ]],
 explorador:['Explorador de archivos',[
 ['Quieres copiar una carpeta sin retirar el original. ¿Qué secuencia eliges?',['Seleccionar, Ctrl + C, destino, Ctrl + V','Seleccionar, Ctrl + X, destino, Ctrl + V','Seleccionar, F2, Intro','Seleccionar, Mayús + Supr'],0,'Selecciona la carpeta, copia, abre el destino y pega. Comprueba que siguen existiendo ambos ejemplares.'],
 ['Buscas un archivo por nombre dentro de una carpeta. ¿Qué haces?',['Abres esa ubicación y usas el cuadro de búsqueda','Cambias la resolución','Abres la papelera y borras todo','Renombras la unidad'],0,'Abre la carpeta, escribe el nombre en la búsqueda y revisa el alcance. Ajusta la ubicación si faltan resultados.'],
 ['Una carpeta se eliminó y está en la papelera. ¿Cómo la recuperas?',['Restaurar desde la papelera','Vaciar la papelera','Cambiar la extensión','Crear un acceso directo vacío'],0,'Abre la papelera, selecciona el elemento y elige Restaurar. La ubicación original debe estar disponible.']
 ]],
 word:['Word 365',[
 ['Necesitas un índice automático con capítulos y apartados. ¿Qué secuencia eliges?',['Aplicar Título 1 y Título 2, luego Referencias y Tabla de contenido','Usar solo negrita y escribir espacios','Insertar un salto de página en cada línea','Cambiar el zoom y guardar'],0,'Aplica estilos de título a la estructura. En Referencias inserta una tabla automática y actualízala tras los cambios.'],
 ['Solo una parte del documento debe ser horizontal. ¿Qué necesitas?',['Delimitarla con saltos de sección y cambiar su orientación','Insertar un salto de línea','Cambiar toda la orientación sin secciones','Añadir un comentario'],0,'Inserta saltos de sección antes y después de la parte. En Disposición cambia la orientación de esa sección.'],
 ['Una compañera debe revisar tus cambios. ¿Qué activas?',['Revisar, Control de cambios','Vista, Zoom','Insertar, Tabla','Archivo, Imprimir'],0,'Activa Control de cambios antes de editar. Usa Aceptar y Rechazar para resolver cada modificación.']
 ]],
 excel:['Excel 365',[
 ['B2 contiene 80, C2 contiene 20. ¿Qué fórmula suma ambos?',['=B2+C2','=B2-C2','=B2*C2','=B2/C2'],0,'Escribe =B2+C2. Excel lee 80 y 20 y devuelve 100.'],
 ['D2 contiene =B2*$F$1. La copias a D3. ¿Qué fórmula queda?',['=B3*$F$1','=B2*$F$2','=B3*F2','=B2*$F$1'],0,'La fila de B2 es relativa y avanza a B3. Los signos de dólar mantienen fija F1.'],
 ['A2:A4 contiene 2, 4 y 6. ¿Qué fórmula calcula su media?',['=PROMEDIO(A2:A4)','=SUMA(A2:A4)','=MAX(A2:A4)','=CONTAR(A2:A4)'],0,'La suma es 12. Divide entre los tres valores numéricos y obtén 4. PROMEDIO realiza ese cálculo.'],
 ['B2:B5 contiene nombres y C2:C5 importes. ¿Qué fórmula suma los importes de Ana?',['=SUMAR.SI(B2:B5;"Ana";C2:C5)','=CONTAR.SI(B2:B5;"Ana")','=SUMA(B2:B5)','=PROMEDIO(C2:C5)'],0,'El primer rango se evalúa con el criterio Ana. Se suman los importes de las filas coincidentes en el tercer argumento.']
 ]],
 access:['Access 365',[
 ['Tienes clientes y pedidos. Un cliente puede tener varios pedidos. ¿Qué diseño eliges?',['Clave principal en clientes y clave externa en pedidos','Un único campo con todos los pedidos','Una tabla sin identificadores','Un informe como clave'],0,'Define una clave principal en clientes. Añade a pedidos un campo compatible y crea la relación uno a varios.'],
 ['Quieres ver solo pedidos de importe mayor de 100. ¿Qué objeto creas?',['Consulta de selección con criterio >100','Consulta de eliminación','Informe vacío sin origen','Formulario sin filtro ni criterio'],0,'En Crear, Diseño de consulta añade la tabla y los campos. En Criterios del importe escribe >100 y ejecuta.'],
 ['Quieres presentar totales agrupados para imprimir. ¿Qué objeto usas?',['Informe','Clave principal','Relación','Tabla sin formato de presentación'],0,'Crea un informe sobre una tabla o consulta. Configura agrupación y totales, y revisa la vista preliminar.']
 ]],
 outlook:['Outlook, Teams y OneDrive',[
 ['Quieres mover automáticamente mensajes de un remitente. ¿Qué configuras?',['Una regla con condición de remitente y acción de mover','Un cambio de contraseña','Una categoría sin regla','Una firma'],0,'En Outlook clásico abre Archivo y Administrar reglas y alertas. Crea una regla, define remitente y carpeta y comprueba su ejecución.'],
 ['Vas a compartir un archivo para que lo consulten sin editar. ¿Qué permiso eliges si está disponible?',['Puede ver','Puede editar','Control total','Acceso anónimo obligatorio'],0,'En OneDrive selecciona Compartir y revisa la configuración del vínculo. Elige visualización y limita los destinatarios según la política.'],
 ['Quieres publicar una conversación para un equipo. ¿Dónde la inicias?',['En el canal correspondiente de Teams','En una celda de Excel','En la papelera de Windows','En la barra de fórmulas'],0,'Abre el equipo y selecciona el canal. Publica el mensaje en la sección de conversaciones disponible y comprueba la audiencia.']
 ]],
 internet:['Internet e inteligencia artificial',[
 ['Un enlace muestra un dominio parecido al oficial. ¿Qué haces?',['Compruebas la dirección real y accedes por un enlace conocido','Introduces la clave si hay candado','Aceptas todas las descargas','Desactivas el antivirus'],0,'HTTPS protege el transporte. Comprueba además el dominio y la procedencia antes de introducir credenciales.'],
 ['Un asistente redacta una respuesta con una norma citada. ¿Cómo la verificas?',['Consultas el texto oficial y el artículo citado','Aceptas la cita por su estilo','Inventas un artículo sustituto','Publicas sin leer'],0,'Busca la norma en el BOE. Comprueba redacción y vigencia, y corrige el borrador según la fuente.'],
 ['Necesitas localizar una palabra en una página abierta. ¿Qué atajo suele servir en Windows?',['Ctrl + F','Ctrl + P','Alt + F4','Windows + L'],0,'Pulsa Ctrl + F, escribe la palabra y recorre las coincidencias.']
 ]]
};
