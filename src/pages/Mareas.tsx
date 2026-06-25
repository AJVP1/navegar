import { DocsLayout } from "../layout/Docs.tsx";
import { TableOfContents } from "../components/TableOfContents.tsx";
import modulosData from "../data/modulos.json";
import Note from "../components/Notes.tsx";

export const Mareas = () => {
  return (
    <DocsLayout
      toc={<TableOfContents items={modulosData.sidebar[0].items[7].toc} />}
    >
      <h1 className="text-4xl font-extrabold tracking-tight text-(--color-primary) mb-4">
        Mareas
      </h1>

      <p className="text-xl text-[#757575] leading-relaxed">
        Las mareas son variaciones periódicas del nivel del agua producidas
        principalmente por la atracción gravitatoria de la Luna y del Sol sobre
        la Tierra.
      </p>

      <h2
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
        id="tabla-mareas"
      >
        Tabla de mareas
      </h2>

      <p className="text-base leading-7 text-[#141414] my-2">
        La marea astronómica se publica en un librito llamado Tabla de Mareas
        del Servicio de Hidrografía Naval (SHN). También se puede obtener por
        internet.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Esa información se da para puertos de referencia, llamados{" "}
        <span className="font-semibold">puertos patrón</span> (por ejemplo:
        Puerto Buenos Aires, Montevideo, La Plata, Colonia, etc.). Si uno navega
        en un lugar que no es puerto patrón (por ejemplo San Isidro o Tigre), se
        toma la información del puerto patrón más cercano (por ejemplo San
        Fernando para esa zona).
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        En las tablas, para cada día y puerto, suelen aparecer:
      </p>

      <ul className="list-disc pl-6 my-2 text-base leading-7 text-[#141414]">
        <li>4 horarios (horas y minutos).</li>
        <li>4 alturas.</li>
      </ul>

      <p className="text-base leading-7 text-[#141414] my-2">
        Lo habitual es que, por día, haya 2 bajamares y 2 pleamares. Y
        generalmente no son iguales: una bajamar suele ser más baja que la otra,
        y una pleamar suele ser más alta que la otra.
      </p>

      <h2
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
        id="donde-se-dan-mareas"
      >
        Dónde se dan las mareas
      </h2>

      <p className="text-base leading-7 text-[#141414] my-2">
        Este fenómeno es planetario y ocurre en las aguas oceánicas, porque los
        océanos del planeta están conectados. En cambio, en un lago o laguna
        (por ejemplo en el sur, como el Nahuel Huapi) no se observa el ciclo
        típico de subir/bajar cada ~6 horas; el nivel puede variar por lluvias o
        deshielo, pero no por mareas astronómicas.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        El Río de la Plata, en este sentido, se comporta como un estuario (como
        una gran bahía conectada al mar): por su gran "boca" con el Atlántico,
        la onda de marea oceánica entra y se manifiesta con el patrón típico de
        dos pleamares y dos bajamares por día. En cambio, si uno remonta el
        Paraná o el Uruguay, ese efecto se va perdiendo.
      </p>

      <h2
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
        id="variables-mareas"
      >
        Variables de las mareas
      </h2>

      <p className="text-base leading-7 text-[#141414] my-2">
        El SHN usa modelos con muchas variables (se suele hablar de más de 60)
        para calcular alturas y horarios. Nosotros vamos a ver solo las más
        importantes para entender el mecanismo:
      </p>

      <ul className="list-disc pl-6 my-2 text-base leading-7 text-[#141414]">
        <li>Atracción gravitatoria Tierra-Luna.</li>
        <li>Atracción gravitatoria Tierra-Sol.</li>
        <li>
          Rotación de la Tierra y el efecto asociado (fuerza centrífuga en un
          esquema simplificado).
        </li>
      </ul>

      <h2
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
        id="movimientos-luna-tierra"
      >
        Movimientos Tierra-Luna
      </h2>

      <p className="text-base leading-7 text-[#141414] my-2">
        La Tierra tiene dos movimientos:
      </p>

      <ul className="list-disc pl-6 my-2 text-base leading-7 text-[#141414]">
        <li>
          <span className="font-semibold">Rotación sobre su eje:</span> ~1 giro
          por día → genera el día.
        </li>
        <li>
          <span className="font-semibold">Traslación alrededor del Sol</span>{" "}
          (órbita elíptica): ~1 año → asociado a estaciones.
        </li>
      </ul>

      <p className="text-base leading-7 text-[#141414] my-2">
        La Luna también tiene dos movimientos:
      </p>

      <ul className="list-disc pl-6 my-2 text-base leading-7 text-[#141414]">
        <li>
          <span className="font-semibold">Rotación sobre su eje:</span> ~1 giro
          por día → siempre muestra la misma cara a la Tierra.
        </li>
        <li>
          <span className="font-semibold">
            Traslación alrededor de la Tierra:
          </span>{" "}
          ~1 mes → genera fases lunares.
        </li>
      </ul>

      <p className="text-base leading-7 text-[#141414] my-2">
        Estos movimientos generan fuerzas gravitatorias que afectan el nivel del
        mar, dando lugar a las mareas.
      </p>

      <h2
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
        id="fases-lunares"
      >
        Fases de la Luna
      </h2>

      <p className="text-base leading-7 text-[#141414] my-2">
        Las fases lunares influyen sobre la intensidad de las mareas porque
        modifican la posición relativa entre el Sol, la Tierra y la Luna.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Las fases de la luna se deben a la posición relativa entre la Tierra, la Luna y el Sol:
      </p>

      <ul className="list-disc pl-6 my-2 text-base leading-7 text-[#141414]">
        <li><span className="font-semibold">Luna nueva:</span> Luna entre la Tierra y el Sol → mareas más extremas (pleamares más altos, bajamares más bajos).</li>
        <li><span className="font-semibold">Cuarto creciente:</span> Luna a 90° del Sol → mareas moderadas.</li>
        <li><span className="font-semibold">Luna llena:</span> Tierra entre la Luna y el Sol → mareas más extremas (similar a luna nueva).</li>
        <li><span className="font-semibold">Cuarto menguante:</span> Luna a 90° del Sol → mareas moderadas.</li>
      </ul>

      <p className="text-base leading-7 text-[#141414] my-2">
        Las mareas de mayor amplitud se conocen como mareas vivas. Las mareas de
        menor amplitud se conocen como mareas muertas.
      </p>

      <h2
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
        id="gravitacion"
      >
        Gravitación
      </h2>

      <p className="text-base leading-7 text-[#141414] my-2">
        La gravitación es la fuerza de atracción entre cuerpos con masa. En el
        caso de las mareas, la Luna ejerce una atracción importante sobre las
        masas de agua de la Tierra. El Sol también influye, aunque su efecto
        mareal es menor que el de la Luna por estar mucho más lejos.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Cuando el Sol, la Tierra y la Luna están alineados, las fuerzas se suman
        y se producen mareas vivas. Cuando forman un ángulo cercano a 90°, las
        fuerzas se compensan parcialmente y se producen mareas muertas.
      </p>

      <h2
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
        id="ingreso-puerto"
      >
        Ingreso a puerto
      </h2>

      <p className="text-base leading-7 text-[#141414] my-2">
        Para saber si podemos ingresar a un puerto debemos conocer la altura de marea en el momento de nuestra llegada. Para esto necesitamos usar la tabla de mareas.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        La diferencia horaria entre una pleamar y una bajamar es de aproximadamente 6 horas y 12 minutos. A esta diferencia horaria se le llama <span className="font-semibold">duración de marea</span>.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        La diferencia entre las alturas de las mareas (pleamar y bajamar) se denomina <span className="font-semibold">amplitud de marea</span>.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Los puntos cerca de las pleamares y bajamares se conocen como <span className="font-semibold">estoas</span>; durante estos ~40 minutos la marea suele ser constante.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        El cómo crece y baja la marea a lo largo de la duración de marea no suele ser lineal, sino que sigue una curva sinusoidal. Esto significa que la marea crece y baja de forma suave cerca de los puntos de pleamar y bajamar, mientras que lo hace de manera más rápida en los puntos intermedios. Por esto, para estimar la altura entre bajamar y pleamar se suelen seguir los siguientes pasos:
      </p>

      <ul className="list-disc pl-6 my-2 text-base leading-7 text-[#141414]">
        <li>Se divide la duración de marea en 6 partes.</li>
        <li>La amplitud de marea se divide entre 12.</li>
        <li>Estas 6 partes siguen el patrón <span className="font-semibold">1-2-3-3-2-1</span> duodécimos.</li>
        <li>En las etapas 1 la marea sube el valor obtenido en el paso 2.</li>
        <li>En las etapas 2 la marea sube el doble del valor obtenido en el paso 2.</li>
        <li>En las etapas 3 la marea sube el triple del valor obtenido en el paso 2.</li>
      </ul>

      <h3 className="text-xl font-bold mt-8 mb-3 text-[#141414]">
        Ejemplo práctico
      </h3>

      <p className="text-base leading-7 text-[#141414] my-2">
        Supongamos que:
      </p>

      <ul className="list-disc pl-6 my-2 text-base leading-7 text-[#141414]">
        <li>Amplitud de marea: 1,2 metros.</li>
        <li>Duración de marea: 6 horas.</li>
        <li>Profundidad de carta: 0,5 metros.</li>
        <li>Bajamar: 0,3 metros.</li>
      </ul>

      <p className="text-base leading-7 text-[#141414] my-2">
        Entonces: durante la primera y última hora la marea sube 1/12 de 1,2 m = 0,1 m. Durante la segunda y quinta hora sube 2/12 = 0,2 m. Durante la tercera y cuarta hora sube 3/12 = 0,3 m.
      </p>

      <ul className="list-disc pl-6 my-2 text-base leading-7 text-[#141414]">
        <li>A la primera hora: 0,5 + 0,3 + 0,1 = <span className="font-semibold">0,9 m</span></li>
        <li>A la segunda hora: 0,9 + 0,2 = <span className="font-semibold">1,1 m</span></li>
        <li>A la tercera hora: 1,1 + 0,3 = <span className="font-semibold">1,4 m</span></li>
        <li>A la cuarta hora: 1,4 + 0,3 = <span className="font-semibold">1,7 m</span></li>
        <li>A la quinta hora: 1,7 + 0,2 = <span className="font-semibold">1,9 m</span></li>
        <li>A la sexta hora: 1,9 + 0,1 = <span className="font-semibold">2,0 m</span></li>
      </ul>

      <p className="text-base leading-7 text-[#141414] my-2">
        Así podemos estimar la altura de marea en cada hora, y saber si podemos ingresar a un puerto. Para el caso de que el agua descienda, se haría el mismo procedimiento pero restando en vez de sumando.
      </p>

      <Note title="Mareas en Chubut" icon="info">
        En Chubut la diferencia entre pleamar y bajamar puede ser de hasta 7 metros, lo que refleja lo importante que es conocer la marea para navegar en esa zona.
      </Note>

      <Note title="Luna llena y luna nueva" icon="warning">
        Durante luna llena y luna nueva las mareas son más extremas. Si salís del puerto con marea alta, puede ocurrir que al momento de entrar la marea sea muy baja, lo que podría impedir el ingreso al puerto.
      </Note>
    </DocsLayout>
  );
};
