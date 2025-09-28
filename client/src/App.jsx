import { useState } from 'react'
import axios from 'axios'
import './App.css'

function App() {
  const [accountId, setAccountId] = useState(null)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const createAccount = async () => {
    setLoading(true)
    setMessage('Creating account...')
    try {
      const response = await axios.post('/create-account')
      setAccountId(response.data.accountId)
      setMessage(`✅ Account created: ${response.data.accountId}`)
    } catch (error) {
      setMessage(`❌ Error: ${error.response?.data?.error || error.message}`)
    }
    setLoading(false)
  }

  const onboardAccount = async () => {
    if (!accountId) {
      setMessage('❌ Please create an account first!')
      return
    }
    
    setLoading(true)
    setMessage('Creating onboarding link...')
    try {
      const response = await axios.post('/create-account-link', { accountId })
      setMessage('✅ Redirecting to Stripe onboarding...')
      // Redirect to Stripe onboarding
      window.location.href = response.data.url
    } catch (error) {
      setMessage(`❌ Error: ${error.response?.data?.error || error.message}`)
    }
    setLoading(false)
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Stripe Connect React Demo</h1>
        <p>Create and onboard Stripe Connect accounts</p>
      </header>

      <main className="app-main">
        <div className="card">
          <h2>Account Management</h2>
          
          <div className="button-group">
            <button 
              onClick={createAccount} 
              disabled={loading}
              className="btn btn-primary"
            >
              {loading ? 'Creating...' : 'Create Account'}
            </button>
            
            <button 
              onClick={onboardAccount} 
              disabled={loading || !accountId}
              className="btn btn-secondary"
            >
              {loading ? 'Creating Link...' : 'Start Onboarding'}
            </button>
          </div>

          {message && (
            <div className={`message ${message.includes('❌') ? 'error' : 'success'}`}>
              {message}
            </div>
          )}

          {accountId && (
            <div className="account-info">
              <h3>Account Created</h3>
              <p><strong>Account ID:</strong> {accountId}</p>
              <p>Click "Start Onboarding" to complete the setup process.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

export default App
