import React, { useState } from 'react'

interface QAProps {
  id?: string
  onAskQuestion?: (question: string) => Promise<string>
}

const QASection: React.FC<QAProps> = ({ id, onAskQuestion }) => {
  const [question, setQuestion] = useState('')
  const [answer, setAnswer] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [chatHistory, setChatHistory] = useState<Array<{ question: string; answer: string }>>([])

  const styles = {
    qaSection: {
      padding: '5rem 0',
      background: 'linear-gradient(135deg, #f1f5f9 0%, #ffffff 100%)',
    },
    container: {
      maxWidth: '1000px',
      margin: '0 auto',
      padding: '0 2rem',
    },
    sectionTitle: {
      textAlign: 'center' as const,
      fontSize: '2.8rem',
      color: '#1e40af',
      marginBottom: '1rem',
      fontWeight: 700,
    },
    subtitle: {
      textAlign: 'center' as const,
      fontSize: '1.2rem',
      color: '#6b7280',
      marginBottom: '3rem',
      maxWidth: '600px',
      margin: '0 auto 3rem auto',
    },
    qaContainer: {
      background: 'white',
      borderRadius: '20px',
      padding: '2.5rem',
      boxShadow: '0 10px 30px rgba(0, 0, 0, 0.08)',
      border: '1px solid #e5e7eb',
    },
    inputSection: {
      marginBottom: '2rem',
    },
    questionInput: {
      width: '100%',
      padding: '1.2rem',
      fontSize: '1.1rem',
      border: '2px solid #e5e7eb',
      borderRadius: '15px',
      outline: 'none',
      transition: 'all 0.3s ease',
      fontFamily: 'inherit',
      resize: 'vertical' as const,
      minHeight: '120px',
    },
    askButton: {
      background: 'linear-gradient(135deg, #1e40af 0%, #3b82f6 100%)',
      color: 'white',
      padding: '1rem 2rem',
      border: 'none',
      borderRadius: '50px',
      fontSize: '1.1rem',
      fontWeight: 600,
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      marginTop: '1rem',
      boxShadow: '0 4px 15px rgba(30, 64, 175, 0.3)',
      disabled: {
        opacity: 0.6,
        cursor: 'not-allowed',
      }
    },
    answerSection: {
      marginTop: '2rem',
    },
    answerBox: {
      background: '#f8fafc',
      padding: '1.5rem',
      borderRadius: '15px',
      border: '1px solid #e2e8f0',
      minHeight: '100px',
      fontSize: '1.05rem',
      lineHeight: 1.7,
      color: '#374151',
    },
    loadingIndicator: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      color: '#6b7280',
      fontSize: '1rem',
    },
    spinner: {
      width: '20px',
      height: '20px',
      border: '2px solid #e5e7eb',
      borderTop: '2px solid #3b82f6',
      borderRadius: '50%',
      animation: 'spin 1s linear infinite',
    },
    historySection: {
      marginTop: '3rem',
    },
    historyTitle: {
      fontSize: '1.5rem',
      color: '#1e40af',
      marginBottom: '1.5rem',
      fontWeight: 600,
    },
    historyItem: {
      background: '#f8fafc',
      padding: '1.5rem',
      borderRadius: '15px',
      marginBottom: '1rem',
      border: '1px solid #e2e8f0',
    },
    historyQuestion: {
      fontWeight: 600,
      color: '#1e40af',
      marginBottom: '0.5rem',
      fontSize: '1.05rem',
    },
    historyAnswer: {
      color: '#374151',
      lineHeight: 1.6,
    },
    clearButton: {
      background: 'transparent',
      color: '#6b7280',
      padding: '0.5rem 1rem',
      border: '1px solid #d1d5db',
      borderRadius: '25px',
      fontSize: '0.9rem',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      marginTop: '1rem',
    },
    placeholderText: {
      color: '#9ca3af',
      fontStyle: 'italic',
      textAlign: 'center' as const,
      padding: '2rem',
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!question.trim() || isLoading) return

    setIsLoading(true)
    setAnswer('')

    try {
      let response = 'This is where your Gemini API response will appear. Connect your backend to get AI-powered answers!'
      
      if (onAskQuestion) {
        response = await onAskQuestion(question)
      }

      setAnswer(response)
      setChatHistory(prev => [...prev, { question, answer: response }])
      setQuestion('')
    } catch (error) {
      setAnswer('Sorry, there was an error processing your question. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const clearHistory = () => {
    setChatHistory([])
    setAnswer('')
  }

  return (
    <>
      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
      </style>
      <section id={id} style={styles.qaSection}>
        <div style={styles.container}>
          <h3 style={styles.sectionTitle}>Ask Us Anything</h3>
          <p style={styles.subtitle}>
            Have questions about our pressure cleaning services? Ask away! 
            Get instant answers about pricing, services, scheduling, and more.
          </p>
          
          <div style={styles.qaContainer}>
            <form onSubmit={handleSubmit} style={styles.inputSection}>
              <textarea
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Ask us about our services, pricing, availability, or anything else you'd like to know..."
                style={{
                  ...styles.questionInput,
                  borderColor: question ? '#3b82f6' : '#e5e7eb'
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = '#3b82f6'
                  e.currentTarget.style.boxShadow = '0 0 0 3px rgba(59, 130, 246, 0.1)'
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = question ? '#3b82f6' : '#e5e7eb'
                  e.currentTarget.style.boxShadow = 'none'
                }}
              />
              <button
                type="submit"
                disabled={!question.trim() || isLoading}
                style={{
                  ...styles.askButton,
                  ...((!question.trim() || isLoading) ? styles.askButton.disabled : {})
                }}
                onMouseEnter={(e) => {
                  if (!isLoading && question.trim()) {
                    e.currentTarget.style.transform = 'translateY(-2px)'
                    e.currentTarget.style.boxShadow = '0 6px 20px rgba(30, 64, 175, 0.4)'
                  }
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)'
                  e.currentTarget.style.boxShadow = '0 4px 15px rgba(30, 64, 175, 0.3)'
                }}
              >
                {isLoading ? 'Getting Answer...' : 'Ask Question'}
              </button>
            </form>

            <div style={styles.answerSection}>
              {isLoading && (
                <div style={styles.loadingIndicator}>
                  <div style={styles.spinner}></div>
                  <span>Getting your answer...</span>
                </div>
              )}
              
              {answer && !isLoading && (
                <div style={styles.answerBox}>
                  {answer}
                </div>
              )}

              {!answer && !isLoading && (
                <div style={styles.placeholderText}>
                  Ask a question above to get started!
                </div>
              )}
            </div>

            {chatHistory.length > 0 && (
              <div style={styles.historySection}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h4 style={styles.historyTitle}>Previous Questions</h4>
                  <button
                    onClick={clearHistory}
                    style={styles.clearButton}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = '#9ca3af'
                      e.currentTarget.style.color = '#374151'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = '#d1d5db'
                      e.currentTarget.style.color = '#6b7280'
                    }}
                  >
                    Clear History
                  </button>
                </div>
                
                {chatHistory.slice().reverse().map((item, index) => (
                  <div key={chatHistory.length - index} style={styles.historyItem}>
                    <div style={styles.historyQuestion}>
                      Q: {item.question}
                    </div>
                    <div style={styles.historyAnswer}>
                      A: {item.answer}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  )
}

export default QASection