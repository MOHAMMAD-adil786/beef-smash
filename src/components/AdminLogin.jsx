import { useState } from 'react'
import { login } from '../firebase/auth'

function AdminLogin({ onLogin }) {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        setError('')

        const { user, error: loginError } = await login(email, password)

        if (user) {
            onLogin()
        } else {
            let userFriendlyError = 'Login failed. Please check your admin credentials.'
            if (loginError.includes('auth/invalid-credential')) {
                userFriendlyError = '❌ Invalid Admin Credentials. Please check your email and password.'
            } else if (loginError.includes('auth/user-not-found')) {
                userFriendlyError = '❌ Admin account not found.'
            } else if (loginError.includes('auth/wrong-password')) {
                userFriendlyError = '❌ Incorrect password.'
            }
            setError(userFriendlyError)
        }
        setLoading(false)
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-bg-primary px-4">
            <div className="bg-bg-card border border-white/5 p-8 rounded-2xl w-full max-w-md shadow-2xl">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold mb-2">Beef Smash</h1>
                    <p className="text-text-muted">Admin Control Center</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-text-secondary mb-2">Admin Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-bg-primary border border-gray-800 rounded-lg px-4 py-3 focus:outline-none focus:border-accent-orange"
                            placeholder="admin@beefsmash.com"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-text-secondary mb-2">Admin Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full bg-bg-primary border border-gray-800 rounded-lg px-4 py-3 focus:outline-none focus:border-accent-orange"
                            placeholder="••••••••"
                            required
                        />
                    </div>

                    {error && <p className="text-accent-red text-sm text-center">{error}</p>}

                    <button
                        type="submit"
                        disabled={loading}
                        className="btn btn-primary w-full py-3 text-lg font-bold"
                    >
                        {loading ? 'Authenticating...' : 'Enter Dashboard'}
                    </button>
                </form>
            </div>
        </div>
    )
}

export default AdminLogin
