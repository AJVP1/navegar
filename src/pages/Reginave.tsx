import { DocsLayout } from "../layout/Docs.tsx";
import { TableOfContents } from "../components/TableOfContents.tsx";
import modulosData from "../data/modulos.json";

export const Reginave = () => {
  return (
    <DocsLayout
      toc={<TableOfContents items={modulosData.sidebar[0].items[5].toc} />}
    >
      <h1 className="text-4xl font-extrabold tracking-tight text-(--color-primary) mb-4">
        REGINAVE
      </h1>

      <p className="text-xl text-[#757575] leading-relaxed">
        El Reglamento General de la Navegación (REGINAVE) establece las normas
        que regulan la navegación deportiva y recreativa en Argentina. Define
        los requisitos para las embarcaciones, la documentación obligatoria y
        las condiciones necesarias para navegar de forma segura.
      </p>

      <h2
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
        id="categorias-navegantes-deportivos"
      >
        Categorías para navegantes deportivos
      </h2>

      <ol className="list-decimal text-sm md:text-base lg:text-lg mt-3 md:mt-4 pl-6 md:pl-8">
        <li className="text-base leading-7 text-[#141414] my-2">
          <strong>Conductor náutico:</strong> para motos de agua/jetski. Para
          esloras de 7 metros y potencia de 140hp. El área navegable es muy
          limitada.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          <strong>Timonel:</strong> nivel inicial, puede ser vela, moto o ambas
          cosas. Hasta 12 metros de eslora y potencia de 750hp. Puede navegar en
          zonas cercanas a la costa, ríos y lagos del país.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          <strong>Patrón:</strong> nivel intermedio. Puede salir del río de la
          plata siempre y cuando esté a 30 millas náuticas de la costa. Puede
          ser cualquier eslora y potencia de motor.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          <strong>Piloto:</strong> nivel avanzado. El piloto podría cruzar el
          atlántico y es el máximo a lo uno podría aspirar.
        </li>
      </ol>

      <h2
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
        id="elementos-timonel"
      >
        Elementos para timonel
      </h2>

      <p className="text-base leading-7 text-[#141414] my-2">
        Toda embarcación gobernada por un timonel debe contar con elementos de
        seguridad mínimos exigidos por la normativa.
      </p>

      <ul className="list-disc text-sm md:text-base lg:text-lg mt-3 md:mt-4 pl-6 md:pl-8">
        <li className="text-base leading-7 text-[#141414] my-2">
          <strong>Dos bengalas de mano rojas:</strong> tienen una duración de un
          minuto y medio a dos minutos. Tienen vencimiento: si es una marca
          nacional, dos años; las marcas extranjeras, que son más caras, tienen
          vencimiento a los cuatro años.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          <strong>Matafuegos:</strong> también tiene vencimiento.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          <strong>VHF (Very High Frequency):</strong> radio con ondas de alta
          frecuencia. En los celulares existe el número 106, gratuito (no
          requiere crédito), conocido como emergencias náuticas. Marcando ese
          número se comunica directamente con Prefectura. Para pedir auxilio de
          manera internacional la palabra es "MAYDAY".
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          <strong>Cizalla:</strong> tijera náutica grande que corta cable. Útil
          cuando en un velero se produce un desarbole: se rompe el mástil y con
          la cizalla se cortan los restos de cables para emprolijar todo.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          <strong>Elementos para sonidos:</strong> en caso de mala visibilidad
          (niebla, neblina) se exigen silbato, campana de bronce (campana para
          niebla) y corneta mecánica, que es un aerosol que al accionarlo emite
          un sonido tipo corneta.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          <strong>Hacha de incendio:</strong> tiene un lado con filo para romper
          acrílicos, vidrios o mamparos. Permite acceder a un compartimento
          cerrado en caso de incendio.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          <strong>Botiquín de emergencias:</strong> orientado a heridas e
          infecciones, pero conviene incluir también medicación para diarrea,
          quemaduras (pomadas y gasas) y mareo.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          <strong>Bomba de achique:</strong> si entra agua por una avería,
          permite achicarla y sacarla del barco.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          <strong>Sonda de mano, ancla y línea de fondeo:</strong> obligatorio
          para conocer la profundidad y poder fondear.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          <strong>Remo y bichero:</strong> para poder remar y tomar objetos que
          estén en el agua.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          <strong>Chaleco salvavidas</strong> por persona a bordo.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          <strong>Salvavidas circular</strong> para recoger a alguien del agua.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          <strong>Espejo de señales:</strong> para emitir reflejos del sol y
          pedir auxilio.
        </li>
      </ul>

      <h2
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
        id="elementos-patron"
      >
        Elementos para patrón
      </h2>

      <p className="text-base leading-7 text-[#141414] my-2">
        Las embarcaciones habilitadas para patrón deben contar con equipamiento
        adicional debido a las mayores distancias de navegación autorizadas.
      </p>

      <ul className="list-disc text-sm md:text-base lg:text-lg mt-3 md:mt-4 pl-6 md:pl-8">
        <li className="text-base leading-7 text-[#141414] my-2">
          <strong>Dos bengalas de mano rojas:</strong> tienen una duración de un
          minuto y medio a dos minutos. Tienen vencimiento: si es una marca
          nacional, dos años; las marcas extranjeras, que son más caras, tienen
          vencimiento a los cuatro años.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          <strong>Matafuegos ABC:</strong> también tiene vencimiento.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          <strong>Bengala con paracaídas:</strong> llega a una altura de
          aproximadamente 300 a 400 metros y empieza a descender lentamente con
          un paracaídas.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          <strong>Señal de humo naranja:</strong> elemento para pedir auxilio de
          día. También tiene vencimiento.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          <strong>VHF (Very High Frequency):</strong> radio con ondas de alta
          frecuencia. En los celulares existe el número 106, gratuito (no
          requiere crédito), conocido como emergencias náuticas. Marcando ese
          número se comunica directamente con Prefectura. Para pedir auxilio de
          manera internacional la palabra es "MAYDAY".
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          <strong>Cizalla:</strong> tijera náutica grande que corta cable. Útil
          cuando en un velero se produce un desarbole: se rompe el mástil y con
          la cizalla se cortan los restos de cables para emprolijar todo.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          <strong>Elementos para sonidos:</strong> en caso de mala visibilidad
          (niebla, neblina) se exigen silbato, campana de bronce (campana para
          niebla) y corneta mecánica, que es un aerosol que al accionarlo emite
          un sonido tipo corneta.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          <strong>Hacha de incendio:</strong> tiene un lado con filo para romper
          acrílicos, vidrios o mamparos. Permite acceder a un compartimento
          cerrado en caso de incendio.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          <strong>Botiquín de emergencias:</strong> orientado a heridas e
          infecciones, pero conviene incluir también medicación para diarrea,
          quemaduras (pomadas y gasas) y mareo.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          <strong>Bomba de achique:</strong> si entra agua por una avería,
          permite achicarla y sacarla del barco.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          <strong>Arnés:</strong> elemento que se coloca en el pecho para estar
          atado al barco.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          <strong>Sonda de mano, ancla y línea de fondeo:</strong> obligatorio
          para conocer la profundidad y poder fondear.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          <strong>Remo y bichero:</strong> para poder remar y tomar objetos que
          estén en el agua.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          <strong>Chaleco salvavidas</strong> por persona a bordo.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          <strong>Salvavidas circular</strong> para recoger a alguien del agua.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          <strong>Espejo de señales:</strong> para emitir reflejos del sol y
          pedir auxilio.
        </li>
      </ul>

      <h2
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
        id="identificacion-embarcaciones"
      >
        Identificación de embarcaciones
      </h2>

      <p className="text-base leading-7 text-[#141414] my-2">
        REGINAVE establece que las embarcaciones deportivas se distinguen entre
        sí mediante tres elementos:
      </p>

      <ul className="list-disc text-sm md:text-base lg:text-lg mt-3 md:mt-4 pl-6 md:pl-8">
        <li className="text-base leading-7 text-[#141414] my-2">
          <strong>Nombre de la embarcación:</strong> debe tener letras legibles
          y de tamaño adecuado, y debe estar escrito en la popa. El registro del
          nombre es zonal, por lo que puede existir un barco llamado "Rocío" en
          San Isidro y otro "Rocío" en Quilmes.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          <strong>Matrícula:</strong> funciona como la patente de un auto, es un
          número propio del barco. Se pinta en ambas aletas del casco. Es
          intransferible, no cambia aunque el barco se venda.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          <strong>Bandera:</strong> se relaciona con la matrícula; si el barco
          está matriculado en Argentina, forma parte de la flota argentina y
          debe usar la bandera nacional. Es obligatorio que el barco, en
          navegación, lleve la bandera.
        </li>
      </ul>

      <h2
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
        id="salida-pais"
      >
        Salida del país
      </h2>

      <p className="text-base leading-7 text-[#141414] my-2">
        REGINAVE establece que si una embarcación deportiva sale del país (por
        ejemplo, a Uruguay/Colonia), debe realizar un trámite ante Prefectura
        llamado despachar el barco (hacer el despacho). Para el despacho:
      </p>

      <ul className="list-disc text-sm md:text-base lg:text-lg mt-3 md:mt-4 pl-6 md:pl-8">
        <li className="text-base leading-7 text-[#141414] my-2">
          Deben presentarse el capitán y todos los integrantes de la
          tripulación.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Se presentan documentos y se completa un formulario.
        </li>
      </ul>

      <h3 className="text-xl font-bold mt-8 mb-2 text-[#141414]">
        Documentación requerida
      </h3>

      <ol className="list-decimal text-sm md:text-base lg:text-lg mt-3 md:mt-4 pl-6 md:pl-8">
        <li className="text-base leading-7 text-[#141414] my-2">
          Certificado de matrícula (donde consta el dueño); si el dueño no viaja debe presentar una autorización firmada.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Habilitación deportiva del capitán (timonel/patrón/piloto).
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Documento de identidad de todos los que viajan (DNI o pasaporte), ya que se realiza control migratorio.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Menores de 18 años deben estar autorizados para salir del país, como en cualquier viaje internacional.
        </li>
      </ol>

      <h3 className="text-xl font-bold mt-8 mb-2 text-[#141414]">
        El formulario
      </h3>

      <p className="text-base leading-7 text-[#141414] my-2">
        El formulario central del trámite se llama Rol de despacho. Incluye:
      </p>

      <ul className="list-disc text-sm md:text-base lg:text-lg mt-3 md:mt-4 pl-6 md:pl-8">
        <li className="text-base leading-7 text-[#141414] my-2">Datos del barco.</li>
        <li className="text-base leading-7 text-[#141414] my-2">Fecha y destino.</li>
        <li className="text-base leading-7 text-[#141414] my-2">Datos del capitán.</li>
        <li className="text-base leading-7 text-[#141414] my-2">Tripulación y acompañantes.</li>
      </ul>

      <p className="text-base leading-7 text-[#141414] my-2">
        En general, para un viaje Buenos Aires-Colonia-Buenos Aires se completan cuatro copias: una queda en prefectura argentina y 3 para el navegante. Al llegar a Colonia se firma y sella y queda una en Uruguay. Al regresar a Argentina se firma y sella una que queda como constancia de regreso a prefectura, y la última queda como constancia final del viaje para el navegante.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Una vez despachado el barco, prefectura otorga una hora de ventana para zarpar. Si por alguna razón el viaje no se realiza (por ejemplo, clima), se debe avisar y anular el despacho, porque Prefectura podría creer que el barco está navegando cuando en realidad no salió.
      </p>

      <h3 className="text-xl font-bold mt-8 mb-2 text-[#141414]">
        Bandera de cortesía
      </h3>

      <p className="text-base leading-7 text-[#141414] my-2">
        Cuando se navega en aguas extranjeras se mantiene la bandera propia (Argentina) en popa. Y además se iza una bandera de cortesía del país visitado en el mástil o en la proa.
      </p>

      <h2
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
        id="navegaciones-cortas"
      >
        Navegaciones cortas
      </h2>

      <p className="text-base leading-7 text-[#141414] my-2">
        Para navegaciones cortas dentro del país (por ejemplo, salir 2-3 horas y volver), generalmente no se hace despacho. Pero los clubes náuticos deben tener un Libro de entradas y salidas, donde el socio asienta:
      </p>

      <ul className="list-disc text-sm md:text-base lg:text-lg mt-3 md:mt-4 pl-6 md:pl-8">
        <li className="text-base leading-7 text-[#141414] my-2">Día y hora de salida.</li>
        <li className="text-base leading-7 text-[#141414] my-2">Nombre del barco.</li>
        <li className="text-base leading-7 text-[#141414] my-2">Capitán.</li>
        <li className="text-base leading-7 text-[#141414] my-2">Tripulación.</li>
        <li className="text-base leading-7 text-[#141414] my-2">Zona/destino estimado.</li>
        <li className="text-base leading-7 text-[#141414] my-2">Hora estimada de regreso.</li>
      </ul>

      <p className="text-base leading-7 text-[#141414] my-2">
        Esto es importante por seguridad: si el barco no vuelve, esos datos ayudan a iniciar la búsqueda.
      </p>

      <h2
        className="text-2xl font-bold mt-12 mb-4 text-[#141414] scroll-mt-20"
        id="otros-tramites"
      >
        Otros trámites
      </h2>

      <p className="text-base leading-7 text-[#141414] my-2">
        Entre los trámites más habituales vinculados a las embarcaciones se
        encuentran:
      </p>

      <ul className="list-disc text-sm md:text-base lg:text-lg mt-3 md:mt-4 pl-6 md:pl-8">
        <li className="text-base leading-7 text-[#141414] my-2">
          Cambio de nombre.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Cédula azul/autorizaciones.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Transferencia de dominio (compra-venta).
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Exposiciones por siniestros (abordajes, daños), para seguros.
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Toma de exámenes (teóricos y práctico).
        </li>
        <li className="text-base leading-7 text-[#141414] my-2">
          Otorgamiento de habilitaciones oficiales (con vencimiento cada 5 años).
        </li>
      </ul>
    </DocsLayout>
  );
};
