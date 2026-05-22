import { useEffect, useState } from "react"

import axios from "axios"

function CandidateDashboard() {

  const [analysis, setAnalysis] =
    useState<any>(null)

  const [loading, setLoading] =
    useState(true)

  const [questions, setQuestions] =
    useState<string[]>([])

  const [questionLoading, setQuestionLoading] =
    useState(false)

  useEffect(() => {

    fetchATS()

  }, [])

  const fetchATS = async () => {

    try {

      const filepath =
        localStorage.getItem(
          "last_uploaded_resume"
        )

      console.log(
        "FILEPATH:",
        filepath
      )

      if (!filepath) {

        setLoading(false)

        return
      }

      const token =
        localStorage.getItem(
          "token"
        )

      const response =
        await axios.get(

          `http://127.0.0.1:8000/analyze-resume?filepath=${filepath}`,

          {
            headers: {

              Authorization:
                `Bearer ${token}`
            }
          }
        )

      console.log(
        "ATS RESPONSE:",
        response.data
      )

      setAnalysis(
        response.data
      )

    } catch (error) {

      console.error(
        "ATS ERROR:",
        error
      )

    } finally {

      setLoading(false)
    }
  }

  const generateQuestions = async () => {

    try {

      setQuestionLoading(true)

      const filepath =
        localStorage.getItem(
          "last_uploaded_resume"
        )

      const token =
        localStorage.getItem(
          "token"
        )

      const response =
        await axios.get(

          `http://127.0.0.1:8000/generate-interview-questions?filepath=${filepath}`,

          {
            headers: {

              Authorization:
                `Bearer ${token}`
            }
          }
        )

      console.log(
        response.data
      )

      if (

        Array.isArray(
          response.data.questions
        )

      ) {

        setQuestions(
          response.data.questions
        )

      } else {

        setQuestions([
          response.data.questions
        ])
      }

    } catch (error) {

      console.error(error)

    } finally {

      setQuestionLoading(false)
    }
  }

  if (loading) {

    return (

      <div className="
        min-h-screen
        bg-black
        text-white
        flex
        items-center
        justify-center
      ">

        <h1 className="text-3xl">

          Loading ATS Analysis...

        </h1>

      </div>
    )
  }

  if (!analysis) {

    return (

      <div className="
        min-h-screen
        bg-black
        text-white
        flex
        items-center
        justify-center
      ">

        <h1 className="
          text-4xl
          text-red-500
        ">

          No ATS analysis found

        </h1>

      </div>
    )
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

        Candidate Dashboard

      </h1>

      {/* ATS ANALYSIS */}

      <div className="
        bg-zinc-900
        p-8
        rounded-3xl
        border
        border-zinc-800
        mb-10
      ">

        <h2 className="
          text-3xl
          font-bold
          mb-6
        ">

          ATS Score:
          {" "}

          {

            analysis?.ats_score || 0

          }%

        </h2>

        <h3 className="
          text-2xl
          font-semibold
          mb-4
        ">

          Matched Skills

        </h3>

        <div className="
          flex
          gap-3
          flex-wrap
          mb-8
        ">

          {

            analysis?.matched_skills?.map(

              (
                skill: string,
                index: number
              ) => (

                <div

                  key={index}

                  className="
                    bg-blue-600
                    px-4
                    py-2
                    rounded-xl
                  "
                >

                  {skill}

                </div>
              )
            )
          }

        </div>

        <h3 className="
          text-2xl
          font-semibold
          mb-4
        ">

          Resume Preview

        </h3>

        <div className="
          bg-zinc-800
          p-6
          rounded-2xl
          whitespace-pre-line
          text-zinc-300
          leading-7
          max-h-[400px]
          overflow-y-auto
        ">

          {

            analysis?.preview || "No preview"

          }

        </div>

        <a

          href={
            `http://127.0.0.1:8000/${analysis?.report_path}`
          }

          target="_blank"

          rel="noreferrer"
        >

          <button className="
            mt-8
            bg-green-600
            hover:bg-green-700
            px-6
            py-3
            rounded-xl
            font-semibold
          ">

            Download ATS Report

          </button>

        </a>

      </div>

      {/* INTERVIEW QUESTIONS */}

      <div className="
        bg-zinc-900
        p-8
        rounded-3xl
        border
        border-zinc-800
      ">

        <button

          onClick={generateQuestions}

          disabled={questionLoading}

          className="
            bg-purple-600
            hover:bg-purple-700
            px-6
            py-3
            rounded-xl
            font-semibold
            mb-8
          "
        >

          {

            questionLoading

            ? "Generating..."

            : "Generate AI Interview Questions"
          }

        </button>

        {

          questions.length > 0 && (

            <div>

              <h2 className="
                text-3xl
                font-bold
                mb-6
              ">

                AI Interview Questions

              </h2>

              <div className="
                bg-zinc-800
                p-6
                rounded-2xl
                space-y-4
              ">

                {

                  questions.map(

                    (
                      question,
                      index
                    ) => (

                      <div

                        key={index}

                        className="
                          border-b
                          border-zinc-700
                          pb-3
                        "
                      >

                        {question}

                      </div>
                    )
                  )
                }

              </div>

            </div>
          )
        }

      </div>

    </div>
  )
}

export default CandidateDashboard