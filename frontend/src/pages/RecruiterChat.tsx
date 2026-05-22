import { useState } from "react"

import axios from "axios"

function RecruiterChat() {

  const [query, setQuery] = useState("")

  const [response, setResponse] = useState("")

  const [loading, setLoading] = useState(false)

  const askAI = async () => {

    if (!query) return
    const token = localStorage.getItem(
  "token"
)

if (!token) {

  alert("Please login first")

  return
}
    try {

      setLoading(true)

      const token = localStorage.getItem(
  "token"
)

const res = await axios.get(

  `http://127.0.0.1:8000/recruiter-chat?query=${query}`,

  {
    headers: {
      Authorization:
        `Bearer ${token}`
    }
  }
)

      setResponse(
        res.data.response
      )

    } catch (error) {

      console.error(error)

    } finally {

      setLoading(false)

    }

  }

  return (

    <div className="min-h-screen bg-black text-white p-8">

      <h1 className="text-4xl font-bold mb-8">
        AI Recruiter Chat
      </h1>

      <div className="flex gap-4 mb-8">

        <input
          type="text"
          placeholder="Ask recruiter AI..."
          value={query}
          onChange={(e) =>
            setQuery(e.target.value)
          }
          className="
            flex-1
            bg-zinc-900
            border
            border-zinc-700
            rounded-lg
            px-4
            py-3
            text-white
          "
        />

        <button
          onClick={askAI}
          className="
            bg-blue-600
            hover:bg-blue-700
            px-6
            py-3
            rounded-lg
            font-semibold
          "
        >
          Ask AI
        </button>

      </div>

      {
        loading && (

          <p className="text-zinc-400">
            AI is thinking...
          </p>

        )
      }

      {
        response && (

          <div className="
            bg-zinc-900
            border
            border-zinc-800
            rounded-xl
            p-6
            whitespace-pre-line
            text-zinc-300
          ">

            {response}

          </div>

        )
      }

    </div>

  )
}

export default RecruiterChat