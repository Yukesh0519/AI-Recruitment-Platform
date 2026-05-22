import { useState } from "react"

import axios from "axios"

function Search() {

  const [query, setQuery] =
    useState("")

  const [results, setResults] =
    useState<any[]>([])

  const [loading, setLoading] =
    useState(false)

  const searchResumes = async () => {

    if (!query) return

    try {

      setLoading(true)

      const response =
        await axios.get(

          `http://127.0.0.1:8000/search-resumes?query=${query}`
        )

      console.log(
        response.data
      )

      setResults(
        response.data.results
      )

    } catch (error) {

      console.error(error)
    } finally {

      setLoading(false)
    }
  }

  return (

    <div className="
      min-h-screen
      bg-black
      text-white
      p-10
    ">

      <h1 className="
        text-6xl
        font-bold
        mb-10
      ">

        Semantic Resume Search

      </h1>

      {/* SEARCH BAR */}

      <div className="
        flex
        gap-4
        mb-10
      ">

        <input

          type="text"

          placeholder="
Search skills or job role...
"

          value={query}

          onChange={(e) =>

            setQuery(
              e.target.value
            )
          }

          className="
            flex-1
            bg-zinc-900
            border
            border-zinc-700
            rounded-2xl
            px-6
            py-4
            text-lg
          "
        />

        <button

          onClick={searchResumes}

          className="
            bg-blue-600
            hover:bg-blue-700
            transition
            px-8
            rounded-2xl
            font-semibold
          "
        >

          {

            loading

            ? "Searching..."

            : "Search"
          }

        </button>

      </div>

      {/* RESULTS */}

      <div className="
        space-y-8
      ">

        {

          results.map(

            (
              candidate,
              index
            ) => (

              <div

                key={index}

                className="
                  bg-zinc-900
                  border
                  border-zinc-800
                  rounded-3xl
                  p-8
                "
              >

                {/* CANDIDATE NAME */}

                <h2 className="
                  text-3xl
                  font-bold
                  mb-4
                ">

                  {

                    candidate.candidate
                      ?.split("\\")
                      ?.pop()
                  }

                </h2>

                {/* RESUME TEXT */}

                <div className="
                  text-zinc-300
                  leading-8
                  whitespace-pre-line
                  max-h-80
                  overflow-y-auto
                ">

                  {

                    candidate.resume
                      ?.slice(0, 1200)
                  }

                </div>

                {/* MATCH SCORE */}

                <div className="
                  mt-6
                  text-2xl
                  font-bold
                  text-green-400
                ">

                  Match Score:
                  {" "}

                  {

                    candidate.score
                  }%

                </div>

              </div>
            )
          )
        }

      </div>

    </div>
  )
}

export default Search