import { MotionConfig } from 'motion/react'
import { useEffect, useState } from 'react'
import Admin from './Admin'
import AdminGate from './AdminGate'
import { useContent } from './content'
import { useFx } from './hooks/useFx'
import { useTheme } from './hooks/useTheme'
import Landing from './pages/Landing'

export default function App() {
  const store = useContent()
  if (store.status === 'loading' || !store.authReady)
    return <div className="grid min-h-screen place-items-center">Lädt…</div>
  return <Site {...store} />
}

// eigene Komponente, damit useFx erst mit den geladenen Daten startet
function Site({ content, setContent, status, user }: ReturnType<typeof useContent>) {
  const [fx, setFx] = useFx(content.effects)
  const [theme, toggleTheme] = useTheme()
  const [hash, setHash] = useState<string>(location.hash)
  useEffect(() => {
    const h = () => setHash(location.hash)
    addEventListener('hashchange', h)
    return () => removeEventListener('hashchange', h)
  }, [])

  return (
      <MotionConfig reducedMotion="user">
        {hash !== '#/admin' ? (
            <Landing c={content} theme={theme} onToggleTheme={toggleTheme} fx={fx} onFx={setFx} />
        ) : status === 'error' ? (
            <p className="p-8">Datenbank nicht erreichbar. Konsole (F12) prüfen und neu laden.</p>
        ) : (
            <AdminGate user={user}>
              <Admin content={content} setContent={setContent} />
            </AdminGate>
        )}
      </MotionConfig>
  )
}