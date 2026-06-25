import { DocsLayout } from "../layout/Docs.tsx";
import { TableOfContents } from "../components/TableOfContents.tsx";
import modulosData from "../data/modulos.json";

export const Precauciones = () => {
  return (
    <DocsLayout
      toc={<TableOfContents items={modulosData.sidebar[0].items[8].toc} />}
    >
      <h1 className="text-4xl font-extrabold tracking-tight text-(--color-primary) mb-4">
        Precauciones
      </h1>

      <p className="text-xl text-[#757575] leading-relaxed">
        Durante la navegación pueden aparecer distintas averías o situaciones de
        emergencia. Conocer los riesgos más frecuentes y saber cómo actuar
        permite evitar que un problema menor se convierta en un accidente grave.
      </p>

      <h2
        id="incendios"
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
      >
        Incendios
      </h2>

      <p className="text-base leading-7 text-[#141414] my-2">
        Aunque parezca difícil imaginarlo, un barco puede incendiarse con mucha
        facilidad. Gran parte de los materiales que lo componen son inflamables:
        velas fabricadas con materiales sintéticos como dacrón o kevlar, fibra
        de vidrio, colchonetas, maderas, garrafas y tanques de combustible.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Los únicos elementos que prácticamente no pueden arder son los
        metálicos, como el mástil de aluminio, los obenques y los estayes. Sin
        embargo, en una embarcación conviven combustibles sólidos, líquidos y
        gaseosos, por lo que siempre existe riesgo de incendio.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Las estadísticas muestran que los incendios son más frecuentes en los
        barcos a motor que en los veleros, principalmente por la presencia de
        grandes depósitos de combustible.
      </p>

      <h2
        id="triangulo-fuego"
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
      >
        Triángulo del fuego
      </h2>

      <p className="text-base leading-7 text-[#141414] my-2">
        Para que un incendio pueda iniciarse y mantenerse deben estar presentes
        tres elementos fundamentales. Estos forman el denominado triángulo del
        fuego. Si cualquiera de ellos desaparece, el fuego se extingue.
      </p>

      <ol className="list-decimal text-sm md:text-base lg:text-lg mt-3 md:mt-4 pl-6 md:pl-8">
        <li className="text-base leading-7 text-[#141414] my-2">
          <strong>Combustible:</strong> material que alimenta el fuego. Puede
          ser sólido, líquido o gaseoso.
        </li>

        <li className="text-base leading-7 text-[#141414] my-2">
          <strong>Oxígeno o comburente:</strong> es el oxígeno presente en el
          aire que permite la combustión.
        </li>

        <li className="text-base leading-7 text-[#141414] my-2">
          <strong>Temperatura:</strong> energía necesaria para iniciar y
          mantener el proceso de combustión.
        </li>
      </ol>

      <p className="text-base leading-7 text-[#141414] my-2">
        Los combustibles sólidos requieren temperaturas más elevadas para
        encenderse. Por ejemplo, una pequeña llama normalmente no alcanza para
        prender fuego un escritorio de madera. En cambio, los combustibles
        líquidos o gaseosos son mucho más peligrosos, ya que una simple chispa,
        un fósforo o un cigarrillo pueden iniciar el incendio.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Siempre que sea posible, una forma de combatir el fuego consiste en
        retirar el combustible que todavía no se ha incendiado. Por ejemplo,
        apartar colchonetas u otros elementos inflamables que aún no fueron
        alcanzados por las llamas.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Otra posibilidad consiste en eliminar el oxígeno. Si el incendio se
        desarrolla dentro de un compartimiento cerrado donde no hay personas,
        puede ser conveniente mantenerlo cerrado para impedir la entrada de aire
        y evitar que el fuego se intensifique.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Además del matafuegos tipo ABC, resulta muy útil contar con un hacha de
        incendio. Esta herramienta posee un filo en un extremo y una punta en el
        otro, permitiendo romper acrílicos, abrir compartimientos o rescatar
        personas atrapadas.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Los incendios producidos por combustibles sólidos pueden combatirse con
        agua utilizando el balde de achique o la bomba de achique. Sin embargo,
        nunca debe utilizarse agua sobre combustibles líquidos o gaseosos, ya
        que el fuego puede propagarse aún más. En esos casos debe emplearse el
        matafuegos.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Los combustibles sólidos son aquellos que, una vez consumidos por el
        fuego, dejan residuos carbonizados. Entre ellos se encuentran la madera,
        el cartón y muchos plásticos.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Para disminuir la temperatura de un incendio se utiliza agua. Al entrar
        en contacto con las llamas, el agua se evapora y ese proceso absorbe una
        gran cantidad de calor, enfriando el combustible y ayudando a extinguir
        el fuego.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Un ejemplo cotidiano de este fenómeno ocurre en el cuerpo humano. Cuando
        hace calor transpiramos; al evaporarse el sudor, la piel se enfría y
        ayuda a mantener la temperatura corporal.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        El mismo principio se utilizaba antiguamente con las cantimploras
        metálicas recubiertas por una tela. Al humedecer esa tela, el agua se
        evaporaba lentamente y enfriaba el líquido contenido en el interior.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        De igual manera, si se desea enfriar una botella durante una navegación
        o un campamento sin disponer de una heladera, puede envolverse con una
        toalla húmeda y dejarla a la sombra. La evaporación del agua disminuirá
        gradualmente la temperatura del contenido.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Cuando no es posible utilizar agua, el incendio debe combatirse con un
        matafuegos o intentando asfixiar las llamas mediante una manta. La manta
        ignífuga resulta especialmente efectiva porque impide el ingreso de
        oxígeno al fuego.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Si una persona tiene la ropa incendiada, nunca debe utilizarse el
        matafuegos directamente sobre ella, ya que sus componentes químicos
        pueden causar lesiones en la piel y los ojos. En estos casos es
        preferible envolverla con una manta o arrojarle agua para extinguir las
        llamas.
      </p>

      <h2
        id="matafuegos"
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
      >
        Matafuegos
      </h2>

      <p className="text-base leading-7 text-[#141414] my-2">
        Toda embarcación debe contar con un matafuegos del tipo ABC, el mismo
        utilizado en automóviles y edificios. Las letras A, B y C identifican
        los distintos tipos de incendios que puede combatir.
      </p>

      <ul className="list-disc text-sm md:text-base lg:text-lg mt-3 md:mt-4 pl-6 md:pl-8">
        <li className="text-base leading-7 text-[#141414] my-2">
          <strong>Tipo A:</strong> incendios producidos por combustibles
          sólidos, como madera, cartón o plásticos.
        </li>

        <li className="text-base leading-7 text-[#141414] my-2">
          <strong>Tipo B:</strong> incendios originados por combustibles
          líquidos o gaseosos.
        </li>

        <li className="text-base leading-7 text-[#141414] my-2">
          <strong>Tipo C:</strong> incendios donde existen equipos eléctricos o
          cables energizados.
        </li>
      </ul>

      <p className="text-base leading-7 text-[#141414] my-2">
        En un incendio de tipo C nunca debe utilizarse agua, ya que conduce la
        electricidad y puede provocar una descarga eléctrica sobre quien intenta
        apagar el fuego.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Tampoco debe utilizarse agua sobre incendios de tipo B. Los combustibles
        líquidos suelen flotar sobre el agua, por lo que en lugar de apagar el
        fuego este puede expandirse y agravarse.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Existen además otros dos tipos de incendios menos frecuentes en la vida
        cotidiana, pero que conviene conocer.
      </p>

      <ul className="list-disc text-sm md:text-base lg:text-lg mt-3 md:mt-4 pl-6 md:pl-8">
        <li className="text-base leading-7 text-[#141414] my-2">
          <strong>Tipo D:</strong> producido por determinados metales como
          litio, magnesio, potasio, zinc o titanio. Requiere un matafuegos
          especialmente diseñado para este tipo de materiales.
        </li>

        <li className="text-base leading-7 text-[#141414] my-2">
          <strong>Tipo K:</strong> corresponde a incendios provocados por
          aceites y grasas de cocina, habituales en cocinas industriales o de
          grandes embarcaciones de pasajeros.
        </li>
      </ul>

      <p className="text-base leading-7 text-[#141414] my-2">
        Debido a la posibilidad de sufrir quemaduras durante un incendio, toda
        embarcación debe contar además con un botiquín de primeros auxilios
        equipado con elementos específicos para tratar este tipo de lesiones,
        como vendas, gasas y pomadas para quemaduras.
      </p>

      <h2
        id="rumbos"
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
      >
        Rumbos (vías de agua)
      </h2>

      <p className="text-base leading-7 text-[#141414] my-2">
        Otro accidente que puede producirse es la aparición de un rumbo en el
        casco. En este contexto, la palabra rumbo no hace referencia a la
        dirección de navegación, sino a un orificio o avería por el cual
        comienza a ingresar agua al interior de la embarcación.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Un rumbo puede producirse por una colisión con una roca, un tronco, un
        objeto sumergido o cualquier otro obstáculo que dañe el casco.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Ante la presencia de una vía de agua, la primera medida consiste en
        comenzar inmediatamente las tareas de achique utilizando el balde de
        achique o la bomba de achique para extraer la mayor cantidad de agua
        posible.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Cuanto más profundo se encuentre el rumbo respecto de la línea de
        flotación, mayor será la presión del agua y, por lo tanto, mayor será el
        caudal que ingrese al interior del barco.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Si el rumbo se encuentra cerca de la línea de flotación, una maniobra
        útil consiste en escorar la embarcación hacia la banda opuesta para
        levantar el sector dañado y disminuir el ingreso de agua.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        En los ríos es frecuente encontrar objetos flotando, especialmente
        después de inundaciones. Troncos, garrafas u otros elementos pueden
        golpear el casco y producir este tipo de averías.
      </p>

      <h2
        id="espiches"
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
      >
        Espiches
      </h2>

      <p className="text-base leading-7 text-[#141414] my-2">
        Cuando la vía de agua es pequeña puede utilizarse un elemento llamado
        espiche. Se trata de un cono de madera blanda y sin pintar que, al
        entrar en contacto con el agua, absorbe humedad, se hincha y sella con
        mayor eficacia el orificio.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Existen espiches de distintos tamaños para adaptarse a diferentes
        diámetros de perforaciones. Son especialmente útiles para obturar
        tuberías o pasacascos dañados.
      </p>

      <h2
        id="palet-colision"
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
      >
        Palet de colisión
      </h2>

      <p className="text-base leading-7 text-[#141414] my-2">
        Otra herramienta utilizada para disminuir el ingreso de agua es el palet
        de colisión. Consiste en una lona impermeable con cabos en sus extremos
        que se coloca por el exterior del casco, cubriendo la zona dañada.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        La presión ejercida por el agua mantiene la lona adherida al casco,
        reduciendo considerablemente el ingreso de agua mientras se navega hacia
        un lugar seguro.
      </p>

      <h2
        id="desarboladura"
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
      >
        Desarboladura
      </h2>

      <p className="text-base leading-7 text-[#141414] my-2">
        Otro accidente posible en un velero es la desarboladura, es decir, la
        rotura o pérdida del mástil.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        En estas situaciones resulta muy útil disponer de una cizalla
        corta-cables para cortar obenques, estayes u otros cables que puedan
        quedar tensionados o representar un peligro para la embarcación y su
        tripulación.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Si el recorrido restante es largo y el combustible del motor puede no
        ser suficiente, es posible improvisar un aparejo de fortuna utilizando
        parte del mástil y otros elementos disponibles para continuar navegando
        a vela.
      </p>

      <h2
        id="rotura-timon"
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
      >
        Rotura de timón
      </h2>

      <p className="text-base leading-7 text-[#141414] my-2">
        La rotura del timón, especialmente de la pala sumergida, provoca la
        pérdida del gobierno de la embarcación.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Si la embarcación dispone de un motor fuera de borda, este puede
        utilizarse para gobernar orientando la hélice hacia uno u otro lado.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        En cambio, con un motor interno esta alternativa no existe, por lo que
        puede ser necesario construir un timón de fortuna.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        En un velero puede aprovecharse un tangón junto con una tabla para
        fabricar una pala improvisada, controlándola mediante cabos. En
        embarcaciones pequeñas también pueden utilizarse remos, tablas o incluso
        un balde para generar resistencia en el agua y recuperar parcialmente el
        gobierno.
      </p>

      <h2
        id="hombre-al-agua"
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
      >
        Hombre al agua
      </h2>

      <p className="text-base leading-7 text-[#141414] my-2">
        Uno de los accidentes más comunes en los veleros es la caída de una
        persona al agua. Esto ocurre con mayor frecuencia que en las
        embarcaciones a motor debido al movimiento constante del barco y a que
        la tripulación suele desplazarse por cubierta para realizar distintas
        maniobras.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Ante esta situación, la primera acción debe ser alertar a toda la
        tripulación gritando claramente: <strong>"¡Hombre al agua!"</strong>. De
        esta manera, todos conocerán la emergencia y podrán colaborar en la
        maniobra de rescate.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Inmediatamente debe arrojarse al agua el salvavidas circular
        reglamentario. Este elemento, normalmente de color naranja y ubicado en
        la popa de la embarcación, posee un mayor peso que un chaleco
        salvavidas, permitiendo lanzarlo a mayor distancia y con mayor
        precisión.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        El salvavidas circular permite que una o varias personas permanezcan a
        flote mientras esperan el rescate. Reglamentariamente debe estar unido a
        un cabo flotante de 28 metros de longitud.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Una vez lanzado el salvavidas, debe soltarse completamente el cabo
        flotante. De esta forma, la persona que se encuentra en el agua puede
        alcanzar el cabo aunque no llegue directamente al salvavidas, tirando de
        él hasta llegar a la rosca salvavidas.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Este cabo también facilita la recuperación desde la embarcación. Al
        regresar al lugar del accidente, la tripulación puede enganchar el cabo
        con un bichero y acercar el salvavidas sin necesidad de aproximarse con
        tanta precisión.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Otro elemento obligatorio del salvavidas es el silbato. Su sonido agudo
        permite localizar con mayor facilidad a la persona en el agua, ya que
        alcanza una distancia mucho mayor que la voz humana.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Conocer estos procedimientos y contar con el equipamiento adecuado
        permite actuar con rapidez frente a una emergencia, aumentando
        considerablemente las posibilidades de controlar la situación y proteger
        la vida de la tripulación.
      </p>
    </DocsLayout>
  );
};
