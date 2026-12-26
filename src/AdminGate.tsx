import { useState, type ReactNode } from 'react'
import { signInWithEmailAndPassword, type User } from 'firebase/auth'
import { auth } from './firebase'

export default function AdminGate({ user, children }: { user: User | null; children: ReactNode }) {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')

    if (user) return <>{children}</>

    return (
        <form
            className="mx-auto grid min-h-screen max-w-sm content-center gap-3 px-4"
            onSubmit={(e) => {
                e.preventDefault()
                setError('')
                signInWithEmailAndPassword(auth, email, password).catch(() => setError('Login fehlgeschlagen'))
            }}
        >
            <h1 className="text-2xl">Admin-Login</h1>
            <input className="input" type="email" placeholder="E-Mail" value={email} onChange={(e) => setEmail(e.target.value)} required />
            <input className="input" type="password" placeholder="Passwort" value={password} onChange={(e) => setPassword(e.target.value)} required />
            {error && <p className="text-sm text-red-400">{error}</p>}
            <button className="btn" type="submit">Anmelden</button>
            <a href="#/" className="text-center text-sm text-muted">Zur Website</a>
        </form>
    )
}