
import { useState } from 'react'

export function useTheme() {
  const [darkMode, setDarkMode] = useState(true)

  function toggleTheme() {
    setDarkMode((currentMode) => !currentMode)
  }

  return {
    darkMode,
    toggleTheme,
  }
}
