import { useState, type FC, FormEvent } from 'react'

interface SignUpPageProps {
  onCreateAccount: (user: { name: string; email: string }) => void
  onBackToLanding: () => void
}

export const SignUpPage: FC<SignUpPageProps> = ({ onCreateAccount, onBackToLanding }) => {
  const [mode, setMode] = useState<'signup' | 'signin'>('signup')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setError(null)
    if (mode === 'signup' && password !== confirmPassword) {
      setError('Passwords do not match')
      return
    }
    if (!email || (!name && mode === 'signup')) {
      setError('Please fill in all required fields')
      return
    }
    onCreateAccount({ name: name || email.split('@')[0], email })
  }

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      <header className="px-4 py-4 flex items-center justify-between max-w-4xl mx-auto w-full">
        <button
          type="button"
          onClick={onBackToLanding}
          className="flex items-center gap-2 text-slate-200 hover:text-white"
        >
          <span className="text-xl leading-none">←</span>
          <span className="text-sm">Back to InspectPin</span>
        </button>
        <span className="text-sm font-semibold text-slate-100">InspectPin</span>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 pb-10">
        <div className="w-full max-w-md rounded-2xl bg-slate-900 border border-slate-800 shadow-xl shadow-slate-950/60 p-6">
          <h1 className="text-xl font-semibold text-white mb-1">
            {mode === 'signup' ? 'Create your InspectPin account' : 'Sign in to InspectPin'}
          </h1>
          <p className="text-xs text-slate-400 mb-6">
            Keep your inspection projects and floor plans organized in one workspace.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'signup' && (
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-lg border border-slate-700 bg-slate-950/60 px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                  placeholder="Alex Inspector"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-slate-700 bg-slate-950/60 px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border border-slate-700 bg-slate-950/60 px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                placeholder="••••••••"
              />
            </div>

            {mode === 'signup' && (
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">Confirm Password</label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full rounded-lg border border-slate-700 bg-slate-950/60 px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                  placeholder="••••••••"
                />
              </div>
            )}

            {error && (
              <p className="text-xs text-red-400" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full mt-2 rounded-lg bg-sky-500 text-slate-950 text-sm font-semibold py-2.5 hover:bg-sky-400 shadow-md shadow-sky-500/40"
            >
              {mode === 'signup' ? 'Create account' : 'Sign in'}
            </button>
          </form>

          <div className="mt-4 text-xs text-slate-400 flex items-center justify-between">
            {mode === 'signup' ? (
              <button
                type="button"
                onClick={() => setMode('signin')}
                className="text-sky-400 hover:text-sky-300"
              >
                Sign in instead
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setMode('signup')}
                className="text-sky-400 hover:text-sky-300"
              >
                Create an account instead
              </button>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}

