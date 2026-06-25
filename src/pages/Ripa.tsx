import { DocsLayout } from "../layout/Docs.tsx";
import { TableOfContents } from "../components/TableOfContents.tsx";
import modulosData from "../data/modulos.json";

export const Ripa = () => {
  return (
    <DocsLayout
      toc={<TableOfContents items={modulosData.sidebar[0].items[3].toc} />}
    >
      <h1 className="text-4xl font-extrabold tracking-tight text-(--color-primary) mb-4">
        Reglamento Internacional de Prevención de Abordajes
      </h1>

      <p className="text-xl text-[#757575] leading-relaxed">
        El R.I.P.A establece reglas, luces, señales sonoras, marcas y maniobras
        que deben realizar las embarcaciones para evitar colisiones en el mar.
      </p>

      <h2
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
        id="derechos-paso"
      >
        Derechos de paso
      </h2>

      <p className="text-base leading-7 text-[#141414] my-2">
        Una forma clara de ceder el paso es apuntar la embarcación hacia la popa
        de la otra embarcación.
      </p>

      <ul className="list-disc text-sm md:text-base lg:text-lg mt-3 md:mt-4 pl-6 md:pl-8">
        <li className="text-base leading-7 text-[#141414] my-2">
          Motor-motor, vuelta encontrada: ocurre cuando dos embarcaciones vienen
          frente a frente. Ambas deben mantenerse por estribor para evitar la
          colisión.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Motor-motor, cruce: cuando dos embarcaciones se cruzan en ángulo. La
          embarcación que tiene a la otra por estribor debe ceder el paso.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Motor-motor, alcance: cuando una embarcación alcanza a otra, la que
          alcanza debe desviarse por babor o por estribor.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Velero-motor: entre una embarcación a vela y una a motor, tiene
          derecho de paso el velero.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Vela-vela, amuras distintas: tiene derecho de paso el velero amurado a
          estribor.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Vela-vela, amuras iguales: debe ceder el barco que está a barlovento;
          tiene prioridad el que está a sotavento.
        </li>
      </ul>

      <h2
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
        id="luces-navegacion-posicion"
      >
        Luces de navegación o posición
      </h2>

      <p className="text-base leading-7 text-[#141414] my-2">
        Para navegar de noche, el R.I.P.A establece luces de navegación o luces
        de posición. Estas indican la posición y el rumbo de una embarcación a
        otras embarcaciones cercanas.
      </p>

      <ul className="list-disc text-sm md:text-base lg:text-lg mt-3 md:mt-4 pl-6 md:pl-8">
        <li className="text-base leading-7 text-[#141414] my-2">
          Luz roja: indica la banda de babor.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Luz verde: indica la banda de estribor.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Luz blanca: indica la popa.
        </li>
      </ul>

      <p className="text-base leading-7 text-[#141414] my-2">
        Las luces de proa abarcan 112,5° cada una, mientras que la luz de popa
        abarca 135°. En total cubren los 360° alrededor de la embarcación.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Si se ven al mismo tiempo la luz roja y la luz verde, significa que una
        embarcación se aproxima de frente, por lo que hay que evaluar la
        maniobra y el derecho de paso.
      </p>

      <h2
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
        id="prioridad"
      >
        Orden de prioridad
      </h2>

      <p className="text-base leading-7 text-[#141414] my-2">
        El R.I.P.A establece un orden general de prioridad. La máxima prioridad
        corresponde al primer caso.
      </p>

      <ol className="list-decimal text-sm md:text-base lg:text-lg mt-3 md:mt-4 pl-6 md:pl-8 space-y-3 text-[#444] leading-relaxed">
        <li className="text-base leading-7 text-[#141414] my-2">
          Buque sin gobierno: muestra dos luces rojas todo horizonte, una sobre
          otra, durante la noche; de día muestra dos esferas negras.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Buque con maniobra restringida: muestra luces roja-blanca-roja en
          vertical durante la noche; de día muestra esfera-rombo-esfera.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Buque dedicado a la pesca: muestra luz roja sobre blanca de noche; de
          día muestra dos conos negros unidos por el vértice.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Buque a vela: muestra las luces típicas de navegación de noche y las
          velas de día.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Buque a motor: muestra una luz blanca si mide menos de 50 metros de
          eslora y dos luces blancas si mide 50 metros o más.
        </li>
      </ol>

      <p className="text-base leading-7 text-[#141414] my-2">
        El velero no tiene prioridad absoluta: debe ceder el paso a buques sin
        gobierno, con maniobra restringida y dedicados a la pesca. Además, si un
        velero enciende el motor, pasa a considerarse buque a motor.
      </p>

      <h2
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
        id="luces-fondeo"
      >
        Luces de fondeo y varado
      </h2>

      <p className="text-base leading-7 text-[#141414] my-2">
        Si un buque está fondeado, no muestra luces de navegación, sino luces de
        fondeo. Si mide menos de 50 metros, muestra una luz blanca de 360° en
        alto durante la noche y una esfera negra durante el día.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Si mide más de 50 metros, muestra dos luces blancas de 360°. Si está
        varado, muestra dos luces rojas y una blanca de 360° en alto durante la
        noche, y tres esferas negras durante el día.
      </p>

      <h2
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
        id="remolcado"
      >
        Luces de remolcado
      </h2>

      <p className="text-base leading-7 text-[#141414] my-2">
        Cuando un buque remolca a otro, muestra luces de remolcador. Si el
        remolque es menor de 200 metros, muestra dos luces blancas de 225° en
        proa. Si es mayor o igual a 200 metros, muestra tres luces blancas en
        proa de 225°.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Además, independientemente de su eslora, muestra en popa una luz
        amarilla de 135°.
      </p>

      <h2
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
        id="canales-emergencia"
      >
        Canales de emergencia
      </h2>

      <p className="text-base leading-7 text-[#141414] my-2">
        La radio VHF es un elemento obligatorio a bordo. Los equipos fijos
        tienen mayor alcance por su mayor potencia y por ubicar la antena en un
        punto alto del barco; los portátiles (handy) tienen menor alcance por su
        menor potencia y antena baja. El alcance del VHF es limitado y adecuado
        para navegación costera y zonas como el Río de la Plata.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Existen 88 canales. El canal 16 es el canal internacional de emergencia
        y también se utiliza brevemente para contacto, pasando luego a un canal
        de trabajo para no ocuparlo. La llamada estándar incluye repetir varias
        veces el nombre del barco llamado y luego el propio.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Las comunicaciones de emergencia utilizan tres términos internacionales
        por el canal 16:
      </p>

      <ul className="list-disc text-sm md:text-base lg:text-lg mt-3 md:mt-4 pl-6 md:pl-8">
        <li className="text-base leading-7 text-[#141414] my-2">
          Mayday: peligro inminente para el barco o las personas.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Pan-Pan: urgencia importante sin riesgo inmediato de hundimiento.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Sécurité / Security: advertencias de seguridad para otros navegantes o
          alertas meteorológicas graves.
        </li>
      </ul>

      <p className="text-base leading-7 text-[#141414] my-2">
        Fuera del alcance del VHF existen sistemas satelitales de auxilio, como
        radiobalizas y GPS con tecnología inReach, que permiten enviar pedidos
        de socorro y mensajes.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        En las comunicaciones radiales se utiliza el alfabeto radiotelefónico
        internacional para deletrear y el código Q para mensajes breves. El
        reporte 5/5 indica señal totalmente legible y con buena intensidad.
      </p>

      <h2
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
        id="señales-acusticas"
      >
        Señales acústicas
      </h2>

      <p className="text-base leading-7 text-[#141414] my-2">
        Las señales acústicas se utilizan para comunicar maniobras, advertencias
        o situaciones de riesgo, especialmente cuando la visibilidad es
        reducida.
      </p>

      <ul className="list-disc text-sm md:text-base lg:text-lg mt-3 md:mt-4 pl-6 md:pl-8">
        <li className="text-base leading-7 text-[#141414] my-2">
          Una pitada corta: caigo a estribor.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Dos pitadas cortas: caigo a babor.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Tres pitadas cortas: retroceder.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Cinco pitadas cortas: señal de duda o peligro.
        </li>
      </ul>

      <h3 className="text-xl font-bold mt-8 mb-2 text-[#141414]">
        Maniobras de alcance
      </h3>

      <p className="text-base leading-7 text-[#141414] my-2">
        Podemos tener señales de alcance, estas señales se ven sobre todo en buques grandes (no es lo usual en embarcaciones deportivas), para indicar por qué banda se pretende adelantar.
      </p>

      <ul className="list-disc text-sm md:text-base lg:text-lg mt-3 md:mt-4 pl-6 md:pl-8">
        <li className="text-base leading-7 text-[#141414] my-2">
          2 pitadas largas y una corta: Pretendo alcanzarlo/pasarlo por su banda de estribor.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          2 pitadas largas y dos cortas: Pretendo alcanzarlo/pasarlo por su banda de babor.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          1 larga, 1 corta, 1 larga, 1 corta: Conformidad / OK (acepta la maniobra propuesta).
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          5 cortas: Disconformidad / no comprendo la maniobra / peligro.
        </li>
      </ul>

      <h3 className="text-xl font-bold mt-8 mb-2 text-[#141414]">
        Señales de recodo
      </h3>

      <p className="text-base leading-7 text-[#141414] my-2">
        En un recodo (curva/esquina) donde no hay visibilidad hacia lo que viene, el buque emite 1 pitada larga de advertencia.
      </p>

    </DocsLayout>
  );
};
