import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

import Alunos from './components/alunos'
import ListaPendencia from './components/ListaPendencia'
import {alunos} from './data/alunos'
import ContarPendencias from './components/ContarPendencias'
import { LuUserSearch } from "react-icons/lu";

function App() {


  return (
    <>
    <LuUserSearch></LuUserSearch>
    <Alunos alunos={alunos} />
    <ListaPendencia alunos={alunos} />
    <ContarPendencias alunos={alunos} />
    </>
  )
}

export default App
