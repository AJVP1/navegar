import { DocsLayout } from "../layout/Docs.tsx";
import { TableOfContents } from "../components/TableOfContents.tsx";
import modulosData from "../data/modulos.json";
import Note from "../components/Notes.tsx";

export const CartasNauticas = () => {
  return (
    <DocsLayout
      toc={<TableOfContents items={modulosData.sidebar[0].items[6].toc} />}
    >
      <h1 className="text-4xl font-extrabold tracking-tight text-(--color-primary) mb-4">
        Cartas náuticas
      </h1>

      <p className="text-xl text-[#757575] leading-relaxed">
        Las cartas náuticas son documentos esenciales para la navegación.
        Permiten interpretar profundidades, símbolos, colores, rumbos,
        distancias, posiciones y ayudas a la navegación.
      </p>

      <h2
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
        id="atlas-cartografico"
      >
        Atlas cartográfico y escalas
      </h2>

      <p className="text-base leading-7 text-[#141414] my-2">
        El atlas cartográfico reúne cartas de distintas zonas y escalas. La
        escala indica la relación entre una medida tomada en la carta y la
        distancia real.
      </p>

      <ul className="list-disc text-sm md:text-base lg:text-lg mt-3 md:mt-4 pl-6 md:pl-8">
        <li className="text-base leading-7 text-[#141414] my-2">
          Carta general: muestra una zona amplia con menor detalle.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Cuarterón: carta de detalle, usada para zonas reducidas como puertos o
          accesos.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Escala 1:100.000: 1 cm en la carta representa 100.000 cm en la
          realidad.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Escala 1:7.500: 1 cm en la carta representa 7.500 cm reales.
        </li>
      </ul>

      <h2
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
        id="informacion-carta-nautica"
      >
        Información de la carta
      </h2>

      <p className="text-base leading-7 text-[#141414] my-2">
        En una carta náutica se encuentra información sobre profundidades,
        canales, boyas, peligros, zonas restringidas, puertos, escalas,
        coordenadas, rumbos, luces, colores y abreviaturas.
      </p>

      <ul className="list-disc text-sm md:text-base lg:text-lg mt-3 md:mt-4 pl-6 md:pl-8">
        <li className="text-base leading-7 text-[#141414] my-2">
          Nombre y número de la carta.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Escala de trabajo.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Fecha de edición y correcciones.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Profundidades y sondajes.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Señalización marítima y balizamiento.
        </li>
      </ul>

      <h2
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
        id="canales"
      >
        Canales y Canal Mitre
      </h2>

      <p className="text-base leading-7 text-[#141414] my-2">
        Los canales son zonas con más profundidad, pensadas para barcos que
        calan mucho (cargueros). En la zona de Buenos Aires el canal importante
        es el Canal Mitre, dragado para permitir que buques entren/salgan del
        puerto y luego tomen el Paraná hacia el norte (por ejemplo, hasta
        Rosario).
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Los canales se marcan con boyas laterales:
      </p>

      <ul className="list-disc pl-6 my-2 text-base leading-7 text-[#141414]">
        <li>Una hilera roja en un lado del canal.</li>
        <li>Una hilera verde en el otro lado.</li>
      </ul>

      <p className="text-base leading-7 text-[#141414] my-2">
        Los barcos grandes deben navegar entre rojas y verdes. Salirse del canal
        puede llevar a aguas muy bajas (2-3 m), lo que puede encallar o dañar el
        buque.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        En navegación mercante, por norma suele intervenir un práctico (piloto
        local) para entrar/salir de zonas portuarias. En navegación deportiva,
        normalmente no.
      </p>

      <h2
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
        id="h-5000"
      >
        Publicación H-5000
      </h2>

      <p className="text-base leading-7 text-[#141414] my-2">
        El SHN publica el H 5000, llamado "Patrón de signos y abreviaturas", que
        funciona como un diccionario para interpretar símbolos de cartas (faros,
        arrecifes, pecios, etc.). Es útil cuando navegás en una zona nueva y
        encontrás símbolos desconocidos.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        En la carta aparecen vectores (flechitas) que indican la dirección y
        velocidad media de la corriente:
      </p>

      <ul className="list-disc pl-6 my-2 text-base leading-7 text-[#141414]">
        <li>
          Flujo: cuando el agua sube (marea creciente) y empuja hacia el
          Delta/islas.
        </li>
        <li>Reflujo: cuando el agua baja (marea bajante).</li>
      </ul>

      <p className="text-base leading-7 text-[#141414] my-2">
        En el Río de la Plata (estuario) el nivel sube y baja aproximadamente
        cada 6 horas:
      </p>

      <ul className="list-disc pl-6 my-2 text-base leading-7 text-[#141414]">
        <li>Pleamar: nivel máximo.</li>
        <li>Bajamar: nivel mínimo.</li>
      </ul>

      <p className="text-base leading-7 text-[#141414] my-2">
        En promedio hay dos pleamares y dos bajamares por día.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Un símbolo tipo "numeral" (#) indica fondo sucio: puede haber obstáculos
        (anclas perdidas, cadenas, hierros). Se puede navegar por encima, pero
        no conviene fondear porque el ancla puede engancharse.
      </p>

      <h2
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
        id="senalizacion-luminosa"
      >
        Señalización luminosa
      </h2>

      <p className="text-base leading-7 text-[#141414] my-2">
        Elementos principales
      </p>

      <ul className="list-disc pl-6 my-2 text-base leading-7 text-[#141414]">
        <li>
          Faro: construcción importante en tierra; por definición, tiene luz.
          Faro suele representarse con símbolo de estrella.
        </li>
        <li>
          Boya: flota, amarrada a un muerto; puede ser luminosa o "ciega" (sin
          luz). Suele representarse con símbolo de gotita.
        </li>
        <li>
          Baliza: estructura fija (no flota), pequeña, en costa o clavada en el
          río; puede ser luminosa o no. Baliza suele representarse con un
          asterisco/estrella chica y abreviatura.
        </li>
      </ul>

      <Note title="La carta puede indicar" icon="info">
        <ul className="list-disc pl-4 mt-1 space-y-1">
          <li>Color y ritmo: "luz roja que destella cada 9 s" (ejemplo).</li>
          <li>
            Altura: ej. 34 m (referida al nivel medio de mareas, no a la base
            del edificio).
          </li>
          <li>
            Alcance: ej. 7,8 millas (cuánto se ve la luz en condiciones
            normales).
          </li>
        </ul>
      </Note>

      <h2
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
        id="regimenes-de-luz"
      >
        Regímenes de luz
      </h2>

      <p className="text-base leading-7 text-[#141414] my-2">
        El régimen de luz describe cómo se comporta una señal luminosa. Gracias
        a ese patrón, una boya, faro o baliza puede identificarse durante la
        noche.
      </p>

      <ul className="list-disc text-sm md:text-base lg:text-lg mt-3 md:mt-4 pl-6 md:pl-8">
        <li className="text-base leading-7 text-[#141414] my-2">
          Fija: luz continua.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Destellante: luz con destellos separados por intervalos de oscuridad.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Ocultante: permanece encendida más tiempo del que permanece apagada.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Isofásica: igual duración de luz y oscuridad.
        </li>
      </ul>

      <h2
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
        id="latitud-longitud"
      >
        Latitud y longitud
      </h2>

      <p className="text-base leading-7 text-[#141414] my-2">
        Es el sistema de coordenadas geográficas que permite determinar con
        exactitud cualquier punto de la Tierra. Gracias a este sistema, por
        ejemplo, un barco en emergencia puede enviar sus coordenadas de latitud
        y longitud y ser ubicado desde cualquier parte del mundo.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Si cortamos la Tierra con un plano perpendicular al eje terrestre y que
        pase por el centro, ese corte divide la esfera en dos partes iguales: el
        hemisferio norte y el hemisferio sur. La circunferencia que resulta de
        ese corte se llama ecuador.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        El ecuador es un paralelo, y además es el paralelo más grande. Todos los
        demás paralelos se obtienen con planos también perpendiculares al eje
        terrestre, pero que no pasan por el centro. Por eso, a medida que nos
        acercamos a los polos, los paralelos son cada vez más pequeños.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        El ecuador es el único círculo máximo, es decir, la vuelta al mundo más
        grande posible. Todos los demás paralelos son círculos menores. Dar la
        vuelta al mundo siguiendo el ecuador es la vuelta máxima; hacerlo
        siguiendo otros paralelos implica recorridos cada vez más cortos,
        especialmente cerca de los polos.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        El ecuador es fundamental para la latitud. Un punto ubicado sobre el
        ecuador tiene latitud 0°. A medida que nos desplazamos hacia el norte o
        hacia el sur, la latitud aumenta.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Las latitudes se miden en el sistema sexagesimal, es decir, en grados,
        minutos y segundos:
      </p>

      <ul className="list-disc pl-6 my-2 text-base leading-7 text-[#141414]">
        <li>1 grado (°) = 60 minutos (')</li>
        <li>1 minuto (') = 60 segundos (")</li>
      </ul>

      <p className="text-base leading-7 text-[#141414] my-2">
        Por ejemplo: 34° 20' 24" Sur.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        La latitud es un ángulo: el ángulo entre el plano del ecuador y el plano
        del paralelo donde se encuentra el punto. El vértice de ese ángulo está
        en el centro de la Tierra.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        La latitud máxima es 90°, que corresponde a los polos norte y sur. Un
        punto en el hemisferio norte tendrá latitud positiva (N), mientras que
        un punto en el hemisferio sur tendrá latitud negativa (S).
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Para la longitud, se utiliza un sistema similar. La Tierra se divide en
        dos hemisferios: este y oeste, utilizando el meridiano de Greenwich como
        referencia (longitud 0°). A medida que nos desplazamos hacia el este o
        hacia el oeste, la longitud aumenta.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Las longitudes también se miden en grados, minutos y segundos:
      </p>

      <ul className="list-disc pl-6 my-2 text-base leading-7 text-[#141414]">
        <li>1 grado (°) = 60 minutos (')</li>
        <li>1 minuto (') = 60 segundos (")</li>
      </ul>

      <p className="text-base leading-7 text-[#141414] my-2">
        La longitud máxima es 180°, que corresponde a la línea internacional de
        cambio de fecha. Un punto en el hemisferio este tendrá longitud positiva
        (E), mientras que un punto en el hemisferio oeste tendrá longitud
        negativa (W).
      </p>

      <h3 className="text-1xl font-bold mt-8 mb-3 text-[#141414]">
        En las cartas náuticas:
      </h3>

      <ul className="list-disc pl-6 my-2 text-base leading-7 text-[#141414]">
        <li>La escala vertical corresponde a las latitudes.</li>
        <li>La escala horizontal corresponde a las longitudes.</li>
        <li>Las líneas horizontales son paralelos.</li>
        <li>Las líneas verticales son meridianos.</li>
      </ul>

      <p className="text-base leading-7 text-[#141414] my-2">
        Para obtener la latitud y longitud de un punto en una carta, se debe
        proyectar ese punto en forma perpendicular hacia las escalas
        correspondientes. Para evitar errores, lo ideal es usar una regla o
        escuadra.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Cada grado está dividido en minutos, y cada minuto se divide en partes
        iguales. En la carta, un minuto suele dividirse en cinco partes, y como
        un minuto tiene 60 segundos, cada una de esas partes representa 12
        segundos (12, 24, 36, 48).
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Si el punto cae entre dos marcas, se puede interpolar el valor. Por
        ejemplo, entre 24 y 36 segundos, el valor intermedio sería 30 segundos.
      </p>

      <h2
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
        id="distancia"
      >
        Distancia
      </h2>

      <p className="text-base leading-7 text-[#141414] my-2">
        El otro ejercicio que debe saber hacer un timonel es medir en la carta
        una cierta distancia.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Por ejemplo, el barco está en un cierto lugar. Yo ubico mis posiciones y
        quiero ver desde ese lugar, por ejemplo puede ser el puerto del cual
        salgo, qué distancia tengo que recorrer para llegar a mi destino.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Se imaginarán que calcular la distancia necesaria para navegar va a ser
        muy importante, porque de acuerdo a esa distancia que navego voy a estar
        planificando mi viaje en cuanto a combustibles que hay que llevar, si es
        un barco a motor también. El barco a vela, si tiene un motor auxiliar,
        llevará algo de combustible por si el viento llega a estar muy
        tranquilo.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Una milla náutica equivale a 1852 metros, o sea un poco menos que dos
        kilómetros: 1852 metros. Vamos a ver de dónde surge esa medida, esa
        cantidad de metros. Vamos a ver que no es algo arbitrario, no es una
        medida arbitraria como hay otras, por ejemplo varas, codos, pies, que
        son medidas arbitrarias. En este caso, la milla náutica proviene de una
        realidad, que es el tamaño mismo de la Tierra.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Debemos considerar que la Tierra tiene un eje, y el eje terrestre pasa
        por el Polo Norte, pasa por el centro de la Tierra y pasa por el Polo
        Sur. Yo puedo cortar la Tierra con planos que pasen por el centro de la
        Tierra. El centro de la Tierra es un punto del eje que está justamente
        equidistante entre el Polo Norte y el Polo Sur. Si yo corto a la Tierra
        conteniendo al centro, voy a determinar lo que se llaman círculos
        máximos.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Entonces, por ejemplo, determino un círculo máximo cuando corto a la
        Tierra en forma perpendicular al eje y pasando por el centro de la
        Tierra, como decíamos antes, el Ecuador.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        El Ecuador es un círculo máximo. Quiere decir que no hay vuelta al mundo
        más grande que esa. Pero también son círculos máximos cualquiera de los
        meridianos. Si yo corto a la Tierra para determinar un meridiano, tengo
        que cortar la Tierra con un plano que contenga el eje, y en consecuencia
        también contengo al centro de la Tierra. Entonces los meridianos son
        todos círculos máximos.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Por ejemplo, si quiero dar toda la vuelta al mundo, por ejemplo
        siguiendo el Ecuador, voy a hacer un giro de 360 grados. La vuelta
        completa me hace dar un giro de 360 grados para volver otra vez al punto
        de partida.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Entonces, si la cantidad de metros total que tiene este viaje de vuelta
        al mundo máximo lo divido por 360, ahora esta cantidad de metros total
        dividida por 360 me va a dar la extensión en metros que tiene un grado.
        O sea, la extensión que tiene un grado, porque dividir la cantidad de
        metros total por 360 es sacar una de las 360 partes de mi viaje. Un
        grado va a tener también una cierta cantidad de metros.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Si yo vuelvo a dividir esa cantidad de metros que tiene un grado por 60,
        voy a obtener la cantidad de metros que tiene un minuto. Porque dividir
        por 60 es sacar una de las 60 partes que tiene un grado. Entonces un
        minuto va a tener cierta cantidad de metros.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        ¿Qué me va a estar dando esa cuenta? Me va a estar dando la extensión en
        metros de un minuto. La extensión en metros de un minuto de círculo
        máximo me va a dar como resultado final que tiene 1852 metros. Se puede
        definir que la milla náutica es lo equivalente a un minuto de círculo
        máximo.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        También se utiliza una unidad de medida relacionada con la milla
        náutica, que es el cable. Un cable es la décima parte de una milla
        náutica. O sea que un cable tiene 185,2 metros.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        El cable como medida no es tan usado como la milla náutica, pero van a
        escuchar, por ejemplo, que un barco se encuentra a cuatro cables de la
        costa, o que estoy a dos cables de otro barco. Entonces, cada cable
        prácticamente tiene un poquito menos de 200 metros, 185 metros.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Otra unidad relacionada con la milla náutica es el nudo. Un nudo es una
        unidad de velocidad que equivale a una milla náutica por hora. O sea que
        si un barco navega a 10 nudos, está navegando a 10 millas náuticas por
        hora.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Ahora vamos a ver que tenemos una carta y yo quiero ir desde el punto A,
        donde está mi barco, al punto B, y quiero ver qué distancia hay que
        recorrer entre A y B.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Para medir distancias náuticas, el instrumento más específico es el
        compás de puntas secas. Este compás no tiene minas, tiene dos puntas, y
        es ideal para medir distancias en la carta. Pero si no tenemos este
        compás de puntas secas, podemos trabajar igualmente con un compás de
        dibujo que tenga minas, con una regla, con un papelito. O sea, podemos
        defendernos para hacer esto mismo con otro instrumento. No hace falta
        tener específicamente este, pero les comento que el específico para
        medir distancias es el compás de puntas secas.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Entonces, por ejemplo, yo quiero ir de A a B. Lo que hago con el compás
        de puntas secas es tomar la apertura del compás que va desde el punto A
        al punto B, y con esta apertura, sin que se mueva, voy a la escala de
        vertical. Llevo el compás a la escala y me fijo qué cantidad de minutos
        y fracción de minutos me abarca esta apertura. Supongamos que me da 5.4
        minutos, entonces la distancia que tengo que recorrer desde A a B es de
        5.4 millas náuticas.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Otro de los temas a calcular por un capitán es el ETR. Esto es una sigla
        en inglés: Estimated Time en Route, tiempo estimado en ruta. O sea, el
        tiempo estimado en ruta es cuánto tardaría en llegar, cuántos minutos u
        horas podría tardar en llegar. En este caso tengo que recorrer 5,4
        millas náuticas y mi velocidad es de 3 nudos. Tres nudos es lo mismo que
        decir tres millas náuticas por hora. Entonces tengo que hacer una regla
        de tres simple.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Si 3 millas náuticas las recorro en 60 minutos, ¿cuántos minutos me va a
        llevar recorrer 5.4 millas náuticas? La cuenta es: 5,4 x 60 / 3. Las
        millas náuticas se simplifican y me va a quedar un resultado en minutos.
        Ese va a ser mi tiempo estimado de navegación.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Otro de los parámetros que puedo calcular, muy relacionado con este, es
        el ETA, la hora estimada de arribo. Si el tiempo estimado en ruta fuese
        de 80 minutos y ahora fuesen las 10 de la mañana, mi hora estimada de
        arribo va a ser las 11:20.
      </p>

      <h2
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
        id="proyeccion-mercator"
      >
        Proyección Mercator
      </h2>

      <p className="text-base leading-7 text-[#141414] my-2">
        Si vemos la información de la carta, vamos a ver que las cartas de
        náutica esas que tienen ustedes están hechas en proyección Mercator.
        Mercator fue un cartógrafo holandés quien, en 1569 (o sea hace
        bastante), ideó este método muy ingenioso por el cual podemos ver en un
        plano algo que es esférico, cosa que es imposible de hacer sin algún
        tipo de método.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Para empezar les digo que lo que ideó Mercator fue hacer de cuenta como
        que tomásemos una esfera terrestre igual que esta, pero imagínense que
        fuese de cristal transparente: una esfera de cristal transparente donde
        las realidades de la Tierra (meridianos, paralelos y continentes) están
        sobre esa esfera pintadas con líneas negras muy tenues.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Y hacer de cuenta —esto es lo que hizo Mercator— que en el centro de esa
        esfera hay una fuente de luz, de manera que esa fuente de luz que está
        en el medio de la esfera va a proyectar (por eso se llama proyección) la
        sombra de toda la realidad de la esfera hacia afuera.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Entonces vamos a ver lo que pasa: por ejemplo, una luz que sale del
        centro proyecta la zona acá del Ecuador. Acá puse el Ecuador, que es un
        paralelo de 0°. Puse un paralelo que es de 30° y puse otro paralelo que
        es el de 60°: tres paralelos que en la Tierra están equidistantes,
        porque tengo 0, 30, 60.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Entonces acá estamos viendo uno de los problemas, una de las
        deformaciones: fíjense que el 60, como está más cerca del polo, la
        separación entre lo que es la Tierra y el cilindro es mayor. Fíjense que
        a medida que me voy alejando del Ecuador, se va separando cada vez más
        lo que es el cilindro de cartulina y la esfera. A nivel del 60, el corte
        del haz de luz sobre el cilindro es mucho más arriba, de manera que
        parecería, una vez que despliego la carta, que ir del Ecuador a 30 es un
        viaje mucho más corto que ir de 30 a 60, porque el paralelo de 60
        proyecta mucho más arriba, mucho hacia el norte.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        En la Tierra real, ir del Ecuador a 30 es un viaje exactamente igual de
        largo que ir de 30 a 60, pero eso en Mercator no parece así. Entonces
        acá tenemos una deformación que se está produciendo al nivel de los
        paralelos. Paralelos que son equidistantes (por ejemplo en este caso 0,
        30, 60), en Mercator parecería que no son equidistantes.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Hay otra deformación que se produce al nivel de los meridianos. Porque
        en la actividad real, los meridianos habíamos visto que son líneas que
        justamente no son equidistantes: como si fuesen los gajos de una
        naranja, se van juntando y de hecho se terminan juntando en ambos polos.
        O sea, todos los meridianos se terminan juntando en el Polo Sur y el
        Polo Norte. Los meridianos no son equidistantes.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Pero esos meridianos, cuando despliego la cartulina y veo la carta,
        ¿cómo quedarían proyectados en Mercator? Bueno, como los vemos en una
        carta como la que tienen ustedes: van a ver que los meridianos aparecen
        como líneas exactamente paralelas entre sí.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Entonces, ¿cómo no caigo en errores?
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        La escala correspondiente: siempre la escala de latitudes, pero a la
        misma altura relativa del lugar. Por ejemplo: si quiero medir la isla
        del Ecuador, la mido en latitudes pero al nivel del Ecuador. Si tengo
        que medir una isla de los 60, la mido en latitudes pero al nivel de los
        60, donde ya los minutos se van adecuando a la escala correspondiente.
      </p>

      <h2
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
        id="magnetismo-terrestre"
      >
        Magnetismo terrestre
      </h2>

      <p className="text-base leading-7 text-[#141414] my-2">
        La Tierra se comporta como un gran imán, con polos magnéticos opuestos,
        lo que permite el funcionamiento de la brújula y el compás de navegación
        sin necesidad de energía eléctrica. Estos instrumentos se orientan
        gracias al campo magnético terrestre, alineándose con las líneas de
        fuerza magnética que recorren el planeta.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Existen polos geográficos (verdaderos), relacionados con el eje de
        rotación de la Tierra, y polos magnéticos, que no coinciden exactamente
        con los primeros. La diferencia angular entre el norte verdadero y el
        norte magnético se llama declinación magnética, que varía según la zona
        geográfica y con el paso del tiempo. Puede ser oeste (negativa), este
        (positiva) o, en casos poco frecuentes, cero.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Las cartas náuticas indican la declinación magnética de una región y su
        variación anual, lo que permite actualizarla para el año de navegación.
        Conocer este valor es fundamental, ya que los rumbos trazados en la
        carta son verdaderos, mientras que el compás indica rumbos magnéticos.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Para navegar correctamente, es necesario convertir rumbos verdaderos en
        rumbos magnéticos (y viceversa) usando la declinación magnética y
        respetando la regla de los signos. Tanto el rumbo verdadero como el
        magnético son válidos y deben considerarse conjuntamente para una
        navegación precisa.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        La fórmula para calcular el rumbo verdadero es:
      </p>

      <p className="font-mono bg-[#f7f7f7] rounded px-4 py-3 my-2 text-base text-[#141414]">
        rumboVerdadero = rumboMagnético + declinaciónMagnética
      </p>

      <h2
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
        id="posicionamiento"
      >
        Posicionamiento
      </h2>

      <p className="text-base leading-7 text-[#141414] my-2">
        El posicionamiento básico para un timonel se basa en la navegación a la
        vista de costa. En general, siempre se navega viendo la costa, salvo que
        haya mala visibilidad. Por ejemplo, en un viaje Buenos Aires-Colonia
        (aproximadamente 30 millas), aun estando en el medio del río se alcanza
        a ver alguna de las costas. Y en la costa existen elementos de gran
        importancia: los puntos notables.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Los puntos notables son aquellos que:
      </p>

      <ul className="list-disc pl-6 my-2 text-base leading-7 text-[#141414]">
        <li>Están próximos al agua.</li>
        <li>
          Son fácilmente visibles desde el barco (por su altura o importancia).
        </li>
        <li>Figuran en la carta náutica.</li>
      </ul>

      <h2
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
        id="posicion-puntos-notables"
      >
        Posicionamiento por puntos notables
      </h2>

      <p className="text-base leading-7 text-[#141414] my-2">
        Para ello se utiliza un instrumento llamado compás de marcaciones o
        pinula. Este instrumento:
      </p>

      <ul className="list-disc pl-6 my-2 text-base leading-7 text-[#141414]">
        <li>Es magnético.</li>
        <li>Tiene líquido en su interior.</li>
        <li>Posee una rosa de los vientos e imanes.</li>
        <li>Funciona por el magnetismo terrestre.</li>
        <li>
          Permite medir ángulos entre el norte magnético y la visual hacia un
          punto.
        </li>
        <li>
          Se diferencia del compás de gobierno, que es obligatorio y va fijo al
          barco indicando el rumbo. El compás de marcaciones, en cambio, es
          móvil y se utiliza específicamente para medir ángulos hacia puntos
          notables.
        </li>
      </ul>

      <h3 className="text-xl font-bold mt-8 mb-3 text-[#141414]">
        Ejemplo práctico
      </h3>

      <p className="text-base leading-7 text-[#141414] my-2">
        Supongamos que el navegante quiere posicionarse utilizando dos puntos
        notables:
      </p>

      <ul className="list-disc pl-6 my-2 text-base leading-7 text-[#141414]">
        <li>La Catedral de San Isidro.</li>
        <li>El estadio de River.</li>
      </ul>

      <p className="text-base leading-7 text-[#141414] my-2">
        El barco navega con rumbo magnético aproximado de 040°. Desde ese punto:
      </p>

      <ul className="list-disc pl-6 my-2 text-base leading-7 text-[#141414]">
        <li>Toma una marcación magnética a la Catedral de 309°.</li>
        <li>Toma una marcación magnética al estadio de 220°.</li>
      </ul>

      <p className="text-base leading-7 text-[#141414] my-2">
        Las marcaciones obtenidas con la pinula son magnéticas. Pero en la carta
        náutica trabajamos con valores verdaderos.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        En este ejemplo, la variación magnética es de 9° Oeste, por lo tanto:
      </p>

      <ul className="list-disc pl-6 my-2 text-base leading-7 text-[#141414]">
        <li>
          Marcación magnética Catedral: 309° → Marcación verdadera: 309° − 9° =
          300°
        </li>
        <li>
          Marcación magnética River: 220° → Marcación verdadera: 220° − 9° =
          211°
        </li>
      </ul>

      <p className="text-base leading-7 text-[#141414] my-2">
        Ahora en la carta náutica:
      </p>

      <ul className="list-disc pl-6 my-2 text-base leading-7 text-[#141414]">
        <li>Trazar desde la Catedral una línea con orientación 300°.</li>
        <li>Trazar desde el estadio una línea con orientación 211°.</li>
      </ul>

      <p className="text-base leading-7 text-[#141414] my-2">
        La intersección de ambas líneas es la posición del barco. Luego se
        extraen latitud y longitud; recién allí el posicionamiento es completo.
      </p>

      <h2
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
        id="posicion-distancia"
      >
        Posicionamiento con distancia
      </h2>

      <p className="text-base leading-7 text-[#141414] my-2">
        Otra herramienta para obtener una línea de posición es la distancia a un
        punto notable. Ejemplo: sé que estoy a dos cables del Faro de Colonia.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Para recordar: 1 milla náutica = 1.852 metros. 1 cable = 1/10 de milla
        náutica = 185,2 metros.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        ¿Cómo se traza en la carta? A diferencia de las líneas rectas
        (marcación, enfilación u oposición), la distancia genera una línea de
        posición curva. Se traza con un compás de dibujo:
      </p>

      <ul className="list-disc pl-6 my-2 text-base leading-7 text-[#141414]">
        <li>Voy a la escala de latitudes (siempre ahí se miden distancias).</li>
        <li>
          Tomo con el compás la distancia (por ejemplo 0,2 millas = 2 cables).
        </li>
        <li>Con esa apertura pincho en el faro y trazo un arco.</li>
      </ul>

      <p className="text-base leading-7 text-[#141414] my-2">
        Ese arco reúne todos los puntos que están a esa distancia del faro. Por
        lo tanto, mi barco está en algún punto de ese arco. Si aparte obtengo la
        marcación con respecto al faro, puedo trazar una línea de posición recta
        que intersecte con el arco. La intersección de ambas líneas es la
        posición del barco.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        La ventaja de posicionarme con distancia es que puedo posicionarme
        usando un solo punto notable. Esto es una ventaja importante porque en
        muchas zonas no hay tantos puntos notables disponibles como frente a
        Buenos Aires. Puede haber un solo faro, una antena o un edificio
        aislado.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        ¿Cómo obtengo la distancia a un punto? Hay varias maneras:
      </p>

      <ul className="list-disc pl-6 my-2 text-base leading-7 text-[#141414]">
        <li>
          Radar: No es obligatorio y es costoso, pero muchos barcos y todos los
          mercantes lo tienen. Detecta objetos emitiendo y recibiendo pulsos de
          radio y permite ver blancos incluso con niebla o oscuridad. También
          entrega distancias.
        </li>
        <li>
          Telémetro láser: Tampoco es obligatorio. Es similar a una largavista y
          mide distancias, útil en general para rangos de hasta unas 5 millas
          aproximadamente.
        </li>
      </ul>

      <h2
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
        id="posicion-isobata"
      >
        Posicionamiento con isobatas
      </h2>

      <p className="text-base leading-7 text-[#141414] my-2">
        Una isobata es una línea que une puntos de igual profundidad. En la
        carta náutica, las isobatas se representan con líneas curvas y se
        numeran con valores que indican la profundidad en metros. Por ejemplo,
        una isobata marcada con "10" indica que todos los puntos sobre esa línea
        están a 10 metros de profundidad.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Si quiero usar la profundidad como ayuda de posicionamiento, lo que
        necesito es saber sobre qué profundidad de carta (P) está flotando mi
        barco.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        El sondaje es lo que me da la ecosonda (o sonda de mano). Es la
        profundidad real desde la línea de flotación hasta el fondo. Ese sondaje
        se compone de: profundidad de carta, altura de marea astronómica y
        factor meteorológico. La relación es:
      </p>

      <p className="font-mono bg-[#f7f7f7] rounded px-4 py-3 my-2 text-base text-[#141414]">
        Sondaje = P + marea astronómica ± factor meteorológico
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        De esta relación se deduce que: P = Sondaje − marea astronómica − factor
        meteorológico. Supongamos que tenemos un sondeo de 12 metros, una marea
        astronómica de 2 metros y un factor meteorológico de 0,5 metros.
        Entonces: P = 12 − 2 − 0,5 = 9,5 metros. Esto quiere decir que el barco
        está sobre la isobata/profundidad de 9,5 metros (aproximadamente).
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        En la práctica, el número que salga no va a coincidir "perfecto" con una
        isobata. Ejemplo: me da P = 5,10 m. En la carta quizá tengo: isobata 4 m
        e isobata 6 m. Entonces, el barco estaría entre esas dos isobatas, en
        una zona que se encuentra entre 4 y 6 metros de profundidad. Esto me da
        una idea de dónde estoy, aunque no es un posicionamiento exacto.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Esto no me posiciona solo: me da una línea de posición aproximada (curva
        o paralela a la costa según la zona). Para ubicarme necesito una segunda
        línea, por ejemplo por marcación a un faro o por otra isobata
        interpolada. La intersección me da la posición.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Es el único método visto hasta ahora que puede ayudar sin ver puntos
        notables. Con niebla o neblina, si no veo faros ni edificios, el
        posicionamiento por isobata es una alternativa válida.
      </p>

      <h2
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
        id="profundidades"
      >
        Profundidades
      </h2>

      <p className="text-base leading-7 text-[#141414] my-2">
        En la carta náutica vimos que, en el sector del agua, aparecen valores
        que indican profundidades en metros. Van a ver numeritos, por ejemplo:
      </p>

      <ul className="list-disc pl-6 my-2 text-base leading-7 text-[#141414]">
        <li>Un 0 grande con un 4 chiquito: 0,40 m (40 cm)</li>
        <li>Un 1 grande con un 2 chiquito: 1,20 m (120 cm)</li>
        <li>También aparecen valores como 5,20 m, etc.</li>
      </ul>

      <p className="text-base leading-7 text-[#141414] my-2">
        ¿Cómo puede ser "fija" una profundidad si el agua sube y baja? Vamos a
        ver dos tipos de mareas:
      </p>

      <ul className="list-disc pl-6 my-2 text-base leading-7 text-[#141414]">
        <li>
          <span className="font-semibold">Marea astronómica:</span> Depende de
          factores astronómicos (luna, sol, rotación de la Tierra). Estas mareas
          se pueden predecir con mucha anticipación.
        </li>
        <li>
          <span className="font-semibold">Marea meteorológica:</span> Depende
          del viento.
        </li>
      </ul>

      <p className="text-base leading-7 text-[#141414] my-2">
        Entonces, ¿cómo es posible que la carta nos dé un valor "fijo" si el
        nivel del agua varía?
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        La respuesta es: lo que figura en la carta es un piso de referencia, el
        nivel mínimo histórico astronómico. Es decir: si la carta indica 1,20 m,
        significa que en ese lugar el mínimo astronómico histórico es 1,20 m.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        En general, suele haber más agua que lo que indica la carta. Pero en
        casos raros, por efecto meteorológico (viento fuerte que "saca" el
        agua), puede haber igual o incluso menos que lo indicado. Un ejemplo
        típico fue cuando, con vientos del oeste/sudoeste, el río bajó tanto que
        quedaron sectores con el fondo al descubierto, y barcos apoyados en
        barro: eso fue meteorológico, no astronómico.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Todo el conjunto de profundidades que aparecen en la carta (esos valores
        mínimos astronómicos) conforma el plano llamado:{" "}
        <span className="font-semibold">
          Plano de Reducción de Sondajes (PRS)
        </span>
        .
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Para entenderlo mejor, pensemos en un perfil de costa con tres niveles:
      </p>

      <ul className="list-disc pl-6 my-2 text-base leading-7 text-[#141414]">
        <li>
          <span className="font-semibold">Pleamar:</span> nivel máximo
          astronómico.
        </li>
        <li>
          <span className="font-semibold">Bajamar:</span> nivel mínimo
          astronómico.
        </li>
        <li>
          <span className="font-semibold">Nivel medio de mareas (NMM):</span> un
          promedio entre pleamares y bajamares.
        </li>
      </ul>

      <p className="text-base leading-7 text-[#141414] my-2">
        El nivel medio de mareas es el nivel que tendría el agua si no
        existieran las mareas astronómicas, es decir, si el mar estuviera
        "quieto" en un promedio constante. Además, en náutica muchas alturas se
        expresan respecto de ese nivel medio: por ejemplo, cuando en la carta
        figura la altura de un faro (ej.: "34 m"), no se mide desde la base del
        faro, sino desde el nivel medio de mareas hasta el tope del faro.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Si en un lugar la carta dice 1,50 m y vos medís con ecosonda 1,50 m, se
        dice técnicamente que: "El río está en cero" (respecto del PRS). Eso
        significa que el nivel del agua coincide con el plano de reducción de
        sondajes, y por lo tanto el río está muy bajo. En esas condiciones hay
        que navegar con mucha precaución.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        En la carta, cuando ves valores subrayados (por ejemplo "0,20"
        subrayado), significa que es negativo: −0,20 m. Interpretación: ese
        punto está 20 cm por encima del PRS. Entonces, si el río estuviera "en
        cero" (en PRS), ese sector saldría del agua 20 cm.
      </p>

      <h2
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
        id="colores"
      >
        Colores
      </h2>

      <ul className="list-disc pl-6 my-2 text-base leading-7 text-[#141414]">
        <li>La tierra suele estar en color ocre/amarillento.</li>
        <li>El agua aparece con distintos colores según la profundidad.</li>
        <li>
          Verde: zonas muy bajas, frecuentemente con profundidades negativas
          (cuando el río está en cero, emergen).
        </li>
        <li>Celeste: zonas más profundas.</li>
        <li>Blanco: más profundo aún.</li>
      </ul>
      <p className="text-base leading-7 text-[#141414] my-2">
        La línea que separa zonas de distinta profundidad se llama:{" "}
        <span className="font-semibold">isobata</span>, línea que une puntos de
        igual profundidad.
      </p>
    </DocsLayout>
  );
};
