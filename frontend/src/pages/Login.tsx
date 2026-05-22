import { useState } from "react"

import axios from "axios"

function Login() {

  const [email, setEmail] =
    useState("")

  const [password, setPassword] =
    useState("")

  const login = async () => {

    try {

      const response = await axios.post(

        "http://127.0.0.1:8000/login",

        {
          email,
          password
        }
      )

      // SAVE TOKEN

      localStorage.setItem(

        "token",

        response.data.access_token
      )

      // SAVE ROLE

      localStorage.setItem(

        "role",

        response.data.role
      )

      alert("Login successful")

      // ROLE REDIRECT

      if (
        response.data.role ===
        "candidate"
      ) {

        window.location.href =
          "/candidate-dashboard"

      } else {

        window.location.href =
          "/recruiter-dashboard"
      }

    } catch (error) {

      console.error(error)

      alert("Login failed")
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

          Login

        </h1>

        <div className="
          space-y-5
        ">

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

            onClick={login}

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

            Login

          </button>

        </div>

      </div>

    </div>
  )
}

export default Login