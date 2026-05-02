import { useState } from 'react'
import './App.css'
import May from './components/May'
import Main from './components/Main'
import Free from './components/Free'
import { Button, Card } from '@mui/material'
import DeleteIcon from "@mui/icons-material/Delete" 
import Collection from './components/Collection'
import Beautify from './components/Beautify'
import Browsee from './components/Browsee'
import Works from './components/Works'
import List from './components/List'
import Footer from './components/Footer'

function App() {
  return (
    <div>
      
      <May />
      <Main />
      <Free />
      <Collection />
      <Beautify />
      <Browsee />
      <Works />
      <List />
      <Footer />
    </div>
  )
}

export default App