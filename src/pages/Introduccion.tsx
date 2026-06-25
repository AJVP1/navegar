import { DocsLayout } from "../layout/Docs.tsx";
import { TableOfContents } from "../components/TableOfContents.tsx";
import modulosData from "../data/modulos.json";

export const Introduccion = () => {
  return (
    <DocsLayout
      toc={<TableOfContents items={modulosData.sidebar[0].items[0].toc} />}
    >
      <h1 className="text-4xl font-extrabold tracking-tight text-(--color-primary) mb-4">
        Navegación con Timonel
      </h1>

      <p className="text-base leading-7 text-[#141414] my-2">
        El timonel va a poder ser capitán de una embarcación de hasta 12 metros
        de eslora (largo total del barco). Y esa navegación la puede realizar
        tanto de día como de noche.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        El Río de la Plata nace a partir de dos grandes afluentes, el Paraná y
        el Uruguay. El Paraná desagua en el Río de la Plata a través de un
        sistema denominado Delta. Este es un sistema de islas, riachos y
        canales. El río llega hasta una línea imaginaria que une Punta Rasa
        (Argentina) con Punta del Este (Uruguay).
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Un navegante que salga de Buenos Aires y alrededores, el área que puede
        estar navegando es lo que se denomina Río de la Plata Interior o
        Superior. Es el primer tercio del Río de la Plata. Ese sector llega
        desde el nacimiento del río hasta la línea que une Punta Rosario
        (Uruguay) con Punta Atalaya (Argentina).
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        El timonel, con buena visibilidad, debería ver siempre la costa
        argentina o la uruguaya, ya que la navegación con timonel se caracteriza
        por ser una navegación a vista de costa.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        El timonel puede navegar sin límites en cualquier otro río o lago
        navegable del país. Además, puede navegar en el mar en ciertas áreas
        cercanas a la costa; es necesario consultar en cada caso hasta dónde
        llega esa habilitación, por ejemplo en Mar del Plata, Puerto Madryn,
        Necochea o Ushuaia.
      </p>

      <p className="text-base leading-7 text-[#141414] my-2">
        Para que quede claro, el timonel no puede navegar desde Buenos Aires
        hasta Mar del Plata, pero sí puede navegar dentro de la zona habilitada
        de Mar del Plata.
      </p>
    </DocsLayout>
  );
};
