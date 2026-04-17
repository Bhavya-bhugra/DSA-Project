import React from 'react'
import { StartServer, transformStreamWithRouter } from '@tanstack/react-start/server'
import { createRouter } from './router'

const router = createRouter()

export default function App() {
  return (
    <StartServer
      router={router}
      transformStream={transformStreamWithRouter(router)}
    />
  )
}
