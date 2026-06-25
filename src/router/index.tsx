import { createHashRouter } from "react-router-dom";
import { Vocabulario } from "../pages/Vocabulario";
import { Meteorologia } from "../pages/Meteorologia";
import { Ripa } from "../pages/Ripa";
import { Iala } from "../pages/Iala";
import { Reginave } from "../pages/Reginave";
import { CartasNauticas } from "../pages/Cartas";
import { Mareas } from "../pages/Mareas";
import { Introduccion } from "../pages/Introduccion";
import { Precauciones } from "../pages/Precauciones";

export const router = createHashRouter([
  {
    path: "/",
    element: <Introduccion />,
  },
  {
    path: "/vocabulario",
    element: <Vocabulario />,
  },
  {
    path: "/meteorologia",
    element: <Meteorologia />,
  },
  {
    path: "/ripa",
    element: <Ripa />,
  },
  {
    path: "/iala",
    element: <Iala />,
  },
  {
    path: "/reginave",
    element: <Reginave />,
  },
  {
    path: "/cartas-nauticas",
    element: <CartasNauticas />,
  },
  {
    path: "/mareas",
    element: <Mareas />,
  },
  {
    path: "/precauciones",
    element: <Precauciones />,
  },
  {
    path: "*",
    element: <p>Página no encontrada</p>,
  },
]);
