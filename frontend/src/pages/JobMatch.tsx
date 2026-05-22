import { useState } from "react"

import axios from "axios"

function JobMatch() {

  const [jobDescription, setJobDescription] =
    useState("")

  const [matches, setMatches] =
    useState<any[]>([])

  const [loading, setLoading] =
    useState(false)

  const matchCandidates = async () => {

    if (!jobDescription) return

    try {

      setLoading(true)

      const response =
        await axios.post(

          "http://127.0.0.1:8000/match-job-description",

          {
            job_description:
              jobDescription
          }
        )

      setMatches(
        response.data.matches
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
        text-5xl
        font-bold
        mb-10
      ">

        AI Job Match

      </h1>

      <textarea

        placeholder="
Enter job description...
"

        value={jobDescription}

        onChange={(e) =>

          setJobDescription(
            e.target.value
          )
        }

        className="
          w-full
          h-40
          bg-zinc-900
          border
          border-zinc-700
          rounded-2xl
          p-6
          mb-6
        "
      />

      <button

        onClick={matchCandidates}

        className="
          bg-blue-600
          hover:bg-blue-700
          px-8
          py-4
          rounded-2xl
          font-semibold
        "
      >

        {

          loading

          ? "Matching..."

          : "Find Best Candidates"
        }

      </button>

      <div className="
        mt-10
        space-y-6
      ">

        {

          matches.map(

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
                  rounded-2xl
                  p-6
                "
              >

                <h2 className="
                  text-2xl
                  font-bold
                ">

                  {
                    candidate.candidate
                  }

                </h2>

                <p className="
                  text-zinc-400
                  mt-2
                ">

                  Match Score:

                  {" "}

                  {
                    candidate.match_percentage
                  }%

                </p>

              </div>
            )
          )
        }

      </div>

    </div>
  )
}

export default JobMatch