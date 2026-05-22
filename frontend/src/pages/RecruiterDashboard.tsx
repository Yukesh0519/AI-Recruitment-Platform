import { useEffect, useState } from "react"

import axios from "axios"

import {
  Users,
  Search,
  Briefcase
} from "lucide-react"

function RecruiterDashboard() {

  const [stats, setStats] =
    useState<any>(null)

  useEffect(() => {

    fetchDashboard()

  }, [])

  const fetchDashboard = async () => {

    try {

      const response =
        await axios.get(

          "http://127.0.0.1:8000/dashboard-stats"
        )

      setStats(
        response.data
      )

    } catch (error) {

      console.error(error)
    }
  }

  if (!stats) {

    return (

      <div className="
        min-h-screen
        bg-black
        text-white
        flex
        items-center
        justify-center
      ">

        Loading dashboard...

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

      {/* HEADER */}

      <div className="mb-12">

        <h1 className="
          text-6xl
          font-bold
        ">

          AI Recruiter Dashboard

        </h1>

        <p className="
          text-zinc-400
          mt-4
          text-lg
        ">

          Real-time AI recruitment analytics

        </p>

      </div>

      {/* TOP CARDS */}

      <div className="
        grid
        grid-cols-3
        gap-6
        mb-10
      ">

        {/* TOTAL RESUMES */}

        <div className="
          bg-zinc-900
          border
          border-zinc-800
          rounded-3xl
          p-8
        ">

          <div className="
            flex
            items-center
            justify-between
          ">

            <div>

              <p className="
                text-zinc-400
              ">

                Total Resumes

              </p>

              <h2 className="
                text-5xl
                font-bold
                mt-4
              ">

                {
                  stats.total_resumes
                }

              </h2>

            </div>

            <Users
              size={45}
              className="
                text-blue-500
              "
            />

          </div>

        </div>

        {/* VECTOR DB */}

        <div className="
          bg-zinc-900
          border
          border-zinc-800
          rounded-3xl
          p-8
        ">

          <div className="
            flex
            items-center
            justify-between
          ">

            <div>

              <p className="
                text-zinc-400
              ">

                Vector Database

              </p>

              <h2 className="
                text-3xl
                font-bold
                mt-4
                text-green-400
              ">

                Active

              </h2>

            </div>

            <Search
              size={45}
              className="
                text-green-500
              "
            />

          </div>

        </div>

        {/* AI SYSTEM */}

        <div className="
          bg-zinc-900
          border
          border-zinc-800
          rounded-3xl
          p-8
        ">

          <div className="
            flex
            items-center
            justify-between
          ">

            <div>

              <p className="
                text-zinc-400
              ">

                AI Matching

              </p>

              <h2 className="
                text-3xl
                font-bold
                mt-4
                text-purple-400
              ">

                Online

              </h2>

            </div>

            <Briefcase
              size={45}
              className="
                text-purple-500
              "
            />

          </div>

        </div>

      </div>

      {/* RESUME LIST */}

      <div className="
        bg-zinc-900
        border
        border-zinc-800
        rounded-3xl
        p-8
      ">

        <h2 className="
          text-3xl
          font-bold
          mb-8
        ">

          Uploaded Resumes

        </h2>

        <div className="
          space-y-5
        ">

          {

            stats.data?.ids?.length > 0

            ? stats.data.ids.map(

                (
                  item: string,
                  index: number
                ) => (

                  <div

                    key={index}

                    className="
                      bg-zinc-800
                      rounded-2xl
                      p-5
                      flex
                      justify-between
                      items-center
                    "
                  >

                    <div>

                      <p className="
                        text-xl
                        font-semibold
                      ">

                        {

                          item
                            .split("\\")
                            .pop()
                        }

                      </p>

                    </div>

                    <div className="
                      text-green-400
                    ">

                      Indexed

                    </div>

                  </div>
                )
              )

            : (

              <p className="
                text-zinc-400
              ">

                No resumes uploaded yet

              </p>
            )
          }

        </div>

      </div>

    </div>
  )
}

export default RecruiterDashboard