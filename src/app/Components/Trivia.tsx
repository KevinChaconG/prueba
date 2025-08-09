'use client'

import {useContext, useEffect, useState} from 'react'
import { ContextPregunta } from '../Context/ContextPregunta'
import { Preguntas } from '../Models/Preguntas'

export default function Trivia(){
    const {cantidadPuntos, cantidadRespuestas} = useContext(ContextPregunta)

    const [preguntas, setPreguntas] =useState<Preguntas[]>([]);
    const [opcion, setOpcion] =useState<null | Boolean>();
    const [opcionCorrecta, setOpcionCorrecta] =useState<null | boolean>()

    useEffect(() => {

        const cuestionario: Preguntas[] = [

        {id:1, descripcionPregunta: 'Esta prueba está complicada.', opcionRespuesta1:true, opcionRespuesta2:false, respuestaCorrecta:true, puntajePregunta:1},
        {id:2, descripcionPregunta: 'Esta es la pregunta 4', opcionRespuesta1:true, opcionRespuesta2:false, respuestaCorrecta:false, puntajePregunta:1},
        {id:3, descripcionPregunta: 'El nombre del Ing. es Erick Rapalo', opcionRespuesta1:true, opcionRespuesta2:false, respuestaCorrecta:true, puntajePregunta:1},
        {id:4, descripcionPregunta: 'Esta es la clase de Desarrollo de Aplicaciones II', opcionRespuesta1:true, opcionRespuesta2:false, respuestaCorrecta:true, puntajePregunta:1},
        {id:5, descripcionPregunta: 'Hay otra pregunta luego de esta.', opcionRespuesta1:true, opcionRespuesta2:false, respuestaCorrecta:false, puntajePregunta:1}

    ]
    setPreguntas(cuestionario.slice(0,5))

}, []);

const preguntaActual =preguntas[id]

const seleccionar = (valor: boolean) => {

}
}

