import { DocsLayout } from "../layout/Docs.tsx";
import { TableOfContents } from "../components/TableOfContents.tsx";
import modulosData from "../data/modulos.json";
import Note from "../components/Notes.tsx";

export const Iala = () => {
  return (
    <DocsLayout
      toc={<TableOfContents items={modulosData.sidebar[0].items[4].toc} />}
    >
      <h1 className="text-4xl font-extrabold tracking-tight text-(--color-primary) mb-4">
        Sistema I.A.L.A.
      </h1>

      <p className="text-xl text-[#757575] leading-relaxed">
        La International Association of Lighthouse Authorities (IALA) establece
        un sistema internacional de balizamiento utilizado para señalizar
        canales, peligros y zonas de navegación segura.
      </p>

      <h2
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
        id="boyas-laterales"
      >
        Boyas laterales
      </h2>

      <p className="text-base leading-7 text-[#141414] my-2">
        Las marcas laterales indican los límites de un canal navegable y
        permiten identificar cuál es la banda de babor y cuál es la banda de
        estribor al ingresar desde el mar o avanzar por el sentido convencional
        de balizamiento.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Las boyas laterales se colocan al costado de lo que se quiere indicar,
        por eso se llaman "laterales".
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Un ejemplo típico es el marcado de un canal, como los canales que se ven
        en la carta (por ejemplo, el Canal Mitre o el Canal Fación). En esos
        canales, los barcos —especialmente los de gran calado, como cargueros—
        deben navegar dentro de la zona profunda, porque si salen del canal
        pueden quedar varados e incluso llegar a averiarse. Entonces, ese canal
        está indicado con boyas de un lado rojo y del otro lado verde.
      </p>

      <h3 className="text-xl font-bold mt-8 mb-3 text-[#141414]">
        Boya de babor
      </h3>

      <ul className="list-disc text-sm md:text-base lg:text-lg mt-3 md:mt-4 pl-6 md:pl-8">
        <li className="text-base leading-7 text-[#141414] my-2">Color rojo.</li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Forma cilíndrica o castillete.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Marca el lado de babor del canal.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Debe dejarse por babor al ingresar desde el mar.
        </li>
      </ul>

      <h3 className="text-xl font-bold mt-8 mb-3 text-[#141414]">
        Boya de estribor
      </h3>

      <ul className="list-disc text-sm md:text-base lg:text-lg mt-3 md:mt-4 pl-6 md:pl-8">
        <li className="text-base leading-7 text-[#141414] my-2">
          Color verde.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Forma cónica.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Marca el lado de estribor del canal.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Debe dejarse por estribor al ingresar desde el mar.
        </li>
      </ul>

      <Note title="Sistema A" icon="info">
        En el Sistema A, utilizado en Argentina, Uruguay y la mayor parte del
        mundo, la regla práctica es: rojo a babor, verde a estribor.
      </Note>

      <h2
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
        id="canal-preferido"
      >
        Canal preferido
      </h2>

      <p className="text-base leading-7 text-[#141414] my-2">
        ¿Qué sentido tiene hablar de boyas de canal preferido? Esto tiene que
        ver con la aparición de una bifurcación. O sea, por ejemplo: un barco
        viene navegando por un canal y de pronto ese canal se bifurca. Que se
        bifurque significa que hay como una ramificación: existe la opción de
        seguir para estribor o para babor. Esos dos canales que surgen (el de
        estribor y el de babor) a su vez van a tener boyas de canal.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Pero a veces pasa que uno de esos dos canales, en este caso digamos el
        de estribor, es preferido. Que sea preferido significa que el canal de
        estribor sobre todo tiene más profundidad, es un canal más importante.
        Tiene más profundidad: es preferido.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        La boya del canal preferido a estribor va a ser totalmente verde, va a
        tener en el tope un cilindro verde, y va a tener un detalle rojo, como
        que sus vecinas rojas le confieren un detalle: va a tener en el medio
        una franja horizontal roja. O sea que la boya en sí es toda verde con
        una franja horizontal roja en el medio. O sea que se vería: verde - roja
        - verde.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        De noche tiene luz verde, pero para las boyas de canal preferido se
        reserva especialmente un tipo de ritmo lumínico. El ritmo lumínico
        reservado es destellos "2 + 1".
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        La boya de canal preferido a babor va a tener más peso es el rojo.
        Entonces va a ser una boya totalmente roja, que va a tener en el tope un
        cono rojo, pero va a tener un detalle verde: una franja horizontal verde
        en el medio. O sea que esta boya de canal preferido ahora se va a ver
        con tres franjas: rojo - verde - rojo.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        De noche, en el caso de canal preferido a babor, con luz roja, el ritmo
        lumínico es destellos 2 + 1. Siempre "2 + 1" corresponde a estas boyas;
        en el caso de canal preferido a babor con luz roja.
      </p>

      <h2
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
        id="boya-peligro-aislado"
      >
        Boya de peligro aislado
      </h2>

      <p className="text-base leading-7 text-[#141414] my-2">
        Otro tipo de boya que incorporó IALA es la boya de peligro aislado. La
        finalidad de esta boya es indicar un peligro puntual, como una roca o un
        barco hundido.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Esta boya va a ser totalmente negra con una franja horizontal roja en el
        medio. O sea que se vería: negra - roja - negra. Y el tope está indicado
        con dos esferas negras. Dos esferas negras indican peligro aislado como
        señal de tope.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Y a la noche van a poder ver en la carta, por ejemplo si miran el Don
        Alejandro... van a ver que la luz de peligro aislado es blanca y está
        caracterizada por tener dos destellos cada una cierta cantidad de
        segundos: luz blanca, dos destellos.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Imaginemos: ustedes vienen navegando con la proa hacia el pizarrón y
        tienen de su proa esta boya. La distinguen como de peligro aislado.
        Entonces está la posibilidad de caer a estribor o caer a babor para
        esquivar este peligro.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        La regla sería que conviene, ante un peligro, en lo posible pasar a
        sotavento del peligro. En este caso, caer a estribor, porque imaginemos
        que si pasase por este lado (por barlovento del peligro) podría pasar
        que estoy en una lancha y de pronto el motor se planta porque se me
        acaba el combustible, o porque la hélice enganchó alguna basura.
      </p>

      <h2
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
        id="boya-aguas-seguras"
      >
        Boya de aguas seguras
      </h2>

      <p className="text-base leading-7 text-[#141414] my-2">
        Esta boya, si la veo, me deja tranquilo porque me indica buenas
        condiciones para navegar.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        La boya es una boya que está pintada con franjas verticales rojas y
        blancas: verticalmente rojo y blanco. Y como tope tiene una esfera roja,
        una esfera roja como tope. Y esta boya, por ejemplo en la entrada a
        puerto (la entrada al puerto de Olivos, entrar al puerto de Núñez), es
        típica. En el léxico del río se la conoce como "boya payasa". Tiene que
        ver seguramente con el tope rojo, que hace acordar a la nariz roja de
        payaso.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Y van a ver en la carta que la luz a la noche es blanca, y que en el
        caso de esta boya el ritmo lumínico tiene algo especial. Van a ver que
        aparece en la carta un "Mo" (luz blanca "Mo"). "Mo" significa Morse.
      </p>

      <h2
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
        id="boya-medio-canal"
      >
        Boya de medio canal
      </h2>

      <p className="text-base leading-7 text-[#141414] my-2">
        Por ejemplo, lo van a encontrar sobre el Canal Mitre. Van a ver que acá
        está la costa de Buenos Aires y está el Canal Mitre indicado con boyas
        rojas y verdes. Y van a ver que el Canal Mitre, para el este, hay como
        unos rectángulos que dicen "zona de refulado", tanto acá como también
        más al sur.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Esa zona de refulado es donde se tira el material cuando las dragas
        trabajan. O sea, vimos que para mantener un canal y que puedan pasar los
        barcos grandes cargados, tiene que estar en 11-12 metros de profundidad.
        Entonces, para lograr eso, por ejemplo el Canal Mitre, entra una
        aplicación que se llama draga. La draga tiene tuberías; con estas
        tuberías va rompiendo el fondo y chupando el material. Y con tuberías
        largas (200-300 metros), el material es tirado al costado: refulado.
        Refulado es ese material que se tira. Por eso "área de refulado" es
        donde se tira el material.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Van a ver que hay un paso donde no hay refulado. Hay un sector donde
        aparece una boya que van a ver que dice "MBE", y después más afuera otra
        cosa que dice "La Nena". Entonces ahí, estas boyas "payasas" están
        cumpliendo la función de boyas de medio canal, siguiendo el eje del
        canal. Y eso lo logro primero pasando cerca de la MBE y después pasando
        cerca de La Nena. Y después de ahí ya puedo encarar para ir a Colonia, o
        ir hacia el este.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Pero eso barcos que salen de Núñez, Olivos, o de San Fernando, tienen
        que venir acá para cruzar el Mitre. No se pueden cruzar, por ejemplo, el
        Canal Mitre frente a San Isidro o frente a Olivos porque está ese sector
        de refulado.
      </p>

      <h2
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
        id="boya-senal-especial"
      >
        Boya de señal especial
      </h2>

      <p className="text-base leading-7 text-[#141414] my-2">
        Vieron que en la calle, cuando encontramos algo amarillo o luz amarilla,
        indica precaución, sin ir más lejos el semáforo. Entonces la señal
        especial es amarilla, y es como una boya "comodín", o sea no tiene una
        función especialmente indicada sino que puede indicar varias cosas.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Las señales especiales son totalmente amarillas. Totalmente amarilla,
        por ejemplo una boya, y tiene arriba como tope una equis amarilla.
      </p>

      <h2
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
        id="boyas-cardinales"
      >
        Boyas cardinales
      </h2>

      <p className="text-base leading-7 text-[#141414] my-2">
        Las marcas cardinales indican dónde se encuentra el agua navegable con
        respecto a un peligro. Se identifican utilizando los puntos cardinales.
      </p>

      <h3 className="text-xl font-bold mt-8 mb-3 text-[#141414]">
        Cardinal Norte
      </h3>

      <p className="text-base leading-7 text-[#141414] my-2">
        Indica que el agua segura se encuentra al norte de la marca.
      </p>

      <ul className="list-disc text-sm md:text-base lg:text-lg mt-3 md:mt-4 pl-6 md:pl-8">
        <li className="text-base leading-7 text-[#141414] my-2">
          Dos conos apuntando hacia arriba. Pintada mitad de arriba negra, mitad
          de abajo amarilla.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Luz nocturna blanca isófasica.
        </li>
      </ul>

      <h3 className="text-xl font-bold mt-8 mb-3 text-[#141414]">
        Cardinal Sur
      </h3>

      <p className="text-base leading-7 text-[#141414] my-2">
        Indica que el agua segura se encuentra al sur de la marca.
      </p>

      <ul className="list-disc text-sm md:text-base lg:text-lg mt-3 md:mt-4 pl-6 md:pl-8">
        <li className="text-base leading-7 text-[#141414] my-2">
          Dos conos apuntando hacia abajo. Pintada mitad de arriba amarilla,
          mitad de abajo negra.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Luz nocturna blanca con 6+1 destellos cada 10 segundos.
        </li>
      </ul>

      <h3 className="text-xl font-bold mt-8 mb-3 text-[#141414]">
        Cardinal Este
      </h3>

      <p className="text-base leading-7 text-[#141414] my-2">
        Indica que el agua segura se encuentra al este de la marca.
      </p>

      <ul className="list-disc text-sm md:text-base lg:text-lg mt-3 md:mt-4 pl-6 md:pl-8">
        <li className="text-base leading-7 text-[#141414] my-2">
          Dos conos unidos por la base (uno hacia arriba y otro hacia abajo).
          Pintada con tres franjas, negro-amarillo-negro.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Luz nocturna blanca con tres destellos cada 10 segundos.
        </li>
      </ul>

      <h3 className="text-xl font-bold mt-8 mb-3 text-[#141414]">
        Cardinal Oeste
      </h3>

      <p className="text-base leading-7 text-[#141414] my-2">
        Indica que el agua segura se encuentra al oeste de la marca.
      </p>

      <ul className="list-disc text-sm md:text-base lg:text-lg mt-3 md:mt-4 pl-6 md:pl-8">
        <li className="text-base leading-7 text-[#141414] my-2">
          Dos conos unidos por el vértice. Pintada con tres franjas,
          amarillo-negro-amarillo.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Luz nocturna blanca con nueve destellos cada 10 segundos.
        </li>
      </ul>
    </DocsLayout>
  );
};
