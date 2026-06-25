import { DocsLayout } from "../layout/Docs.tsx";
import { TableOfContents } from "../components/TableOfContents.tsx";
import modulosData from "../data/modulos.json";

export const Meteorologia = () => {
  return (
    <DocsLayout
      toc={<TableOfContents items={modulosData.sidebar[0].items[2].toc} />}
    >
      <h1 className="text-4xl font-extrabold tracking-tight text-(--color-primary) mb-4">
        Meteorología
      </h1>

      <p className="text-xl text-[#757575] leading-relaxed">
        La meteorología es una herramienta esencial para la navegación segura.
        Permite comprender cómo los fenómenos atmosféricos influyen en el estado
        del agua, la visibilidad, el oleaje y el comportamiento del viento.
      </p>

      <h2
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
        id="velas-proa"
      >
        Velas de proa
      </h2>

      <p className="text-base leading-7 text-[#141414] my-2">
        Antes de salir a navegar, el capitán debe decidir cómo va a “vestir” el
        velero, es decir, qué velas va a llevar izadas según la intensidad del
        viento.
      </p>

      <ul className="list-disc text-sm md:text-base lg:text-lg mt-3 md:mt-4 pl-6 md:pl-8">
        <li className="text-base leading-7 text-[#141414] my-2">
          Tormentín: vela pequeña y reforzada, pensada para mucho viento. Tiene
          el pujamen levantado para que las olas pasen por debajo y la vela
          sufra menos golpes.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Foque: vela estándar o mediana de proa.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Génova: vela más grande para poco viento. A diferencia del foque, pasa
          el mástil hacia popa.
        </li>
      </ul>

      <h2
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
        id="partes-vela"
      >
        Partes de una vela
      </h2>

      <ul className="list-disc text-sm md:text-base lg:text-lg mt-3 md:mt-4 pl-6 md:pl-8">
        <li className="text-base leading-7 text-[#141414] my-2">
          Pujamen: base de la vela.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Grátil: borde de ataque, por donde entra el viento.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Baluma: borde de fuga, por donde sale el viento.
        </li>
      </ul>

      <p className="text-base leading-7 text-[#141414] my-2">
        En la vela mayor, el grátil va tomado al mástil, el pujamen a la
        botavara y la baluma queda libre. En las velas de proa, el grátil va
        tomado al estay de proa, mientras que el pujamen y la baluma quedan
        libres.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        La vela mayor puede achicarse mediante la maniobra de tomar rizos. Esto
        consiste en bajar un tramo de vela, reducir superficie y atar la parte
        sobrante sobre la botavara.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Cada vértice de una vela se llama puño. Los principales son: puño de
        amura, puño de escota y puño de driza.
      </p>

      <h2
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
        id="rangos-viento"
      >
        Rangos de viento
      </h2>

      <ul className="list-disc text-sm md:text-base lg:text-lg mt-3 md:mt-4 pl-6 md:pl-8">
        <li className="text-base leading-7 text-[#141414] my-2">
          Poco viento: 5 a 10 nudos. Conviene usar velas más grandes.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Viento cómodo: 10 a 20 nudos. Permite una navegación confortable.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Mucho viento: más de 20 nudos. Es necesario achicar velas.
        </li>
      </ul>

      <p className="text-base leading-7 text-[#141414] my-2">
        Estos rangos dependen del diseño del barco. Algunos barcos son más duros
        y soportan más vela, mientras que otros se vuelven incómodos antes y
        requieren reducir superficie vélica más rápido.
      </p>

      <h2
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
        id="oleaje"
      >
        Oleaje
      </h2>

      <p className="text-base leading-7 text-[#141414] my-2">
        Con olas grandes, especialmente en rompiente, una embarcación no debe
        recibir las olas de través porque puede escorar, inundarse o tumbarse.
        Por eso se busca enfrentar las olas de proa o recibirlas de popa o
        aleta, según la maniobra.
      </p>

      <ul className="list-disc text-sm md:text-base lg:text-lg mt-3 md:mt-4 pl-6 md:pl-8">
        <li className="text-base leading-7 text-[#141414] my-2">
          Capear: enfrentar el mal tiempo con la proa al viento y a las olas.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Correr el temporal: navegar a favor del mal tiempo, dejándose llevar
          hacia sotavento.
        </li>
      </ul>

      <p className="text-base leading-7 text-[#141414] my-2">
        En mal tiempo, un velero puede escorar mucho. Si la escora es extrema,
        puede producirse una tumbada o incluso una vuelta campana. Por regla de
        seguridad, no debe abandonarse el barco salvo como última opción.
      </p>

      <h3 className="text-1xl font-bold mt-5 mb-4 text-[#141414] scroll-mt-20">
        Preparación para el mal tiempo
      </h3>

      <p className="text-base leading-7 text-[#141414] my-2">
        Un buen capitán debe anticiparse:
      </p>

      <ul className="list-disc text-sm md:text-base lg:text-lg mt-3 md:mt-4 pl-6 md:pl-8">
        <li className="text-base leading-7 text-[#141414] my-2">
          Preparar el barco: Reducir velas antes de que el viento fuerte
          "explote". Asegurar que todo esté cerrado.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Preparar a la tripulación: Lo que más se sufre es el frío y estar
          mojado. Conviene ropa abrigo + ropa de recambio, traje de agua
          (chaqueta, pantalón, botas), y comida y bebida caliente o calórica
          (sopas, infusiones, chocolate, frutos secos).
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          "Marinar" el barco: ordenar y trabar cajones/puertas, guardar vajilla,
          cartas y objetos sueltos, usar trabas y estibas para que nada vuele ni
          se rompa con rolido y cabeceo.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Seguridad personal: Salvavidas. Arnés y línea de vida (quedar atado al
          barco).
        </li>
      </ul>

      <h2
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
        id="atmosfera-troposfera"
      >
        Atmósfera y troposfera
      </h2>

      <p className="text-base leading-7 text-[#141414] my-2">
        La atmósfera es la capa gaseosa que rodea la Tierra. Para la
        meteorología, la capa más importante es la troposfera, porque allí se
        forman las nubes, se generan los vientos y se desarrollan la mayoría de
        los fenómenos atmosféricos.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        En la troposfera existe un gradiente vertical de temperatura: por cada
        kilómetro que se asciende, la temperatura disminuye aproximadamente 6,5
        °C.
      </p>

      <h2
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
        id="presion-atmosferica"
      >
        Presión atmosférica
      </h2>

      <p className="text-base leading-7 text-[#141414] my-2">
        La presión atmosférica es el peso de la atmósfera sobre la superficie.
        Se mide en hectopascales o milibares. Una presión promedio normal al
        nivel del mar es de aproximadamente 1013 hPa.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Más importante que el valor aislado de presión es su tendencia: si sube
        o baja con el paso de las horas.
      </p>

      <ul className="list-disc text-sm md:text-base lg:text-lg mt-3 md:mt-4 pl-6 md:pl-8">
        <li className="text-base leading-7 text-[#141414] my-2">
          Alta presión: también llamada anticiclón. Suele asociarse con buen
          tiempo.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Baja presión: también llamada ciclón. Suele asociarse con nubosidad y
          mal tiempo.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Isobaras: líneas que unen puntos de igual presión atmosférica.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Vaguada: proyección alargada de una baja presión.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Cuña: proyección alargada de una alta presión.
        </li>
      </ul>

      <h2
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
        id="efecto-coriolis"
      >
        Efecto Coriolis
      </h2>

      <p className="text-base leading-7 text-[#141414] my-2">
        Por el efecto Coriolis, generado por la rotación de la Tierra, el aire
        no se mueve en línea recta perfecta, sino que se desvía. En el
        hemisferio sur, el desvío es hacia la izquierda.
      </p>

      <ul className="list-disc text-sm md:text-base lg:text-lg mt-3 md:mt-4 pl-6 md:pl-8">
        <li className="text-base leading-7 text-[#141414] my-2">
          Anticiclón en el hemisferio sur: circulación antihoraria.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Ciclón en el hemisferio sur: circulación horaria.
        </li>
      </ul>

      <p className="text-base leading-7 text-[#141414] my-2">
        En un ciclón, el aire asciende, se expande y se enfría. Si contiene
        humedad, puede condensar y formar nubes. Por eso las bajas presiones
        suelen relacionarse con mal tiempo.
      </p>

      <h2
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
        id="centros-semipermanentes"
      >
        Centros semipermanentes en Sudamérica
      </h2>

      <ul className="list-disc text-sm md:text-base lg:text-lg mt-3 md:mt-4 pl-6 md:pl-8">
        <li className="text-base leading-7 text-[#141414] my-2">
          Anticiclón semipermanente del Atlántico Sur: alta presión frecuente al
          este y sudeste de Brasil, Uruguay y Argentina. Influye mucho en el
          tiempo del Río de la Plata.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Cinturón de bajas subpolares: zona cercana a los 50° y 60° sur, con
          paso frecuente de bajas presiones y frentes.
        </li>
      </ul>

      <h2
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
        id="cinturones-planetarios"
      >
        Cinturones planetarios
      </h2>

      <ul className="list-disc text-sm md:text-base lg:text-lg mt-3 md:mt-4 pl-6 md:pl-8">
        <li className="text-base leading-7 text-[#141414] my-2">
          Ecuador: zona de baja presión por calentamiento intenso y ascenso de
          aire.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          30°: zona de altas presiones subtropicales.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          60°: zona de bajas presiones subpolares.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Polos: zonas de alta presión por aire frío y denso.
        </li>
      </ul>

      <p className="text-base leading-7 text-[#141414] my-2">
        En superficie aparecen vientos como los alisios, que soplan desde las
        altas subtropicales hacia el ecuador, y los westerlies, asociados a los
        vientos del oeste entre los 30° y 60°.
      </p>

      <h2
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
        id="vientos-termicos"
      >
        Vientos térmicos
      </h2>

      <p className="text-base leading-7 text-[#141414] my-2">
        Los vientos térmicos se producen por diferencias de temperatura entre
        distintas superficies, como la tierra y el agua. No dependen tanto de
        grandes centros de alta o baja presión, sino del calentamiento desigual.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Durante el día, la tierra se calienta más rápido que el agua. El aire
        sobre la tierra asciende y puede generarse una brisa desde el agua hacia
        la costa. Durante la noche, el proceso puede invertirse.
      </p>

      <h2
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
        id="escala-beaufort"
      >
        Escala Beaufort
      </h2>

      <p className="text-base leading-7 text-[#141414] my-2">
        La escala Beaufort clasifica la intensidad del viento según su velocidad
        y los efectos que produce en el agua y en tierra. Va del 0, calma, al
        12, huracán.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Es útil porque permite describir las condiciones del viento a partir de
        observaciones visuales, como el estado del oleaje o el movimiento de los
        árboles.
      </p>

      <h2
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
        id="olas"
      >
        Olas
      </h2>

      <p className="text-base leading-7 text-[#141414] my-2">
        Las olas se forman por la acción del viento sobre la superficie del
        agua. Su altura, longitud y período dependen de la velocidad del viento,
        su duración y la distancia sobre la que sopla.
      </p>

      <ul className="list-disc text-sm md:text-base lg:text-lg mt-3 md:mt-4 pl-6 md:pl-8">
        <li className="text-base leading-7 text-[#141414] my-2">
          Longitud de onda: distancia horizontal entre dos crestas consecutivas.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Altura de onda: distancia vertical entre una cresta y un valle.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Período: tiempo entre dos crestas consecutivas.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Fetch: distancia sobre el agua durante la cual el viento sopla de
          forma continua.
        </li>
      </ul>

      <p className="text-base leading-7 text-[#141414] my-2">
        Las olas de viento son generadas por el viento local. Las olas de fondo,
        en cambio, provienen de tormentas lejanas: lo que se desplaza es la
        energía de la onda, no el agua en sí.
      </p>

      <h2
        className="text-xl font-bold mt-8 mb-2 text-[#141414]"
        id="punto-rocio"
      >
        Punto de rocío
      </h2>

      <p className="text-base leading-7 text-[#141414] my-2">
        Es la temperatura a la cual el aire debe enfriarse para alcanzar el 100%
        de humedad relativa, manteniendo constante la presión y la cantidad de
        vapor de agua presente.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">Ejemplo:</p>

      <ol className="list-decimal text-sm md:text-base lg:text-lg mt-3 md:mt-4 pl-6 md:pl-8">
        <li className="text-base leading-7 text-[#141414] my-2">
          Temperatura del aire: 18 °C
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Humedad relativa: 80%
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Punto de rocío: 7 °C
          <br />
          Esto significa que si el aire desciende de 18 °C a 7 °C, el vapor de
          agua presente en el aire condensa y forma rocío.
        </li>
      </ol>

      <h2 className="text-xl font-bold mt-8 mb-2 text-[#141414]" id="sudestada">
        Sudestada
      </h2>

      <p className="text-base leading-7 text-[#141414] my-2">
        La Sudestada es un viento fuerte del sudeste característico del Río de
        la Plata. Se produce cuando:
      </p>

      <ul className="list-disc text-sm md:text-base lg:text-lg mt-3 md:mt-4 pl-6 md:pl-8">
        <li className="text-base leading-7 text-[#141414] my-2">
          Un centro de alta presión se ubica al sur.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Un centro de baja presión se instala al norte del Río de la Plata.
        </li>
      </ul>

      <p className="text-base leading-7 text-[#141414] my-2">
        Esto genera fuerte oleaje y crecida del río. Por efecto Coriolis, en el
        hemisferio sur, las aguas tienden a desviarse hacia la izquierda, por
        eso las crecidas son mayores en la costa argentina que en la uruguaya.
      </p>

      <h2 className="text-xl font-bold mt-8 mb-2 text-[#141414]" id="pampero">
        Pampero
      </h2>

      <p className="text-base leading-7 text-[#141414] my-2">
        El Pampero es un frente frío proveniente del sudoeste. Es más frecuente
        en verano. Se produce cuando una masa de aire frío y seco desplaza a una
        masa cálida y húmeda.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        El aire frío del Pampero, al ser más denso, se desplaza por debajo del
        aire cálido, generando un frente frío. Esto provoca un cambio brusco en
        la temperatura, la presión y el viento, que suele soplar con fuerza
        desde el sudoeste. El Pampero puede generar condiciones de navegación
        difíciles debido a su intensidad y a los cambios repentinos en el clima.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Las nubes asociadas son las cumulonimbus, que tienen gran desarrollo
        vertical, producen tormentas severas y generan granizo y descargas
        eléctricas. Antes del pampero suele haber alta humedad, temperaturas
        elevadas y presión atmosférica baja.
      </p>
    </DocsLayout>
  );
};
