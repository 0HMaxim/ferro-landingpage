import { MotionConfig } from 'motion/react'
import { useEffect, useState } from 'react'
import Admin from './Admin'
import { useContent } from './content'
import { useFx } from './hooks/useFx'
import { useTheme } from './hooks/useTheme'
import Landing from './pages/Landing'

export default function App() {
  const [content, setContent] = useContent()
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
      {hash === '#/admin'
        ? <Admin content={content} setContent={setContent} />
        : <Landing c={content} theme={theme} onToggleTheme={toggleTheme} fx={fx} onFx={setFx} />}
    </MotionConfig>
  )
}
