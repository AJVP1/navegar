import { DocsLayout } from "../layout/Docs.tsx";
import Note from "../components/Notes.tsx";
import { TableOfContents } from "../components/TableOfContents.tsx";
import modulosData from "../data/modulos.json";
import img1 from "../assets/img1.png";
import img2 from "../assets/img2.png";
import img3 from "../assets/img3.png";
import img4 from "../assets/img4.png";
import cornamuza from "../assets/cornamuza.png";
import veleta from "../assets/veleta.png";
import anemometro from "../assets/anemometro.png";
import brujula from "../assets/brujula.png";
import ecosonda from "../assets/ecosonda.png";
import posiciones from "../assets/posiciones.png";
import mastil from "../assets/mastil.png";
import botavara from "../assets/botavara.png";
import velamayor from "../assets/velamayor.png";
import velaproa from "../assets/velaproa.png";
import velafoque from "../assets/velafoque.png";
import spinnaker from "../assets/velaspinnaker.png";
import stays from "../assets/stays.png";
import grampin from "../assets/grampin.png";
import almirantazgo from "../assets/almirantazgo.png";
import hall from "../assets/hall.png";
import danforth from "../assets/danforth.png";
import arado from "../assets/arado.png";

export const Vocabulario = () => {
  return (
    <DocsLayout
      toc={<TableOfContents items={modulosData.sidebar[0].items[1].toc} />}
    >
      <h1 className="text-4xl font-extrabold tracking-tight text-(--color-primary) mb-4">
        Vocabulario marinero
      </h1>

      <p className="text-xl text-[#757575] leading-relaxed">
        Conjunto de términos propios de la navegación que permiten comprender
        indicaciones, reconocer partes de la embarcación y comunicarse
        correctamente a bordo.
      </p>

      <h2
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
        id="partes-principales"
      >
        Partes principales de una embarcación
      </h2>

      <ul className="list-disc text-sm md:text-base lg:text-lg mt-3 md:mt-4 pl-6 md:pl-8">
        <li className="text-base leading-7 text-[#141414] my-2">
          Proa: parte delantera de una embarcación.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Popa: parte trasera de una embarcación.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Babor: lado izquierdo de una embarcación.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Estribor: lado derecho de una embarcación.
        </li>

        <img
          src={img1}
          alt="Partes principales de una embarcación"
          className="my-4 rounded-lg w-full"
        />

        <li className="text-base leading-7 text-[#141414] my-2">
          Quillote: da estabilidad al velero y ayuda a enderezarlo cuando se
          inclina por acción del viento.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Orza: aleta regulable que funciona como plano de resistencia lateral
          para evitar que el barco se desplace de lado.
        </li>

        <img src={img2} alt="Orza" className="my-4 rounded-lg w-full" />

        <li className="text-base leading-7 text-[#141414] my-2">
          Quilla: columna vertebral de la embarcación. De ella suele sujetarse
          el quillote.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Crujía: línea que divide al barco en dos mitades, entre babor y
          estribor.
        </li>

        <img src={img3} alt="Orza" className="my-4 rounded-lg w-full" />

        <li className="text-base leading-7 text-[#141414] my-2">
          Cornamuza: pieza donde se amarran los cabos, tanto para fondeo como
          para amarre.
        </li>
        <img
          src={cornamuza}
          alt="Cornamuza"
          className="my-4 rounded-lg w-full"
        />

        <li className="text-base leading-7 text-[#141414] my-2">
          Amuras: partes delanteras laterales de la embarcación.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Través: parte media lateral de la embarcación.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Aletas: partes traseras laterales de la embarcación.
        </li>

        <img src={img4} alt="Orza" className="my-4 rounded-lg w-full" />
      </ul>

      <h2
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
        id="instrumentos"
      >
        Instrumentos de navegación
      </h2>

      <ul className="list-disc text-sm md:text-base lg:text-lg mt-3 md:mt-4 pl-6 md:pl-8">
        <li className="text-base leading-7 text-[#141414] my-2">
          Veleta: indica la dirección del viento.
        </li>
        <img src={veleta} alt="Veleta" className="my-4 rounded-lg w-full" />
        <li className="text-base leading-7 text-[#141414] my-2">
          Anemómetro: indica la velocidad del viento.
        </li>
        <img
          src={anemometro}
          alt="Anemómetro"
          className="my-4 rounded-lg w-full"
        />

        <li className="text-base leading-7 text-[#141414] my-2">
          Brújula: instrumento que indica la dirección respecto al norte
          magnético.
        </li>
        <img src={brujula} alt="Brújula" className="my-4 rounded-lg w-full" />
        <li className="text-base leading-7 text-[#141414] my-2">
          Sonda de mano / ecosonda: instrumentos utilizados para medir la
          profundidad del agua.
        </li>
        <img src={ecosonda} alt="Ecosonda" className="my-4 rounded-lg w-full" />
      </ul>

      <Note>
        <li className="text-base leading-7 text-[#141414] my-2">
          Milla náutica: unidad de distancia equivalente a 1852 metros.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Nudo: unidad de velocidad equivalente a una milla náutica por hora.
        </li>
      </Note>

      <h2
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
        id="posiciones"
      >
        Navegación con respecto al viento
      </h2>

      <ul className="list-disc text-sm md:text-base lg:text-lg mt-3 md:mt-4 pl-6 md:pl-8">
        <li className="text-base leading-7 text-[#141414] my-2">
          Enfachado: navegación a 0 grados, contra el viento. Sirve para frenar.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Ceñida: navegación a 45 grados contra el viento.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Través: navegación a 90 grados respecto del viento.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Aleta: navegación a 135 grados a favor del viento.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Empopada: navegación a 180 grados a favor del viento.
        </li>
      </ul>
      <img
        src={posiciones}
        alt="Posiciones"
        className="my-4 rounded-lg w-full"
      />

      <h2
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
        id="partes-velas"
      >
        Partes de las velas
      </h2>

      <ul className="list-disc text-sm md:text-base lg:text-lg mt-3 md:mt-4 pl-6 md:pl-8">
        <li className="text-base leading-7 text-[#141414] my-2">
          Mástil: estructura vertical que sostiene las velas.
        </li>
        <img src={mastil} alt="Mástil" className="my-4 rounded-lg w-full" />
        <li className="text-base leading-7 text-[#141414] my-2">
          Botavara: tubo horizontal que sostiene el extremo inferior de la vela
          mayor.
        </li>
        <img src={botavara} alt="Botavara" className="my-4 rounded-lg w-full" />
        <li className="text-base leading-7 text-[#141414] my-2">
          Vela mayor: vela principal del velero.
        </li>
        <img
          src={velamayor}
          alt="Vela mayor"
          className="my-4 rounded-lg w-full"
        />
        <li className="text-base leading-7 text-[#141414] my-2">
          Vela de proa: vela situada en la parte delantera, usada para mejorar
          maniobrabilidad y velocidad.
        </li>
        <img
          src={velaproa}
          alt="Vela de proa"
          className="my-4 rounded-lg w-full"
        />
        <li className="text-base leading-7 text-[#141414] my-2">
          Foque: vela sostenida en el stay de proa.
        </li>
        <img
          src={velafoque}
          alt="Vela de foque"
          className="my-4 rounded-lg w-full"
        />
        <li className="text-base leading-7 text-[#141414] my-2">
          Génova: vela de proa más grande que el foque.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Spinnaker: vela grande y ligera usada para navegar con viento a favor.
        </li>
        <img
          src={spinnaker}
          alt="Spinnaker"
          className="my-4 rounded-lg w-full"
        />
        <li className="text-base leading-7 text-[#141414] my-2">
          Stay de proa: cable que sostiene el mástil hacia proa.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Stay de popa: cable que sostiene el mástil hacia popa.
        </li>
        <img src={stays} alt="Stays" className="my-4 rounded-lg w-full" />
        <li className="text-base leading-7 text-[#141414] my-2">
          Obenques: cables que sostienen lateralmente el mástil para mantenerlo
          estable.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Crucetas: piezas desde donde se extienden los obenques para sostener
          el mástil.
        </li>
      </ul>

      <Note>
        <p className="text-base leading-7 text-[#141414] my-2">
          Amura a babor/estribor: lado desde donde viene el viento y donde los
          obenques quedan tensos.
        </p>
      </Note>

      <h2
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
        id="partes-casco"
      >
        Partes del casco
      </h2>

      <p className="text-base leading-7 text-[#141414] my-2">
        El casco puede ser de madera, fibra de vidrio o metal. En los barcos de
        madera existen piezas ensambladas, mientras que en los de fibra de
        vidrio o metal el casco suele ser una sola pieza reforzada internamente.
      </p>

      <ul className="list-disc text-sm md:text-base lg:text-lg mt-3 md:mt-4 pl-6 md:pl-8">
        <li className="text-base leading-7 text-[#141414] my-2">
          Quilla: pieza principal del barco, equivalente a la columna vertebral.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Roda: continuación de la quilla hacia proa.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Codaste: continuación de la quilla hacia popa.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Cuadernas: piezas curvas verticales, equivalentes a las costillas.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Cerretas: piezas horizontales que unen las cuadernas.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Varengas: refuerzos estructurales horizontales.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Baos: piezas que sostienen la cubierta de banda a banda.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Boleo: forma convexa de la cubierta que permite que el agua escurra
          hacia los costados.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Tracas: tablas exteriores del casco en barcos de madera.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Calafateado: sellado entre tracas para evitar filtraciones de agua.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Regala: perfil que recorre el perímetro de la cubierta.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Guardamancebo: estructura de seguridad que rodea la cubierta y ayuda a
          evitar caídas al agua.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Púlpito: estructura rígida ubicada en proa.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Balcón de popa: estructura rígida ubicada en popa.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Candeleros: parantes verticales por donde pasan los cables del
          guardamancebo.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Nervios: cables que completan el cerramiento del guardamancebo.
        </li>
      </ul>

      <h2
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
        id="dimensiones-embarcacion"
      >
        Dimensiones de una embarcación
      </h2>

      <ul className="list-disc text-sm md:text-base lg:text-lg mt-3 md:mt-4 pl-6 md:pl-8">
        <li className="text-base leading-7 text-[#141414] my-2">
          Eslora total: longitud total desde la proa hasta la popa.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Eslora en flotación: longitud de la embarcación sobre la línea de
          flotación.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Lanzamiento de proa/popa: diferencia entre la eslora total y la eslora
          en flotación.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Manga: ancho máximo de una embarcación.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Obra viva: parte del casco sumergida en el agua.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Obra muerta: parte del casco que está fuera del agua.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Calado: profundidad de la embarcación bajo la línea de flotación.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Francobordo: distancia vertical entre la línea de flotación y la
          cubierta.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Varado: estado de una embarcación cuando queda fuera del agua o
          apoyada en el fondo.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Sondaje: profundidad medida en un punto determinado.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Margen de seguridad: diferencia entre el sondaje y el calado.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Puntal: altura desde la quilla hasta la cubierta.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Altura interior: altura disponible dentro de la embarcación.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Desplazamiento: peso total de la embarcación.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Principio de Arquímedes: todo cuerpo sumergido recibe un empuje hacia
          arriba igual al peso del fluido desplazado.
        </li>
      </ul>

      <h2
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
        id="fondeo"
      >
        Fondeo
      </h2>

      <p className="text-base leading-7 text-[#141414] my-2">
        Fondear es asegurar una embarcación en un lugar mediante un ancla. La
        línea de fondeo está compuesta por cabo y cadena: el cabo absorbe los
        movimientos y la cadena ayuda a mantener el ancla trabajando sobre el
        fondo.
      </p>

      <ul className="list-disc text-sm md:text-base lg:text-lg mt-3 md:mt-4 pl-6 md:pl-8">
        <li className="text-base leading-7 text-[#141414] my-2">
          Línea de fondeo: conjunto de cabo y cadena que une la embarcación al
          ancla.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Deriva: desplazamiento de la embarcación por viento o corriente.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Radio de borneo: área circular en la que se mueve la embarcación
          mientras está fondeada.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Hacer cabeza: situación en la que el ancla se clavó en el fondo y
          cumple su función.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Garrear: cuando el ancla se desliza por el fondo sin agarrar.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Tenedero: calidad del fondo para el fondeo. Los fondos blandos suelen
          ser mejores tenederos.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Borneo: cambio en la dirección del viento que modifica la posición del
          barco fondeado.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Catenaria: curvatura de la línea de fondeo generada por su propio
          peso.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Alarma de garreo: función de GPS que avisa si el barco se está
          desplazando.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Orinque: cabo auxiliar que facilita la recuperación del ancla.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Levar el ancla: levantar el ancla tirando verticalmente de la línea de
          fondeo.
        </li>
      </ul>

      <h2
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
        id="modelos-anclas"
      >
        Modelos de anclas
      </h2>

      <ul className="list-disc text-sm md:text-base lg:text-lg mt-3 md:mt-4 pl-6 md:pl-8">
        <li className="text-base leading-7 text-[#141414] my-2">
          Grampín: ancla antigua, fácil de hacer cabeza y útil en fondos duros.
        </li>
        <img
          src={grampin}
          alt="Ancla Grampín"
          className="my-4 rounded-lg w-full"
        />

        <li className="text-base leading-7 text-[#141414] my-2">
          Plegadiza: similar al grampín, pero plegable. Trabaja mejor en fondos
          blandos.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          De cepo / Almirantazgo: ancla clásica y pesada, utilizada para malos
          tiempos.
        </li>
        <img
          src={almirantazgo}
          alt="Ancla Almirantazgo"
          className="my-4 rounded-lg w-full"
        />
        <li className="text-base leading-7 text-[#141414] my-2">
          Hall: ancla pesada, común en embarcaciones grandes.
        </li>
        <img src={hall} alt="Ancla Hall" className="my-4 rounded-lg w-full" />
        <li className="text-base leading-7 text-[#141414] my-2">
          Danforth: ancla muy usada en el Río de la Plata, con dos uñas grandes
          plegables.
        </li>
        <img
          src={danforth}
          alt="Ancla Danforth"
          className="my-4 rounded-lg w-full"
        />

        <li className="text-base leading-7 text-[#141414] my-2">
          Benson: modelo de ancla incluido dentro de los tipos tradicionales.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Arado: ancla útil para fondos blandos, aunque difícil de guardar.
        </li>
        <img src={arado} alt="Ancla Arado" className="my-4 rounded-lg w-full" />
        <li className="text-base leading-7 text-[#141414] my-2">
          Bruce: ancla con forma similar a una mano de tres dedos; no tiene
          pliegues y es difícil de guardar.
        </li>
      </ul>
    </DocsLayout>
  );
};
