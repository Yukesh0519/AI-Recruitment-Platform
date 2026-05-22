import { Link } from "react-router-dom"

import {
  LayoutDashboard,
  Upload,
  Bot,
  Search
} from "lucide-react"

function MainLayout({
  children,
}: {
  children: React.ReactNode
}) {

  const role = localStorage.getItem(
    "role"
  )

  const logout = () => {

    localStorage.clear()

    window.location.href = "/"
  }

  return (

    <div className="
      flex
      min-h-screen
      bg-black
      text-white
    ">

      {/* SIDEBAR */}

      <div className="
        w-72
        bg-zinc-950
        border-r
        border-zinc-800
        p-6
        flex
        flex-col
        justify-between
      ">

        <div>

          <h1 className="
            text-3xl
            font-bold
            mb-12
          ">

            AI Recruiter

          </h1>

          <nav className="
            space-y-4
          ">

            {/* DASHBOARD */}

            <Link

              to={
                role === "candidate"

                ? "/candidate-dashboard"

                : "/recruiter-dashboard"
              }

              className="
                flex
                items-center
                gap-3
                p-4
                rounded-2xl
                hover:bg-zinc-800
                transition
              "
            >

              <LayoutDashboard size={20} />

              Dashboard

            </Link>

            {/* CANDIDATE MENU */}

            {

              role === "candidate" && (

                <>

                  <Link

                    to="/upload"

                    className="
                      flex
                      items-center
                      gap-3
                      p-4
                      rounded-2xl
                      hover:bg-zinc-800
                      transition
                    "
                  >

                    <Upload size={20} />

                    Upload Resume

                  </Link>

                </>
              )
            }

            {/* RECRUITER MENU */}

            {

              role === "recruiter" && (

                <>

                  <Link

                    to="/search"

                    className="
                      flex
                      items-center
                      gap-3
                      p-4
                      rounded-2xl
                      hover:bg-zinc-800
                      transition
                    "
                  >

                    <Search size={20} />

                    Semantic Search

                  </Link>

                  <Link

                    to="/chat"

                    className="
                      flex
                      items-center
                      gap-3
                      p-4
                      rounded-2xl
                      hover:bg-zinc-800
                      transition
                    "
                  >

                    <Bot size={20} />

                    Recruiter Chat

                  </Link>

                  <Link

                    to="/job-match"

                    className="
                      flex
                      items-center
                      gap-3
                      p-4
                      rounded-2xl
                      hover:bg-zinc-800
                      transition
                    "
                  >

                    🎯

                    Job Match

                  </Link>

                </>
              )
            }

          </nav>

        </div>

        {/* LOGOUT */}

        <button

          onClick={logout}

          className="
            bg-red-600
            hover:bg-red-700
            transition
            py-4
            rounded-2xl
            font-semibold
          "
        >

          Logout

        </button>

      </div>

      {/* PAGE CONTENT */}

      <div className="flex-1">

        {children}

      </div>

    </div>
  )
}

export default MainLayout