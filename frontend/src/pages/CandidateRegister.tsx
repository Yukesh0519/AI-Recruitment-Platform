import { useState } from "react"

import axios from "axios"

function CandidateRegister() {

  const [name, setName] = useState("")

  const [email, setEmail] = useState("")

  const [password, setPassword] =
    useState("")

  const register = async () => {

    try {

      await axios.post(

        "http://127.0.0.1:8000/register",

        {
          name,
          email,
          password,
          role: "candidate"
        }
      )

      alert(
        "Candidate registered successfully"
      )

      window.location.href = "/login"

    } catch (error) {

      console.error(error)

      alert("Registration failed")
    }
  }

  return (

    <div className="
      min-h-screen
      bg-black
      text-white
      flex
      items-center
      justify-center
    ">

      <div className="
        bg-zinc-900
        border
        border-zinc-800
        rounded-3xl
        p-10
        w-[450px]
      ">

        <h1 className="
          text-4xl
          font-bold
          mb-10
          text-center
        ">

          Candidate Register

        </h1>

        <div className="space-y-5">

          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
            className="
              w-full
              bg-zinc-800
              border
              border-zinc-700
              rounded-xl
              px-5
              py-4
            "
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            className="
              w-full
              bg-zinc-800
              border
              border-zinc-700
              rounded-xl
              px-5
              py-4
            "
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            className="
              w-full
              bg-zinc-800
              border
              border-zinc-700
              rounded-xl
              px-5
              py-4
            "
          />

          <button
            onClick={register}
            className="
              w-full
              bg-blue-600
              hover:bg-blue-700
              transition
              py-4
              rounded-xl
              font-semibold
            "
          >

            Register

          </button>

        </div>

      </div>

    </div>
  )
}

export default CandidateRegister