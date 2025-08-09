import { createContext } from 'react'
import { Preguntas } from '../Models/Preguntas'

export const ContextPregunta=createContext({
    puntos: 0,
    respuestas: 0,
    cantidadPuntos: (puntos: number) => {},
    cantidadRespuestas: () => {},
})