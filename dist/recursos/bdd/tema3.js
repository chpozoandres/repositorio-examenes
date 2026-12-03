const bddTopic3Exams = [
  {
    "title": "Examen 2023-2024",
    "questions": [
      {
        "number": 1,
        "prompt": "El procesador de consultas de un SGBD distribuido busca siempre la estrategia de ejecución óptima exacta.",
        "correct": false,
        "explanation": "Busca una solucióncercanaa la óptima; encontrar la óptima es NP-duro."
      },
      {
        "number": 2,
        "prompt": "El coste total de una consulta es siempre mayor o igual que su tiempo de respuesta.",
        "correct": true,
        "explanation": "El coste total suma también las operaciones en paralelo; el tiempo de respuesta no."
      },
      {
        "number": 3,
        "prompt": "La etapa de descomposición de consultas utiliza el esquema de localización.",
        "correct": false,
        "explanation": "Usa el esquema lógico global. El de localización lo usa la localización de datos."
      },
      {
        "number": 4,
        "prompt": "La optimización local se realiza en las localidades locales utilizando el esquema local.",
        "correct": true,
        "explanation": "Es la única etapa que se hace en las localidades locales."
      },
      {
        "number": 5,
        "prompt": "La forma normal disyuntiva permite procesar la consulta como subconsultas independientes enlazadas por uniones.",
        "correct": true,
        "explanation": "Es su ventaja; su inconveniente es la replicación de predicados de selección y de join."
      },
      {
        "number": 6,
        "prompt": "La forma normal conjuntiva conduce a replicación de predicados cuando hay muchas conjunciones y pocas disyunciones.",
        "correct": false,
        "explanation": "Es al revés: cuando hay muchas disyunciones y pocas conjunciones."
      },
      {
        "number": 7,
        "prompt": "Una consulta que utiliza un atributo no definido en el esquema se rechaza en la validación por ser de tipo incorrecto.",
        "correct": true,
        "explanation": "Tipo incorrecto: atributos o relaciones no definidos, u operaciones de tipo incorrecto."
      },
      {
        "number": 8,
        "prompt": "Se cumple que p1∧ (p1∨ p2)⇔ p1∨ p2.",
        "correct": false,
        "explanation": "Por absorción, p1∧ (p1∨ p2)⇔ p1."
      },
      {
        "number": 9,
        "prompt": "Se cumple que p∨¬ p⇔ true.",
        "correct": true,
        "explanation": "Regla 8 de idempotencia."
      },
      {
        "number": 10,
        "prompt": "La diferencia es una operación conmutativa en el álgebra relacional.",
        "correct": false,
        "explanation": "Solo son conmutativas JN, CP, UN e IN."
      },
      {
        "number": 11,
        "prompt": "Según la heurística de transformación, las selecciones deben desplazarse lo más arriba posible en el árbol de operadores.",
        "correct": false,
        "explanation": "Deben bajarse lo más posible, para reducir pronto las relaciones intermedias."
      },
      {
        "number": 12,
        "prompt": "El cuarto paso de la heurística combina un producto cartesiano con una selección posterior cuyo predicado es una condición de reunión.",
        "correct": true,
        "explanation": "CP + selección de join se sustituye por un JN."
      },
      {
        "number": 13,
        "prompt": "Se cumple que R DF SL P R⇔ SL¬P R.",
        "correct": true,
        "explanation": "Propiedad 4 para simplificar subexpresiones comunes."
      },
      {
        "number": 14,
        "prompt": "En el álgebra de relaciones cualificadas, la proyección no modifica la cualificación del operando.",
        "correct": true,
        "explanation": "PJA[ R : qR ]⇒ [ PJAR : qR ]."
      },
      {
        "number": 15,
        "prompt": "La cualificación del resultado de [ R : qR ] UN [ S : qS ] es qR∧ qS.",
        "correct": false,
        "explanation": "Es qR∨ qS: una tupla puede venir de cualquiera de las dos."
      },
      {
        "number": 16,
        "prompt": "El criterio 2 de reducción consiste en subir las uniones por encima de los productos naturales.",
        "correct": true,
        "explanation": "Usa la distributiva del join respecto a la unión."
      },
      {
        "number": 17,
        "prompt": "La reducción de la fragmentación vertical elimina los fragmentos cuyas cualificaciones son contradictorias.",
        "correct": false,
        "explanation": "Eso es la horizontal. La vertical elimina los fragmentos cuyos atributos no se necesitan."
      },
      {
        "number": 18,
        "prompt": "La operación de agrupación puede expresarse con los operadores del álgebra relacional clásica.",
        "correct": false,
        "explanation": "No se puede; por eso se extiende el álgebra conGBG,AF."
      },
      {
        "number": 19,
        "prompt": "AVG tiene cálculo distribuido calculando la media de las medias de cada fragmento.",
        "correct": false,
        "explanation": "A VG = SUM(SUMi)/SUM(COUNTi)."
      },
      {
        "number": 20,
        "prompt": "Se cumple que COUNT(S) = SUM(COUNT( S1), . . . ,COUNT(Sn)).",
        "correct": true,
        "explanation": "El conteo global es la suma de los conteos parciales."
      },
      {
        "number": 21,
        "prompt": "Las consultas paramétricas incluyen en el criterio de selección parámetros cuyo valor no se conoce en tiempo de compilación.",
        "correct": true,
        "explanation": "Definición de consulta paramétrica."
      },
      {
        "number": 22,
        "prompt": "Encontrar la estrategia de ejecución óptima es un problema NP-duro en el número de relaciones.",
        "correct": true,
        "explanation": "Por eso se busca una estrategia cercana a la óptima."
      },
      {
        "number": 23,
        "prompt": "La programación dinámica construye los planes primero en profundidad.",
        "correct": false,
        "explanation": "Primero en amplitud. La avariciosa es primero en profundidad."
      },
      {
        "number": 24,
        "prompt": "En redes de larga distancia, el tiempo de comunicación es el factor dominante del coste.",
        "correct": true,
        "explanation": "TM SG y TT R dominan frente al procesamiento local."
      },
      {
        "number": 25,
        "prompt": "El factor de selectividad del join SFJ (R, S) puede tomar el valor 0.",
        "correct": false,
        "explanation": "Por definición, 0 < SF J (R, S)≤ 1."
      }
    ]
  },
  {
    "title": "Examen 2024-2025",
    "questions": [
      {
        "number": 1,
        "prompt": "La consulta optimizada sobre fragmentos con operaciones de comunicación es la salida de la etapa de localización de datos.",
        "correct": false,
        "explanation": "Es la salida de la optimización global. La localización produce la consulta fragmentada."
      },
      {
        "number": 2,
        "prompt": "Las estadísticas sobre fragmentos se utilizan en la etapa de optimización global.",
        "correct": true,
        "explanation": "La optimización global usa las estadísticas sobre fragmentos."
      },
      {
        "number": 3,
        "prompt": "Escoger la mejor localidad para procesar los datos es una de las tareas del procesador de consultas.",
        "correct": true,
        "explanation": "Junto con elegir la mejor consulta equivalente y añadir operaciones de intercambio de datos."
      },
      {
        "number": 4,
        "prompt": "El tiempo de respuesta suma todo el procesamiento realizado en paralelo en las distintas localidades.",
        "correct": false,
        "explanation": "Solo cuenta lo secuencial (seq-#x); lo paralelo se ignora."
      },
      {
        "number": 5,
        "prompt": "La transformación más importante de la normalización es la de la cualificación de la consulta.",
        "correct": true,
        "explanation": "Se normaliza el predicado del WHERE (FNC o FND)."
      },
      {
        "number": 6,
        "prompt": "Se cumple que ¬(p1∧ p2)⇔¬ p1∧¬ p2.",
        "correct": false,
        "explanation": "Por De Morgan,¬(p1∧ p2)⇔¬ p1∨¬ p2."
      },
      {
        "number": 7,
        "prompt": "Una consulta es semánticamente incorrecta si sus componentes no contribuyen de ninguna forma a la generación del resultado.",
        "correct": true,
        "explanation": "Definición de consulta semánticamente incorrecta."
      },
      {
        "number": 8,
        "prompt": "Se cumple que p∧ false⇔ p.",
        "correct": false,
        "explanation": "p∧ false⇔ false. Lo que dap es p∨ false."
      },
      {
        "number": 9,
        "prompt": "En un árbol de operadores, los nodos hoja representan relaciones intermedias.",
        "correct": false,
        "explanation": "Las hojas son relaciones de entrada; los nodos internos son las intermedias."
      },
      {
        "number": 10,
        "prompt": "Se cumple que SLp1(SLp2(R))⇔ SLp1∧p2(R).",
        "correct": true,
        "explanation": "Idempotencia de operadores unarios."
      },
      {
        "number": 11,
        "prompt": "Conmutar la selección con la proyección es inútil si el atributo de la selección ya está en la lista de proyección.",
        "correct": true,
        "explanation": "Si Ap∈{ A1, . . . , An}, la proyección añadida no aporta nada."
      },
      {
        "number": 12,
        "prompt": "El tercer paso de la heurística reordena las hojas para que se ejecuten primero las relaciones con selecciones más restrictivas.",
        "correct": true,
        "explanation": "Se usa la asociatividad de los operadores binarios."
      },
      {
        "number": 13,
        "prompt": "El último paso de la heurística consiste en desplazar las proyecciones lo más abajo posible en el árbol.",
        "correct": false,
        "explanation": "Ese es el paso 5. El 6 identifica subárboles que se pueden ejecutar una sola vez."
      },
      {
        "number": 14,
        "prompt": "Para identificar subexpresiones comunes, el árbol de operadores se transforma en un grafo de operadores.",
        "correct": true,
        "explanation": "Se mezclan hojas idénticas y nodos con la misma operación y operandos."
      },
      {
        "number": 15,
        "prompt": "Se cumple que SLP1R UN SL P2R⇔ SLP1∧P2R.",
        "correct": false,
        "explanation": "Es SLP1∨P2R."
      },
      {
        "number": 16,
        "prompt": "En la expresión canónica, una relación fragmentada horizontalmente se reconstruye mediante productos naturales de sus fragmentos.",
        "correct": false,
        "explanation": "La horizontal se reconstruye con UN; la vertical, con JN."
      },
      {
        "number": 17,
        "prompt": "Una cualificación es una propiedad intensional que poseen todas las tuplas de la relación.",
        "correct": true,
        "explanation": "Definición de cualificación."
      },
      {
        "number": 18,
        "prompt": "La cualificación del resultado de [ R : qR ] DF [ S : qS ] es qR∧¬ qS.",
        "correct": false,
        "explanation": "Es solo qR: se conserva la cualificación del primer operando."
      },
      {
        "number": 19,
        "prompt": "Todas las reglas de transformación del álgebra relacional se cumplen también en el álgebra de relaciones cualificadas.",
        "correct": true,
        "explanation": "Es la proposición enunciada en el tema."
      },
      {
        "number": 20,
        "prompt": "Se cumple que R DF∅⇔∅ .",
        "correct": false,
        "explanation": "R DF∅⇔ R. Lo que da vacío es∅ DF R."
      },
      {
        "number": 21,
        "prompt": "La agrupación es distributiva respecto a la unión si para todoi se cumpleG⊆ Ri o G∩ Ri =∅.",
        "correct": true,
        "explanation": "Es la condición necesaria y suficiente."
      },
      {
        "number": 22,
        "prompt": "Elcriterio4consisteensubirlasunionesporencimadelaoperacióndeagrupación.",
        "correct": true,
        "explanation": "Usa la distributiva de la agrupación respecto a la unión."
      },
      {
        "number": 23,
        "prompt": "El operador CUT se introduce para simplificar consultas paramétricas.",
        "correct": true,
        "explanation": "Descarta en ejecución las ramas cuya condición sobre los parámetros es falsa."
      },
      {
        "number": 24,
        "prompt": "Con árboles de join lineales, el espacio de búsqueda se reduce aN ! árboles.",
        "correct": false,
        "explanation": "Se reduce a2N. N ! es el número total de árboles de join."
      },
      {
        "number": 25,
        "prompt": "Las estrategias de búsqueda aleatorias garantizan encontrar la mejor solución.",
        "correct": false,
        "explanation": "No la garantizan, pero evitan el alto coste de optimización."
      }
    ]
  },
  {
    "title": "Examen 2025-2026",
    "questions": [
      {
        "number": 1,
        "prompt": "Los lenguajes no procedimentales permiten expresar consultas complejas de forma simple y concisa.",
        "correct": true,
        "explanation": "Por eso el procesador de consultas decide el cómo."
      },
      {
        "number": 2,
        "prompt": "El análisis léxico y sintáctico de la consulta se realiza en las localidades locales.",
        "correct": false,
        "explanation": "Se realiza en la localidad central; solo la optimización local es local."
      },
      {
        "number": 3,
        "prompt": "La salida de la descomposición de consultas es una consulta algebraica simplificada.",
        "correct": true,
        "explanation": "Entrada: consulta léxica y sintácticamente correcta."
      },
      {
        "number": 4,
        "prompt": "La forma normal conjuntiva es una disyunción de conjunciones.",
        "correct": false,
        "explanation": "Es una conjunción de disyunciones; la disyuntiva es la disyunción de conjunciones."
      },
      {
        "number": 5,
        "prompt": "En la descomposición de consultas, la eliminación de redundancias se realiza antes que la validación.",
        "correct": false,
        "explanation": "Orden: normalización, validación, eliminación de redundancias y reescritura."
      },
      {
        "number": 6,
        "prompt": "Se cumple que p1∨ (p1∧ p2)⇔ p1.",
        "correct": true,
        "explanation": "Regla 10 de idempotencia (absorción)."
      },
      {
        "number": 7,
        "prompt": "La reescritura incluye la transformación de la consulta SQL al álgebra relacional.",
        "correct": true,
        "explanation": "Y después la reestructuración de la expresión algebraica."
      },
      {
        "number": 8,
        "prompt": "La diferencia y la intersección son operaciones asociativas en el álgebra relacional.",
        "correct": false,
        "explanation": "La intersección sí; la diferencia no. Son asociativas JN, CP, UN e IN."
      },
      {
        "number": 9,
        "prompt": "Se cumple que PJC(R UN S)⇔ PJC(R) UN PJ C(S).",
        "correct": true,
        "explanation": "Conmutación de la proyección con operadores binarios."
      },
      {
        "number": 10,
        "prompt": "Si Ai es un atributo deR, se cumple queSLp(Ai)(R CP S)⇔ (SLp(Ai)R) CP S.",
        "correct": true,
        "explanation": "Conmutación de la selección con operadores binarios."
      },
      {
        "number": 11,
        "prompt": "Se cumple que R UN SL P R⇔ SLP R.",
        "correct": false,
        "explanation": "R UN SL P R⇔ R, ya queSLP R⊆ R."
      },
      {
        "number": 12,
        "prompt": "El árbol de operadores se ejecuta desde la raíz hasta las hojas.",
        "correct": false,
        "explanation": "Se ejecuta desde las hojas hasta la raíz."
      },
      {
        "number": 13,
        "prompt": "La reducción de la fragmentación horizontal sustituye por la relación vacía los subárboles cuya cualificación es contradictoria.",
        "correct": true,
        "explanation": "Criterios 1 y 3."
      },
      {
        "number": 14,
        "prompt": "El criterio 1 de reducción consiste en subir las selecciones hasta la raíz del árbol.",
        "correct": false,
        "explanation": "Consiste en bajarlas hasta las hojas."
      },
      {
        "number": 15,
        "prompt": "La cualificación del resultado de [ R : qR ] SJ F [ S : qS ] es F∧ qR∧ qS.",
        "correct": true,
        "explanation": "Regla 7, igual que el join."
      },
      {
        "number": 16,
        "prompt": "Se cumple que ∅ SJF R⇔ R.",
        "correct": false,
        "explanation": "∅ SJF R⇔∅ ."
      },
      {
        "number": 17,
        "prompt": "Se puede usar información intensional y un probador de teoremas para detectar fórmulas contradictorias adicionales.",
        "correct": true,
        "explanation": "Uso de la inferencia para más reducciones."
      },
      {
        "number": 18,
        "prompt": "La reducción de la fragmentación vertical busca un subconjunto propio de fragmentos suficiente para responder a la consulta.",
        "correct": true,
        "explanation": "Y elimina el resto de la expresión y de los joins de reconstrucción."
      },
      {
        "number": 19,
        "prompt": "El resultado de GBG,AF R tiene tantas tuplas como tuplas tengaR.",
        "correct": false,
        "explanation": "Tiene tantas tuplas como grupos haya enR."
      },
      {
        "number": 20,
        "prompt": "La cláusula HAVING se representa como una selección aplicada sobre el resultado de la agrupación.",
        "correct": true,
        "explanation": "Por ejemplo, SLSUM(cant)>300 GBG,SUM(cant)R."
      },
      {
        "number": 21,
        "prompt": "En el cálculo distribuido de AVG, cada fragmento envía su AVG y su COUNT.",
        "correct": false,
        "explanation": "Cada fragmento envía SUM y COUNT."
      },
      {
        "number": 22,
        "prompt": "Los árboles de join tupidos muestran paralelismo en un entorno distribuido.",
        "correct": true,
        "explanation": "Sus subárboles independientes pueden ejecutarse a la vez en distintas localidades."
      },
      {
        "number": 23,
        "prompt": "Aumentar el grado de paralelismo minimiza siempre el tiempo total.",
        "correct": false,
        "explanation": "Minimiza el tiempo de respuesta, no necesariamente el tiempo total."
      },
      {
        "number": 24,
        "prompt": "Evitar los productos cartesianos que no requiere la consulta es una heurística para restringir el espacio de búsqueda.",
        "correct": true,
        "explanation": "Junto con hacer selección y proyección al acceder a las relaciones base y considerar la forma del árbol."
      },
      {
        "number": 25,
        "prompt": "card(R UN S) = max{card(R), card(S)} es un límite superior de la cardinalidad de la unión.",
        "correct": false,
        "explanation": "Es el límite inferior; el superior escard(R) + card(S)."
      }
    ]
  }
];
const bddTopic3Simulations = [
  {
    "title": "Simulacro 1",
    "questions": [
      {
        "number": 1,
        "prompt": "El objetivo del procesador de consultas de una base de datos distribuida es transformar una consulta de alto nivel en una estrategia de ejecución eficiente sobre las bases de datos locales.",
        "correct": true,
        "explanation": "Es el objetivo fundamental del procesamiento."
      },
      {
        "number": 2,
        "prompt": "El tiempo de respuesta de una consulta siempre coincide con su coste total.",
        "correct": false,
        "explanation": "Puede existir procesamiento paralelo."
      },
      {
        "number": 3,
        "prompt": "La descomposición de consultas utiliza el esquema lógico global.",
        "correct": true,
        "explanation": "Todavía no considera la distribución."
      },
      {
        "number": 4,
        "prompt": "La localización de datos se realiza después de la optimización global.",
        "correct": false,
        "explanation": "Es anterior a la optimización global."
      },
      {
        "number": 5,
        "prompt": "La optimización local utiliza las estadísticas sobre todos los fragmentos de la base de datos distribuida.",
        "correct": false,
        "explanation": "Utiliza el esquema local."
      },
      {
        "number": 6,
        "prompt": "La forma normal disyuntiva es una disyunción de conjunciones.",
        "correct": true,
        "explanation": "Definición de FND."
      },
      {
        "number": 7,
        "prompt": "La forma normal conjuntiva permite necesariamente evitar la replicación de predicados.",
        "correct": false,
        "explanation": "También puede producir replicación."
      },
      {
        "number": 8,
        "prompt": "Una consulta que contiene una relación no definida en el esquema es una consulta de tipo incorrecto.",
        "correct": true,
        "explanation": "Utiliza elementos no definidos."
      },
      {
        "number": 9,
        "prompt": "La eliminación de redundancias es anterior a la normalización.",
        "correct": false,
        "explanation": "Es posterior a la normalización y validación."
      },
      {
        "number": 10,
        "prompt": "Se cumple que \\\\(p\\lor false\\equiv p\\\\).",
        "correct": true,
        "explanation": "Regla de idempotencia 4."
      },
      {
        "number": 11,
        "prompt": "Se cumple que \\\\(p\\land\\neg p\\equiv true\\\\).",
        "correct": false,
        "explanation": "El resultado es false."
      },
      {
        "number": 12,
        "prompt": "La reescritura incluye la transformación de una consulta SQL al álgebra relacional.",
        "correct": true,
        "explanation": "También incluye la reestructuración."
      },
      {
        "number": 13,
        "prompt": "Los nodos hoja de un árbol de operadores representan relaciones de entrada.",
        "correct": true,
        "explanation": "Son las relaciones de entrada."
      },
      {
        "number": 14,
        "prompt": "La diferencia es una operación conmutativa.",
        "correct": false,
        "explanation": "El orden de los operandos importa."
      },
      {
        "number": 15,
        "prompt": "Las selecciones deben desplazarse lo más abajo posible en el árbol de operadores.",
        "correct": true,
        "explanation": "Reduce las relaciones intermedias."
      },
      {
        "number": 16,
        "prompt": "La expresión canónica de una consulta fragmentada se obtiene sustituyendo las relaciones globales por sus expresiones de reconstrucción.",
        "correct": true,
        "explanation": "Definición de expresión canónica."
      },
      {
        "number": 17,
        "prompt": "La cualificación resultante de una unión es la conjunción de las cualificaciones de sus operandos.",
        "correct": false,
        "explanation": "Es una disyunción."
      },
      {
        "number": 18,
        "prompt": "El criterio 1 permite eliminar fragmentos mediante la detección de cualificaciones contradictorias.",
        "correct": true,
        "explanation": "Evalúa las selecciones sobre los fragmentos."
      },
      {
        "number": 19,
        "prompt": "El criterio 2 permite subir las uniones por encima de los productos naturales.",
        "correct": true,
        "explanation": "Utiliza la distributividad del join."
      },
      {
        "number": 20,
        "prompt": "La reducción de la fragmentación vertical se realiza exclusivamente mediante la detección de contradicciones.",
        "correct": false,
        "explanation": "Se eliminan fragmentos verticales innecesarios."
      },
      {
        "number": 21,
        "prompt": "El operador de agrupación pertenece al álgebra relacional clásica.",
        "correct": false,
        "explanation": "Es una extensión del álgebra clásica."
      },
      {
        "number": 22,
        "prompt": "El operador CUT se utiliza para simplificar consultas paramétricas.",
        "correct": true,
        "explanation": "Evalúa condiciones sobre parámetros."
      },
      {
        "number": 23,
        "prompt": "La programación dinámica construye planes primero en amplitud.",
        "correct": true,
        "explanation": "Construye planes progresivamente en amplitud."
      },
      {
        "number": 24,
        "prompt": "El algoritmo avaricioso garantiza encontrar la estrategia de ejecución óptima.",
        "correct": false,
        "explanation": "No garantiza el óptimo."
      },
      {
        "number": 25,
        "prompt": "El tamaño de una relación depende de su cardinalidad y de la longitud de sus tuplas.",
        "correct": true,
        "explanation": "Size = Length × card."
      }
    ]
  },
  {
    "title": "Simulacro 2",
    "questions": [
      {
        "number": 1,
        "prompt": "Los lenguajes de consultas no procedimentales permiten expresar consultas complejas de forma simple y concisa.",
        "correct": true,
        "explanation": "Es una ventaja de estos lenguajes."
      },
      {
        "number": 2,
        "prompt": "Una de las tareas del procesador de consultas es complementar la estrategia de ejecución con operaciones de intercambio de datos.",
        "correct": true,
        "explanation": "Es una tarea específica del procesamiento distribuido."
      },
      {
        "number": 3,
        "prompt": "El coste total de una consulta puede ser inferior a su tiempo de respuesta debido al paralelismo.",
        "correct": false,
        "explanation": "El coste total es mayor o igual."
      },
      {
        "number": 4,
        "prompt": "El análisis léxico y sintáctico se realiza en las localidades locales.",
        "correct": false,
        "explanation": "Se realiza en la localidad central."
      },
      {
        "number": 5,
        "prompt": "La salida de la etapa de localización de datos es una consulta fragmentada.",
        "correct": true,
        "explanation": "Resultado de la localización."
      },
      {
        "number": 6,
        "prompt": "La normalización es la última etapa de la descomposición de consultas.",
        "correct": false,
        "explanation": "Es la primera."
      },
      {
        "number": 7,
        "prompt": "La forma normal disyuntiva permite procesar subconsultas independientes enlazadas mediante uniones.",
        "correct": true,
        "explanation": "Las conjunciones pueden procesarse independientemente."
      },
      {
        "number": 8,
        "prompt": "La forma normal conjuntiva es una conjunción de disyunciones.",
        "correct": true,
        "explanation": "Definición de FNC."
      },
      {
        "number": 9,
        "prompt": "La validación permite rechazar consultas cuyo procesamiento es imposible o innecesario.",
        "correct": true,
        "explanation": "Comprueba la validez de la consulta."
      },
      {
        "number": 10,
        "prompt": "Se cumple que \\\\(p\\lor true\\equiv p\\\\).",
        "correct": false,
        "explanation": "El resultado es true."
      },
      {
        "number": 11,
        "prompt": "Se cumple que \\\\(p_1\\lor(p_1\\land p_2)\\equiv p_1\\\\).",
        "correct": true,
        "explanation": "Propiedad de absorción."
      },
      {
        "number": 12,
        "prompt": "El producto cartesiano es una operación asociativa.",
        "correct": true,
        "explanation": "El producto cartesiano es asociativo."
      },
      {
        "number": 13,
        "prompt": "La intersección no es una operación conmutativa.",
        "correct": false,
        "explanation": "Sí es conmutativa."
      },
      {
        "number": 14,
        "prompt": "Los árboles de operadores se ejecutan desde la raíz hasta las hojas.",
        "correct": false,
        "explanation": "Desde las hojas hasta la raíz."
      },
      {
        "number": 15,
        "prompt": "La heurística de transformación recomienda ejecutar primero las relaciones con selecciones más restrictivas.",
        "correct": true,
        "explanation": "Tercer paso de la heurística."
      },
      {
        "number": 16,
        "prompt": "La identificación de subexpresiones comunes permite evitar la ejecución repetida de determinadas operaciones.",
        "correct": true,
        "explanation": "Permite reutilizar resultados."
      },
      {
        "number": 17,
        "prompt": "Una relación cualificada está constituida por una relación y una cualificación.",
        "correct": true,
        "explanation": "Se representa como \\\\([R:q_R]\\\\)."
      },
      {
        "number": 18,
        "prompt": "La proyección de una relación cualificada modifica necesariamente su cualificación.",
        "correct": false,
        "explanation": "La regla 2 conserva la cualificación."
      },
      {
        "number": 19,
        "prompt": "El criterio 3 de reducción evalúa las cualificaciones de los productos naturales.",
        "correct": true,
        "explanation": "Busca joins contradictorios."
      },
      {
        "number": 20,
        "prompt": "Para reconstruir una relación fragmentada verticalmente se utiliza la unión.",
        "correct": false,
        "explanation": "Se utiliza el join de reconstrucción."
      },
      {
        "number": 21,
        "prompt": "El resultado de una agrupación tiene tantas tuplas como grupos existan en la relación de entrada.",
        "correct": true,
        "explanation": "Una tupla por grupo."
      },
      {
        "number": 22,
        "prompt": "La función AVG carece de cálculo distribuido.",
        "correct": false,
        "explanation": "Puede calcularse mediante SUM y COUNT."
      },
      {
        "number": 23,
        "prompt": "Las relaciones temporales pueden utilizarse en múltiples activaciones de una consulta paramétrica.",
        "correct": true,
        "explanation": "Evitan repetir operaciones independientes del parámetro."
      },
      {
        "number": 24,
        "prompt": "El algoritmo avaricioso construye planes primero en amplitud.",
        "correct": false,
        "explanation": "Primero en profundidad."
      },
      {
        "number": 25,
        "prompt": "Las estrategias de búsqueda aleatorias garantizan encontrar el mejor plan si el número de relaciones es suficientemente grande.",
        "correct": false,
        "explanation": "No garantizan el óptimo."
      }
    ]
  },
  {
    "title": "Simulacro 3",
    "questions": [
      {
        "number": 1,
        "prompt": "La optimización global genera una consulta optimizada sobre fragmentos con operaciones de comunicación.",
        "correct": true,
        "explanation": "Es la salida de la optimización global."
      },
      {
        "number": 2,
        "prompt": "La descomposición de consultas necesita conocer la localidad en la que se almacena cada fragmento.",
        "correct": false,
        "explanation": "Trabaja sobre el esquema lógico global."
      },
      {
        "number": 3,
        "prompt": "Minimizar el tiempo de respuesta implica necesariamente minimizar el coste total.",
        "correct": false,
        "explanation": "El paralelismo puede reducir solo el tiempo de respuesta."
      },
      {
        "number": 4,
        "prompt": "La principal transformación realizada durante la normalización afecta a la cualificación de la consulta.",
        "correct": true,
        "explanation": "Se transforman las condiciones de la consulta."
      },
      {
        "number": 5,
        "prompt": "La forma normal conjuntiva puede producir replicación de predicados cuando existen muchas disyunciones y pocas conjunciones.",
        "correct": true,
        "explanation": "Es el inconveniente indicado en las diapositivas."
      },
      {
        "number": 6,
        "prompt": "Se cumple que \\\\(\\neg(p_1\\lor p_2)\\equiv\\neg p_1\\lor\\neg p_2\\\\).",
        "correct": false,
        "explanation": "La operación resultante es AND."
      },
      {
        "number": 7,
        "prompt": "Se cumple que \\\\(p_1\\land(p_1\\lor p_2)\\equiv p_1\\\\).",
        "correct": true,
        "explanation": "Propiedad de absorción."
      },
      {
        "number": 8,
        "prompt": "Se cumple que \\\\(p\\land true\\equiv true\\\\).",
        "correct": false,
        "explanation": "El resultado es \\\\(p\\\\)."
      },
      {
        "number": 9,
        "prompt": "La validación es posterior a la normalización y anterior a la eliminación de redundancias.",
        "correct": true,
        "explanation": "Es el orden correcto."
      },
      {
        "number": 10,
        "prompt": "Los nodos internos del árbol de operadores representan relaciones intermedias producidas por operadores del álgebra relacional.",
        "correct": true,
        "explanation": "Definición de los nodos internos."
      },
      {
        "number": 11,
        "prompt": "La diferencia es una operación asociativa.",
        "correct": false,
        "explanation": "No es asociativa."
      },
      {
        "number": 12,
        "prompt": "Se cumple que \\\\(SL_p(SL_q(R))\\equiv SL\\_{p\\land q}(R)\\\\).",
        "correct": true,
        "explanation": "Idempotencia de operadores unarios."
      },
      {
        "number": 13,
        "prompt": "Una proyección puede desplazarse antes de una selección eliminando todos los atributos que intervienen en el predicado de selección.",
        "correct": false,
        "explanation": "Deben conservarse los atributos de selección."
      },
      {
        "number": 14,
        "prompt": "El cuarto paso de la heurística sustituye determinados productos cartesianos y selecciones por productos naturales.",
        "correct": true,
        "explanation": "Combina CP con la condición de reunión."
      },
      {
        "number": 15,
        "prompt": "Se cumple que \\\\(R\\ UN\\ SL_p(R)\\equiv R\\\\).",
        "correct": true,
        "explanation": "La selección es un subconjunto de R."
      },
      {
        "number": 16,
        "prompt": "Se cumple que \\\\(R\\ DF\\ R\\equiv R\\\\).",
        "correct": false,
        "explanation": "El resultado es vacío."
      },
      {
        "number": 17,
        "prompt": "La cualificación de un producto cartesiano es \\\\(q_R\\land q_S\\\\).",
        "correct": true,
        "explanation": "Regla 3 de relaciones cualificadas."
      },
      {
        "number": 18,
        "prompt": "La cualificación de una diferencia es \\\\(q_R\\land\\neg q_S\\\\).",
        "correct": false,
        "explanation": "Se conserva únicamente \\\\(q_R\\\\)."
      },
      {
        "number": 19,
        "prompt": "Se cumple que \\\\(R\\ JN_F\\varnothing\\equiv\\varnothing\\\\).",
        "correct": true,
        "explanation": "No puede haber coincidencias."
      },
      {
        "number": 20,
        "prompt": "El criterio 2 elimina directamente los joins cuya cualificación es contradictoria.",
        "correct": false,
        "explanation": "Esa es la función del criterio 3."
      },
      {
        "number": 21,
        "prompt": "La información intensional puede utilizarse para detectar contradicciones adicionales.",
        "correct": true,
        "explanation": "Permite realizar más reducciones."
      },
      {
        "number": 22,
        "prompt": "La distribución de una agrupación respecto a la unión requiere, como condición general de aplicación, que los grupos no estén repartidos entre fragmentos.",
        "correct": true,
        "explanation": "Los grupos deben poder calcularse localmente."
      },
      {
        "number": 23,
        "prompt": "En una consulta paramétrica, el valor de todos los parámetros debe conocerse en tiempo de compilación.",
        "correct": false,
        "explanation": "Se conocen en tiempo de ejecución."
      },
      {
        "number": 24,
        "prompt": "Los árboles de join tupidos permiten un mayor aprovechamiento del paralelismo entre subárboles independientes.",
        "correct": true,
        "explanation": "Sus subárboles pueden ser independientes."
      },
      {
        "number": 25,
        "prompt": "La cardinalidad de una unión es necesariamente igual a la suma de las cardinalidades de sus operandos.",
        "correct": false,
        "explanation": "Es el límite superior."
      }
    ]
  },
  {
    "title": "Simulacro 4",
    "questions": [
      {
        "number": 1,
        "prompt": "El procesador de consultas de una base de datos distribuida debe seleccionar las localidades más adecuadas para procesar los datos.",
        "correct": true,
        "explanation": "Es una tarea del procesador."
      },
      {
        "number": 2,
        "prompt": "La optimización local precede a la optimización global.",
        "correct": false,
        "explanation": "La optimización global es anterior."
      },
      {
        "number": 3,
        "prompt": "El esquema de localización permite transformar una consulta algebraica simplificada en una consulta fragmentada.",
        "correct": true,
        "explanation": "Se utiliza en la localización."
      },
      {
        "number": 4,
        "prompt": "La forma normal disyuntiva puede provocar replicación de predicados de selección y de producto natural.",
        "correct": true,
        "explanation": "Es uno de sus inconvenientes."
      },
      {
        "number": 5,
        "prompt": "Una consulta semánticamente incorrecta es necesariamente una consulta sintácticamente incorrecta.",
        "correct": false,
        "explanation": "Puede ser sintácticamente correcta."
      },
      {
        "number": 6,
        "prompt": "Se cumple que \\\\(\\neg(\\neg p)\\equiv p\\\\).",
        "correct": true,
        "explanation": "Doble negación."
      },
      {
        "number": 7,
        "prompt": "Se cumple que \\\\(p\\lor\\neg p\\equiv false\\\\).",
        "correct": false,
        "explanation": "El resultado es true."
      },
      {
        "number": 8,
        "prompt": "Se cumple que \\\\(p_1\\lor(p_2\\land p_3)\\equiv(p_1\\lor p_2)\\land(p_1\\lor p_3)\\\\).",
        "correct": true,
        "explanation": "Propiedad distributiva."
      },
      {
        "number": 9,
        "prompt": "La reescritura de consultas finaliza necesariamente con la expresión algebraica obtenida directamente de SQL, sin realizar transformaciones adicionales.",
        "correct": false,
        "explanation": "También se reestructura la expresión."
      },
      {
        "number": 10,
        "prompt": "La unión y la intersección son operadores conmutativos y asociativos.",
        "correct": true,
        "explanation": "Ambas cumplen estas propiedades."
      },
      {
        "number": 11,
        "prompt": "Una selección cuyo predicado solo afecta a una relación puede desplazarse por debajo de un producto cartesiano en el que participa dicha relación.",
        "correct": true,
        "explanation": "Regla 5 de transformación."
      },
      {
        "number": 12,
        "prompt": "La heurística de transformación recomienda realizar todas las proyecciones exclusivamente en la raíz.",
        "correct": false,
        "explanation": "Deben bajarse lo máximo posible."
      },
      {
        "number": 13,
        "prompt": "La identificación de subexpresiones comunes permite transformar un árbol de operadores en un grafo de operadores.",
        "correct": true,
        "explanation": "Se comparten operaciones y operandos idénticos."
      },
      {
        "number": 14,
        "prompt": "Se cumple que \\\\(SL\\_{p_1}(R)\\ UN\\ SL\\_{p_2}(R)\\equiv SL\\_{p_1\\lor p_2}(R)\\\\).",
        "correct": true,
        "explanation": "Propiedad de simplificación 5."
      },
      {
        "number": 15,
        "prompt": "Se cumple que \\\\(R\\ DF\\ SL_p(R)\\equiv SL_p(R)\\\\).",
        "correct": false,
        "explanation": "La selección resultante utiliza \\\\(\\neg p\\\\)."
      },
      {
        "number": 16,
        "prompt": "Todas las reglas válidas de transformación del álgebra relacional se cumplen también en el álgebra de relaciones cualificadas.",
        "correct": true,
        "explanation": "Proposición del tema."
      },
      {
        "number": 17,
        "prompt": "La cualificación resultante de un semijoin es exclusivamente la cualificación de su primer operando.",
        "correct": false,
        "explanation": "Es \\\\(F\\land q_R\\land q_S\\\\)."
      },
      {
        "number": 18,
        "prompt": "Se cumple que \\\\(\\varnothing\\ DF\\ R\\equiv R\\\\).",
        "correct": false,
        "explanation": "El resultado es vacío."
      },
      {
        "number": 19,
        "prompt": "La reducción de fragmentos horizontales puede realizarse sin acceder físicamente a sus tuplas.",
        "correct": true,
        "explanation": "Se utiliza información intensional."
      },
      {
        "number": 20,
        "prompt": "La reducción de la fragmentación vertical puede eliminar operaciones de producto natural utilizadas en la reconstrucción.",
        "correct": true,
        "explanation": "Si no se necesitan determinados fragmentos."
      },
      {
        "number": 21,
        "prompt": "El criterio 4 consiste en desplazar las agrupaciones por encima de las uniones.",
        "correct": false,
        "explanation": "Se suben las uniones por encima de la agrupación."
      },
      {
        "number": 22,
        "prompt": "El esquema de la relación resultante de una agrupación está formado por los atributos de agrupación y las funciones de conjunto.",
        "correct": true,
        "explanation": "Definición del operador GB."
      },
      {
        "number": 23,
        "prompt": "COUNT tiene cálculo distribuido.",
        "correct": true,
        "explanation": "Se suman los recuentos parciales."
      },
      {
        "number": 24,
        "prompt": "Las estrategias deterministas construyen planes partiendo de las relaciones base.",
        "correct": true,
        "explanation": "Añaden relaciones progresivamente."
      },
      {
        "number": 25,
        "prompt": "El tiempo de respuesta se calcula considerando todos los tiempos de procesamiento y comunicación, independientemente de que sean simultáneos o secuenciales.",
        "correct": false,
        "explanation": "No suma como secuenciales las operaciones paralelas."
      }
    ]
  },
  {
    "title": "Simulacro 5",
    "questions": [
      {
        "number": 1,
        "prompt": "La búsqueda de una estrategia de ejecución óptima es un problema NP-duro en el número de relaciones.",
        "correct": true,
        "explanation": "Por eso se buscan estrategias cercanas a la óptima."
      },
      {
        "number": 2,
        "prompt": "El objetivo del procesamiento distribuido consiste exclusivamente en minimizar el tiempo de comunicación.",
        "correct": false,
        "explanation": "También importa el procesamiento local."
      },
      {
        "number": 3,
        "prompt": "La consulta algebraica simplificada es la entrada de la etapa de localización de datos.",
        "correct": true,
        "explanation": "Es la salida de la descomposición."
      },
      {
        "number": 4,
        "prompt": "La optimización global utiliza exclusivamente el esquema lógico global.",
        "correct": false,
        "explanation": "Utiliza estadísticas sobre fragmentos."
      },
      {
        "number": 5,
        "prompt": "Una consulta de tipo incorrecto puede contener operaciones incompatibles con los tipos de sus atributos.",
        "correct": true,
        "explanation": "Es una causa de tipo incorrecto."
      },
      {
        "number": 6,
        "prompt": "Se cumple que \\\\(p\\lor p\\equiv p\\\\).",
        "correct": true,
        "explanation": "Idempotencia lógica."
      },
      {
        "number": 7,
        "prompt": "Se cumple que \\\\(p_1\\land(p_2\\lor p_3)\\equiv(p_1\\land p_2)\\lor(p_1\\land p_3)\\\\).",
        "correct": true,
        "explanation": "Propiedad distributiva."
      },
      {
        "number": 8,
        "prompt": "Se cumple que \\\\(p_1\\lor(p_1\\land p_2)\\equiv p_1\\land p_2\\\\).",
        "correct": false,
        "explanation": "El resultado es \\\\(p_1\\\\)."
      },
      {
        "number": 9,
        "prompt": "Si \\\\(A'\\subseteq A''\\\\), se cumple que \\\\(PJ\\_{A'}(PJ\\_{A''}(R))\\equiv PJ\\_{A'}(R)\\\\).",
        "correct": true,
        "explanation": "Idempotencia de proyecciones."
      },
      {
        "number": 10,
        "prompt": "Una selección con predicados conjuntivos no puede descomponerse en varias operaciones de selección.",
        "correct": false,
        "explanation": "Pueden separarse mediante la regla 3."
      },
      {
        "number": 11,
        "prompt": "La condición de reunión de un producto natural no debe tenerse en cuenta al desplazar las proyecciones por debajo del mismo.",
        "correct": false,
        "explanation": "Hay que conservar los atributos del join."
      },
      {
        "number": 12,
        "prompt": "Se cumple que \\\\(SL_p(R\\ UN\\ S)\\equiv SL_p(R)\\ UN\\ SL_p(S)\\\\), siendo R y S relaciones de unión compatible.",
        "correct": true,
        "explanation": "La selección distribuye respecto a la unión."
      },
      {
        "number": 13,
        "prompt": "La última etapa de la heurística de transformación consiste en identificar subárboles que se puedan ejecutar una sola vez.",
        "correct": true,
        "explanation": "Es el sexto paso."
      },
      {
        "number": 14,
        "prompt": "Se cumple que \\\\(SL\\_{p_1}(R)\\ DF\\ SL\\_{p_2}(R)\\equiv SL\\_{p_1\\land\\neg p_2}(R)\\\\).",
        "correct": true,
        "explanation": "Propiedad de simplificación 6."
      },
      {
        "number": 15,
        "prompt": "En el álgebra de relaciones cualificadas, la selección sustituye la cualificación original por el predicado de selección.",
        "correct": false,
        "explanation": "Se combinan mediante AND."
      },
      {
        "number": 16,
        "prompt": "La cualificación de un producto natural incluye la condición de reunión.",
        "correct": true,
        "explanation": "La cualificación es \\\\(F\\land q_R\\land q_S\\\\)."
      },
      {
        "number": 17,
        "prompt": "El criterio 1 utiliza el álgebra de relaciones cualificadas para evaluar el resultado de las selecciones sobre los fragmentos.",
        "correct": true,
        "explanation": "Permite detectar contradicciones."
      },
      {
        "number": 18,
        "prompt": "Se cumple que \\\\(R\\ CP\\varnothing\\equiv R\\\\).",
        "correct": false,
        "explanation": "El resultado es vacío."
      },
      {
        "number": 19,
        "prompt": "Una cualificación contradictoria garantiza que la relación correspondiente es vacía.",
        "correct": true,
        "explanation": "Ninguna tupla puede satisfacerla."
      },
      {
        "number": 20,
        "prompt": "El criterio 4 puede aplicarse indiscriminadamente sobre cualquier relación fragmentada horizontalmente.",
        "correct": false,
        "explanation": "Debe cumplirse la condición de distribución."
      },
      {
        "number": 21,
        "prompt": "El cálculo distribuido de MAX requiere obtener los máximos locales.",
        "correct": true,
        "explanation": "Se obtiene el máximo de los máximos."
      },
      {
        "number": 22,
        "prompt": "El cálculo distribuido de AVG se realiza dividiendo la suma de las sumas locales entre el número de fragmentos.",
        "correct": false,
        "explanation": "Se divide entre el recuento global."
      },
      {
        "number": 23,
        "prompt": "El operador CUT permite simplificar consultas cuando los parámetros se conocen en tiempo de ejecución.",
        "correct": true,
        "explanation": "Es su finalidad."
      },
      {
        "number": 24,
        "prompt": "La programación dinámica tiene un coste de optimización aceptable cuando el número de relaciones es pequeño.",
        "correct": true,
        "explanation": "Resulta más costosa con muchas relaciones."
      },
      {
        "number": 25,
        "prompt": "Bajo la hipótesis de independencia, el factor de selectividad de una conjunción es la suma de los factores de selectividad de sus predicados.",
        "correct": false,
        "explanation": "Es el producto de las selectividades."
      }
    ]
  },
  {
    "title": "Simulacro 6",
    "questions": [
      {
        "number": 1,
        "prompt": "La estrategia que minimiza el coste total de una consulta distribuida no tiene por qué minimizar también su tiempo de respuesta.",
        "correct": true,
        "explanation": "Son objetivos de optimización diferentes."
      },
      {
        "number": 2,
        "prompt": "La ejecución en paralelo de operaciones debe contabilizarse en el coste total.",
        "correct": true,
        "explanation": "Se suma todo el procesamiento."
      },
      {
        "number": 3,
        "prompt": "La salida de la descomposición de consultas contiene necesariamente operaciones de intercambio de datos.",
        "correct": false,
        "explanation": "Esas operaciones se incorporan en la optimización global."
      },
      {
        "number": 4,
        "prompt": "La validación de consultas permite eliminar consultas cuyo procesamiento es innecesario.",
        "correct": true,
        "explanation": "Es uno de sus objetivos."
      },
      {
        "number": 5,
        "prompt": "La forma normal conjuntiva es siempre más eficiente que la forma normal disyuntiva.",
        "correct": false,
        "explanation": "Depende de la estructura de la consulta."
      },
      {
        "number": 6,
        "prompt": "Se cumple que \\\\(\\neg(p_1\\land p_2)\\equiv\\neg p_1\\lor\\neg p_2\\\\).",
        "correct": true,
        "explanation": "Ley de De Morgan."
      },
      {
        "number": 7,
        "prompt": "Si la cualificación de una consulta es contradictoria, su resultado no puede contener ninguna tupla.",
        "correct": true,
        "explanation": "Es imposible satisfacerla."
      },
      {
        "number": 8,
        "prompt": "La conmutatividad de los operadores binarios permite modificar la agrupación de operaciones sin intercambiar sus operandos.",
        "correct": false,
        "explanation": "Describe la asociatividad."
      },
      {
        "number": 9,
        "prompt": "La asociatividad de los productos naturales puede utilizarse para ejecutar primero las relaciones con selecciones más restrictivas.",
        "correct": true,
        "explanation": "Permite reorganizar el orden de los joins."
      },
      {
        "number": 10,
        "prompt": "Si el atributo utilizado en el predicado de selección no pertenece a la proyección final, no es posible introducir ninguna proyección antes de dicha selección.",
        "correct": false,
        "explanation": "Puede añadirse temporalmente ese atributo."
      },
      {
        "number": 11,
        "prompt": "La proyección sobre una unión es equivalente a la unión de las proyecciones correspondientes, si las operaciones están bien definidas.",
        "correct": true,
        "explanation": "Es una propiedad válida de la proyección."
      },
      {
        "number": 12,
        "prompt": "Identificar subexpresiones comunes exige que las operaciones tengan los mismos operandos y sean equivalentes.",
        "correct": true,
        "explanation": "Permite compartir resultados de operaciones."
      },
      {
        "number": 13,
        "prompt": "Se cumple que \\\\(SL_p(R)\\ UN\\ R\\equiv SL_p(R)\\\\).",
        "correct": false,
        "explanation": "El resultado es R."
      },
      {
        "number": 14,
        "prompt": "La cualificación de una relación describe exclusivamente los atributos que forman parte de su esquema.",
        "correct": false,
        "explanation": "Describe propiedades intensionales de las tuplas."
      },
      {
        "number": 15,
        "prompt": "En el álgebra de relaciones cualificadas, una proyección conserva la información intensional asociada a la relación.",
        "correct": true,
        "explanation": "Regla 2 de relaciones cualificadas."
      },
      {
        "number": 16,
        "prompt": "La cualificación resultante de la unión de dos relaciones cualificadas puede ser verdadera aunque una de las cualificaciones originales sea falsa.",
        "correct": true,
        "explanation": "La unión combina cualificaciones mediante OR."
      },
      {
        "number": 17,
        "prompt": "Se cumple que \\\\(R\\ SJ_F\\varnothing\\equiv R\\\\).",
        "correct": false,
        "explanation": "El resultado es vacío."
      },
      {
        "number": 18,
        "prompt": "La aplicación del criterio 2 puede aumentar inicialmente el número de operaciones de producto natural.",
        "correct": true,
        "explanation": "Genera combinaciones de fragmentos."
      },
      {
        "number": 19,
        "prompt": "El criterio 3 permite eliminar productos naturales incompatibles después de distribuirlos respecto a la unión.",
        "correct": true,
        "explanation": "Elimina joins contradictorios."
      },
      {
        "number": 20,
        "prompt": "La reducción de la fragmentación vertical exige conservar siempre todos los fragmentos que contienen la clave primaria.",
        "correct": false,
        "explanation": "Se conservan solo los fragmentos necesarios."
      },
      {
        "number": 21,
        "prompt": "El operador GB permite representar una función de conjunto sin atributos de agrupación.",
        "correct": true,
        "explanation": "Por ejemplo, AVG sobre toda una relación."
      },
      {
        "number": 22,
        "prompt": "Si un mismo grupo está repartido entre varios fragmentos, la unión directa de las agrupaciones locales garantiza el resultado global correcto.",
        "correct": false,
        "explanation": "Sería necesario combinar los resultados parciales."
      },
      {
        "number": 23,
        "prompt": "Una relación temporal utilizada en consultas paramétricas puede almacenar el resultado de selecciones independientes de los parámetros.",
        "correct": true,
        "explanation": "Evita repetir esas selecciones."
      },
      {
        "number": 24,
        "prompt": "El espacio de búsqueda está constituido por árboles de operadores equivalentes obtenidos aplicando reglas de transformación.",
        "correct": true,
        "explanation": "Definición del espacio de búsqueda."
      },
      {
        "number": 25,
        "prompt": "Las estadísticas sobre las relaciones base permiten estimar el tamaño de las relaciones intermedias.",
        "correct": true,
        "explanation": "Facilitan la evaluación de los costes."
      }
    ]
  },
  {
    "title": "Simulacro 7",
    "questions": [
      {
        "number": 1,
        "prompt": "La localidad central realiza tanto la localización de datos como la optimización global.",
        "correct": true,
        "explanation": "Ambas son etapas centrales."
      },
      {
        "number": 2,
        "prompt": "La optimización local genera la consulta algebraica simplificada sobre el esquema lógico global.",
        "correct": false,
        "explanation": "Genera subconsultas locales optimizadas."
      },
      {
        "number": 3,
        "prompt": "Las operaciones de comunicación forman parte del coste total de una consulta distribuida.",
        "correct": true,
        "explanation": "Se incluye el coste de comunicación."
      },
      {
        "number": 4,
        "prompt": "La forma normal disyuntiva puede contener varias apariciones de un mismo predicado.",
        "correct": true,
        "explanation": "Puede replicar predicados."
      },
      {
        "number": 5,
        "prompt": "La validación de consultas se ocupa únicamente de comprobar la existencia de las relaciones utilizadas.",
        "correct": false,
        "explanation": "También comprueba atributos, tipos y aspectos semánticos."
      },
      {
        "number": 6,
        "prompt": "Se cumple que \\\\(p\\land false\\equiv false\\\\).",
        "correct": true,
        "explanation": "Regla de idempotencia 5."
      },
      {
        "number": 7,
        "prompt": "Se cumple que \\\\(p_1\\land(p_1\\lor p_2)\\equiv p_1\\land p_2\\\\).",
        "correct": false,
        "explanation": "El resultado es \\\\(p_1\\\\)."
      },
      {
        "number": 8,
        "prompt": "Se cumple que \\\\(SL_p(SL_q(R))\\equiv SL_q(SL_p(R))\\\\).",
        "correct": true,
        "explanation": "Las selecciones pueden combinarse e intercambiarse."
      },
      {
        "number": 9,
        "prompt": "La conmutatividad del producto cartesiano permite intercambiar sus relaciones de entrada.",
        "correct": true,
        "explanation": "Es una operación conmutativa."
      },
      {
        "number": 10,
        "prompt": "Las selecciones que afectan simultáneamente a atributos de dos relaciones pueden desplazarse siempre hasta cualquiera de ellas.",
        "correct": false,
        "explanation": "Deben estar disponibles todos los atributos del predicado."
      },
      {
        "number": 11,
        "prompt": "La heurística de transformación intenta reducir tanto la cardinalidad como la longitud de las tuplas de las relaciones intermedias.",
        "correct": true,
        "explanation": "Mediante selecciones y proyecciones."
      },
      {
        "number": 12,
        "prompt": "Toda operación de producto cartesiano puede sustituirse por un producto natural aplicando la heurística de transformación.",
        "correct": false,
        "explanation": "Se necesita una condición de reunión apropiada."
      },
      {
        "number": 13,
        "prompt": "Se cumple que \\\\(R\\ UN\\ R\\equiv R\\\\).",
        "correct": true,
        "explanation": "Propiedad de la unión."
      },
      {
        "number": 14,
        "prompt": "Se cumple que \\\\(SL\\_{p_1}(R)\\ DF\\ SL\\_{p_2}(R)\\equiv SL\\_{\\neg p_1\\land p_2}(R)\\\\).",
        "correct": false,
        "explanation": "Es \\\\(p_1\\land\\neg p_2\\\\)."
      },
      {
        "number": 15,
        "prompt": "La cualificación de una diferencia coincide con la cualificación de su primer operando.",
        "correct": true,
        "explanation": "Regla 4 de relaciones cualificadas."
      },
      {
        "number": 16,
        "prompt": "La cualificación de un producto cartesiano es \\\\(q_R\\lor q_S\\\\).",
        "correct": false,
        "explanation": "Se utiliza AND."
      },
      {
        "number": 17,
        "prompt": "Se cumple que \\\\(PJ_A(\\varnothing)\\equiv\\varnothing\\\\).",
        "correct": true,
        "explanation": "Proyectar una relación vacía produce otra vacía."
      },
      {
        "number": 18,
        "prompt": "La ausencia de contradicciones en una cualificación garantiza que la relación contiene al menos una tupla.",
        "correct": false,
        "explanation": "Ser compatible no garantiza la existencia de datos."
      },
      {
        "number": 19,
        "prompt": "El criterio 2 se basa en la distributividad del producto natural respecto a la unión.",
        "correct": true,
        "explanation": "Es su fundamento."
      },
      {
        "number": 20,
        "prompt": "En la reducción de la fragmentación horizontal pueden eliminarse fragmentos derivados mediante información intensional sobre otras relaciones.",
        "correct": true,
        "explanation": "Pueden utilizarse propiedades derivadas e inferencia."
      },
      {
        "number": 21,
        "prompt": "La cláusula HAVING se representa mediante una selección aplicada antes de la agrupación.",
        "correct": false,
        "explanation": "Se aplica después de agrupar."
      },
      {
        "number": 22,
        "prompt": "Para obtener el COUNT global basta con sumar los COUNT locales de los fragmentos que constituyen una partición de los datos.",
        "correct": true,
        "explanation": "Es el cálculo distribuido de COUNT."
      },
      {
        "number": 23,
        "prompt": "Una estrategia de búsqueda aleatoria puede comenzar a partir de un plan obtenido mediante un algoritmo avaricioso.",
        "correct": true,
        "explanation": "Es una forma de generar planes iniciales."
      },
      {
        "number": 24,
        "prompt": "El tiempo necesario para iniciar y recibir un mensaje es independiente, en el modelo de coste del tema, del número de bytes transmitidos en ese mensaje.",
        "correct": true,
        "explanation": "El término \\\\(T\\_{MSG}\\\\) es fijo por mensaje."
      },
      {
        "number": 25,
        "prompt": "El factor de selectividad de un semijoin se calcula utilizando la cardinalidad de la proyección sobre el atributo de reunión de su segundo operando.",
        "correct": true,
        "explanation": "Se divide por la cardinalidad del dominio del atributo."
      }
    ]
  },
  {
    "title": "Simulacro 8",
    "questions": [
      {
        "number": 1,
        "prompt": "Una estrategia de ejecución que produzca el resultado correcto de una consulta es necesariamente una estrategia óptima.",
        "correct": false,
        "explanation": "Ser correcta no implica ser eficiente."
      },
      {
        "number": 2,
        "prompt": "El coste de optimización puede justificar que no se explore todo el espacio de búsqueda.",
        "correct": true,
        "explanation": "Una búsqueda exhaustiva puede resultar prohibitiva."
      },
      {
        "number": 3,
        "prompt": "La salida de la localización de datos constituye la entrada de la optimización global.",
        "correct": true,
        "explanation": "Es el orden de las etapas."
      },
      {
        "number": 4,
        "prompt": "Dos consultas con cualificaciones lógicamente equivalentes pueden presentar diferentes formas de procesamiento.",
        "correct": true,
        "explanation": "La representación afecta a las alternativas de ejecución."
      },
      {
        "number": 5,
        "prompt": "La forma normal disyuntiva elimina la necesidad de realizar operaciones de unión.",
        "correct": false,
        "explanation": "Puede generar subconsultas enlazadas por uniones."
      },
      {
        "number": 6,
        "prompt": "Se cumple que \\\\((p_1\\land p_2)\\lor p_1\\equiv p_1\\\\).",
        "correct": true,
        "explanation": "Absorción."
      },
      {
        "number": 7,
        "prompt": "Se cumple que \\\\(\\neg(p_1\\lor p_2)\\equiv\\neg p_1\\land\\neg p_2\\\\).",
        "correct": true,
        "explanation": "Ley de De Morgan."
      },
      {
        "number": 8,
        "prompt": "Una consulta que contiene un atributo inexistente es necesariamente incorrecta desde el punto de vista léxico y sintáctico.",
        "correct": false,
        "explanation": "Puede estar bien escrita, pero ser de tipo incorrecto."
      },
      {
        "number": 9,
        "prompt": "En la regla 3 de transformación, la proyección exterior puede contener atributos que no pertenecen a la proyección interior.",
        "correct": false,
        "explanation": "Debe cumplirse la inclusión de atributos."
      },
      {
        "number": 10,
        "prompt": "Se cumple que \\\\(SL_p(R\\ DF\\ S)\\equiv SL_p(R)\\ DF\\ SL_p(S)\\\\), para relaciones compatibles y un predicado aplicable a ambas.",
        "correct": true,
        "explanation": "La selección distribuye respecto a la diferencia."
      },
      {
        "number": 11,
        "prompt": "Una proyección puede desplazarse por debajo de un producto natural sin conservar los atributos de reunión, siempre que dichos atributos no aparezcan en el resultado final.",
        "correct": false,
        "explanation": "Los atributos de reunión deben conservarse."
      },
      {
        "number": 12,
        "prompt": "El hecho de desplazar una selección hacia las hojas no implica modificar el resultado de la consulta si se satisfacen las condiciones de la regla aplicada.",
        "correct": true,
        "explanation": "Las transformaciones son equivalencias."
      },
      {
        "number": 13,
        "prompt": "En una expresión de álgebra relacional, una diferencia de dos relaciones puede sustituirse siempre por una selección sobre la primera relación.",
        "correct": false,
        "explanation": "Solo bajo determinadas condiciones."
      },
      {
        "number": 14,
        "prompt": "En el álgebra de relaciones cualificadas, el resultado de una selección satisface tanto el predicado de selección como la cualificación original.",
        "correct": true,
        "explanation": "La cualificación es \\\\(F\\land q_R\\\\)."
      },
      {
        "number": 15,
        "prompt": "La unión de dos relaciones con cualificaciones mutuamente contradictorias es necesariamente vacía.",
        "correct": false,
        "explanation": "La unión combina las cualificaciones mediante OR."
      },
      {
        "number": 16,
        "prompt": "Un producto natural puede tener una cualificación contradictoria aunque las cualificaciones de sus dos operandos sean individualmente satisfacibles.",
        "correct": true,
        "explanation": "La condición de reunión puede hacerlas incompatibles."
      },
      {
        "number": 17,
        "prompt": "El criterio 1 utiliza la distributividad del producto natural respecto a la unión.",
        "correct": false,
        "explanation": "Esa propiedad corresponde al criterio 2."
      },
      {
        "number": 18,
        "prompt": "Se cumple que \\\\(R\\ DF\\varnothing\\equiv R\\\\).",
        "correct": true,
        "explanation": "Restar el vacío no modifica la relación."
      },
      {
        "number": 19,
        "prompt": "La fragmentación horizontal derivada impide que se puedan aplicar los criterios de reducción 2 y 3.",
        "correct": false,
        "explanation": "Los criterios también son aplicables."
      },
      {
        "number": 20,
        "prompt": "La información intensional adicional puede permitir eliminar fragmentos que no se eliminarían considerando únicamente sus predicados de fragmentación.",
        "correct": true,
        "explanation": "Es el objetivo de la inferencia."
      },
      {
        "number": 21,
        "prompt": "El cálculo distribuido de una función de conjunto exige siempre que dicha función sea aplicada de forma idéntica en cada fragmento y sobre los resultados parciales.",
        "correct": false,
        "explanation": "AVG, por ejemplo, utiliza SUM y COUNT."
      },
      {
        "number": 22,
        "prompt": "El criterio 4 permite evitar la reconstrucción global previa cuando cada grupo completo está contenido en un único fragmento.",
        "correct": true,
        "explanation": "Cada agrupación puede calcularse localmente."
      },
      {
        "number": 23,
        "prompt": "Las consultas paramétricas no pueden simplificarse hasta que se conocen todos los valores de sus parámetros.",
        "correct": false,
        "explanation": "Pueden realizarse simplificaciones independientes de los parámetros."
      },
      {
        "number": 24,
        "prompt": "La programación dinámica elimina determinados planes parciales antes de construir todos los planes completos.",
        "correct": true,
        "explanation": "Se podan planes parciales."
      },
      {
        "number": 25,
        "prompt": "El factor de selectividad de una selección de igualdad se estima utilizando el número de valores distintos del atributo en la relación.",
        "correct": true,
        "explanation": "Se utiliza \\\\(card(PJ_A(R))\\\\)."
      }
    ]
  },
  {
    "title": "Simulacro 9",
    "questions": [
      {
        "number": 1,
        "prompt": "Dos estrategias de ejecución equivalentes pueden tener distinto coste total y distinto tiempo de respuesta.",
        "correct": true,
        "explanation": "La equivalencia no implica igualdad de costes."
      },
      {
        "number": 2,
        "prompt": "El procesamiento distribuido de consultas no necesita considerar el volumen de datos transferidos entre localidades.",
        "correct": false,
        "explanation": "Es un factor importante de optimización."
      },
      {
        "number": 3,
        "prompt": "La expresión canónica de una consulta fragmentada es necesariamente la expresión más eficiente sobre los fragmentos.",
        "correct": false,
        "explanation": "Posteriormente puede reducirse."
      },
      {
        "number": 4,
        "prompt": "La descomposición de consultas puede realizarse sin conocer la fragmentación de las relaciones.",
        "correct": true,
        "explanation": "Utiliza el esquema lógico global."
      },
      {
        "number": 5,
        "prompt": "La forma normal conjuntiva y la forma normal disyuntiva de una misma cualificación deben ser lógicamente equivalentes.",
        "correct": true,
        "explanation": "Conservan el significado lógico."
      },
      {
        "number": 6,
        "prompt": "Se cumple que \\\\(p_1\\lor(p_1\\land p_2)\\equiv p_1\\lor p_2\\\\).",
        "correct": false,
        "explanation": "El resultado es \\\\(p_1\\\\)."
      },
      {
        "number": 7,
        "prompt": "Se cumple que \\\\((p\\land q)\\lor(p\\land\\neg q)\\equiv p\\\\).",
        "correct": true,
        "explanation": "Se factoriza p y se aplica \\\\(q\\lor\\neg q=true\\\\)."
      },
      {
        "number": 8,
        "prompt": "La idempotencia de operadores unarios permite agrupar varias selecciones en una sola selección conjuntiva.",
        "correct": true,
        "explanation": "Regla 3 de transformación."
      },
      {
        "number": 9,
        "prompt": "En la heurística de transformación, las proyecciones se desplazan hacia las hojas para reducir exclusivamente el número de tuplas.",
        "correct": false,
        "explanation": "Reducen principalmente el número de atributos."
      },
      {
        "number": 10,
        "prompt": "Si dos nodos del árbol de operadores representan la misma operación, siempre pueden compartir el mismo resultado, aunque tengan operandos diferentes.",
        "correct": false,
        "explanation": "También deben considerarse los operandos."
      },
      {
        "number": 11,
        "prompt": "Se cumple que \\\\(SL_p(R)\\ DF\\ SL_p(R)\\equiv\\varnothing\\\\).",
        "correct": true,
        "explanation": "Una relación menos sí misma es vacía."
      },
      {
        "number": 12,
        "prompt": "En el álgebra de relaciones cualificadas, la diferencia de dos relaciones conserva únicamente las tuplas de la primera relación que no pertenecen a la segunda.",
        "correct": true,
        "explanation": "Es la semántica de la diferencia."
      },
      {
        "number": 13,
        "prompt": "La cualificación de un producto natural es la disyunción de las cualificaciones de sus operandos junto con la condición de reunión.",
        "correct": false,
        "explanation": "Se combinan mediante AND."
      },
      {
        "number": 14,
        "prompt": "En el álgebra de relaciones cualificadas, el hecho de conservar \\\\(q_R\\\\) como cualificación de \\\\(R\\ DF\\ S\\\\) implica que el resultado coincide con R.",
        "correct": false,
        "explanation": "Conserva la cualificación, no necesariamente todas las tuplas."
      },
      {
        "number": 15,
        "prompt": "Se cumple que \\\\(SL_F(\\varnothing)\\equiv\\varnothing\\\\).",
        "correct": true,
        "explanation": "Seleccionar sobre el vacío produce vacío."
      },
      {
        "number": 16,
        "prompt": "El criterio 3 puede aplicarse sobre un producto natural entre fragmentos aunque previamente no haya sido necesario aplicar el criterio 2.",
        "correct": true,
        "explanation": "Puede haber joins entre fragmentos directamente."
      },
      {
        "number": 17,
        "prompt": "Una selección aplicada sobre un fragmento cuya cualificación implica el predicado de selección no elimina ninguna de sus tuplas.",
        "correct": true,
        "explanation": "Todas las tuplas satisfacen la selección."
      },
      {
        "number": 18,
        "prompt": "Para eliminar un fragmento vertical basta con comprobar que no contiene ningún atributo solicitado en la proyección final, independientemente de las condiciones de selección y reunión.",
        "correct": false,
        "explanation": "Puede contener atributos necesarios para otras operaciones."
      },
      {
        "number": 19,
        "prompt": "El cálculo distribuido permite reducir la cantidad de información que debe transferirse entre localidades.",
        "correct": true,
        "explanation": "Se transfieren resultados parciales."
      },
      {
        "number": 20,
        "prompt": "SUM y MIN tienen cálculo distribuido mediante la aplicación de la misma función sobre sus respectivos resultados parciales.",
        "correct": true,
        "explanation": "Suma de sumas y mínimo de mínimos."
      },
      {
        "number": 21,
        "prompt": "Para obtener una agrupación global cuando los grupos están repartidos entre fragmentos, siempre basta con aplicar el criterio 4.",
        "correct": false,
        "explanation": "Deben combinarse los resultados parciales apropiadamente."
      },
      {
        "number": 22,
        "prompt": "El operador CUT permite evitar en tiempo de ejecución el procesamiento de determinados fragmentos sin conocer previamente los valores concretos de los parámetros durante la compilación.",
        "correct": true,
        "explanation": "Es la finalidad del operador CUT."
      },
      {
        "number": 23,
        "prompt": "La estrategia avariciosa y la programación dinámica exploran necesariamente el mismo número de planes de ejecución.",
        "correct": false,
        "explanation": "La programación dinámica explora más alternativas."
      },
      {
        "number": 24,
        "prompt": "La forma de los árboles de join puede influir en el grado de paralelismo.",
        "correct": true,
        "explanation": "Los árboles tupidos favorecen operaciones independientes."
      },
      {
        "number": 25,
        "prompt": "El producto cartesiano de dos relaciones tiene como cardinalidad el producto de sus cardinalidades.",
        "correct": true,
        "explanation": "Cada tupla se combina con todas las del otro operando."
      }
    ]
  },
  {
    "title": "Simulacro 10",
    "questions": [
      {
        "number": 1,
        "prompt": "El procesador de consultas necesita conocer los fragmentos concretos de las relaciones para realizar la descomposición de una consulta.",
        "correct": false,
        "explanation": "La fragmentación se considera en la localización."
      },
      {
        "number": 2,
        "prompt": "El coste total y el tiempo de respuesta de una consulta pueden coincidir cuando no existe procesamiento ni comunicación en paralelo.",
        "correct": true,
        "explanation": "Los tiempos pueden coincidir si todo es secuencial."
      },
      {
        "number": 3,
        "prompt": "El objetivo de la optimización de consultas distribuidas es determinar una estrategia cercana a la óptima, debido al coste de encontrar la estrategia óptima.",
        "correct": true,
        "explanation": "Encontrar la estrategia óptima es NP-duro."
      },
      {
        "number": 4,
        "prompt": "La localidad en la que se realiza la optimización local es necesariamente la localidad desde la que el usuario formula la consulta.",
        "correct": false,
        "explanation": "Se realiza en las localidades correspondientes."
      },
      {
        "number": 5,
        "prompt": "La replicación de predicados es un inconveniente exclusivo de la forma normal disyuntiva.",
        "correct": false,
        "explanation": "La FNC también puede replicar predicados."
      },
      {
        "number": 6,
        "prompt": "Una expresión lógica que contiene simultáneamente un predicado y su negación es necesariamente contradictoria.",
        "correct": false,
        "explanation": "Por ejemplo, \\\\(p\\lor\\neg p\\\\) es verdadero."
      },
      {
        "number": 7,
        "prompt": "La validación de una consulta puede rechazarla aunque sea léxica y sintácticamente correcta.",
        "correct": true,
        "explanation": "Puede ser de tipo o semánticamente incorrecta."
      },
      {
        "number": 8,
        "prompt": "Se cumple que \\\\(SL\\_{p_1\\land p_2}(R)\\equiv SL\\_{p_1}(R)\\ UN\\ SL\\_{p_2}(R)\\\\).",
        "correct": false,
        "explanation": "La unión corresponde a una disyunción."
      },
      {
        "number": 9,
        "prompt": "La conmutatividad de selección con operadores binarios permite realizar determinadas selecciones antes de combinar las relaciones.",
        "correct": true,
        "explanation": "Si el predicado es aplicable al operando correspondiente."
      },
      {
        "number": 10,
        "prompt": "La aplicación de una proyección antes de un join puede reducir el volumen de datos transferidos sin reducir necesariamente el número de tuplas.",
        "correct": true,
        "explanation": "Reduce la longitud de las tuplas."
      },
      {
        "number": 11,
        "prompt": "Identificar subexpresiones comunes es una tarea equivalente a eliminar todas las operaciones repetidas, independientemente de las relaciones sobre las que se aplican.",
        "correct": false,
        "explanation": "Los operandos deben ser equivalentes."
      },
      {
        "number": 12,
        "prompt": "Se cumple que \\\\(R\\ DF\\ SL\\_{\\neg p}(R)\\equiv SL_p(R)\\\\), bajo la lógica clásica del tema.",
        "correct": true,
        "explanation": "Se conserva la parte de R que satisface p."
      },
      {
        "number": 13,
        "prompt": "Una relación cualificada puede estar vacía aunque su cualificación no sea contradictoria.",
        "correct": true,
        "explanation": "Una cualificación satisfacible no garantiza que existan tuplas."
      },
      {
        "number": 14,
        "prompt": "La cualificación de la relación resultante de una proyección debe eliminar necesariamente toda referencia a los atributos que no aparecen en la proyección.",
        "correct": false,
        "explanation": "Según la regla 2, se conserva la información intensional."
      },
      {
        "number": 15,
        "prompt": "En el álgebra de relaciones cualificadas, los operadores producto natural y semijoin tienen la misma regla de composición de cualificaciones.",
        "correct": true,
        "explanation": "Ambas emplean \\\\(F\\land q_R\\land q_S\\\\)."
      },
      {
        "number": 16,
        "prompt": "Si las cualificaciones de dos fragmentos son diferentes, el producto natural de ambos fragmentos es necesariamente vacío.",
        "correct": false,
        "explanation": "Diferentes no significa contradictorias."
      },
      {
        "number": 17,
        "prompt": "La aplicación del criterio 2, por sí sola, no garantiza que el número de productos naturales disminuya.",
        "correct": true,
        "explanation": "Puede aumentar el número de joins."
      },
      {
        "number": 18,
        "prompt": "Para eliminar un fragmento vertical es suficiente con que su cualificación sea diferente de la cualificación de otro fragmento vertical.",
        "correct": false,
        "explanation": "Se eliminan según los atributos necesarios."
      },
      {
        "number": 19,
        "prompt": "El cálculo distribuido de AVG puede realizarse aunque los fragmentos contengan diferentes cantidades de elementos.",
        "correct": true,
        "explanation": "SUM y COUNT permiten ponderar correctamente."
      },
      {
        "number": 20,
        "prompt": "En la representación algebraica de una consulta, las condiciones de HAVING pueden depender del resultado de las funciones de conjunto.",
        "correct": true,
        "explanation": "Se evalúan después de la agrupación."
      },
      {
        "number": 21,
        "prompt": "Si una consulta paramétrica contiene también predicados constantes, estos deben evaluarse necesariamente en cada nueva activación de la consulta.",
        "correct": false,
        "explanation": "Pueden utilizarse relaciones temporales."
      },
      {
        "number": 22,
        "prompt": "Las estrategias de búsqueda aleatorias intentan mejorar un plan visitando planes vecinos obtenidos mediante transformaciones.",
        "correct": true,
        "explanation": "Es el funcionamiento de la búsqueda aleatoria."
      },
      {
        "number": 23,
        "prompt": "El factor de selectividad de una disyunción de dos predicados independientes se obtiene sumando sus selectividades sin realizar ninguna corrección.",
        "correct": false,
        "explanation": "Hay que restar la intersección estimada."
      },
      {
        "number": 24,
        "prompt": "En el modelo de estimación del tema, el factor de selectividad del semijoin permite estimar la cardinalidad del resultado a partir de la cardinalidad de su primer operando.",
        "correct": true,
        "explanation": "\\\\(card(R\\ SJ\\ S)=SFSJ\\cdot card(R)\\\\)."
      },
      {
        "number": 25,
        "prompt": "La suma de las cardinalidades de dos relaciones compatibles constituye un límite inferior de la cardinalidad de su unión.",
        "correct": false,
        "explanation": "Constituye un límite superior."
      }
    ]
  }
];

