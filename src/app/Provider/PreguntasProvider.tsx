'use client'

import {ReactNode, useState} from 'react'
import { ContextPregunta } from '../Context/ContextPregunta'

interface Plantilla {
    children: ReactNode
}

export default function PreguntasProvider({ children }: Plantilla) {
    const [puntos, setPuntos] = useState(0)
    const [respuestas, setRespuestas] = useState(0)

    function cantidadPuntos(){
        setPuntos (pts => pts+1)
    }

    function cantidadRespuestas() {
        setRespuestas (resp => resp+1)
    }

    return (

    <ContextPregunta.Provider value={{ puntos, respuestas, cantidadPuntos, cantidadRespuestas }}>
      {children}
    </ContextPregunta.Provider>
  )

}