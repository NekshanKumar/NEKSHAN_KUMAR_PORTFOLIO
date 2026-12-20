import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'

// React 18 root API — the legacy ReactDOM.render path is deprecated and
// opts the app out of concurrent features that framer-motion relies on.
const root = createRoot(document.querySelector('#root'))
root.render(<App />)
