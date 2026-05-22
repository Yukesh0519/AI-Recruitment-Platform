import { useState } from "react"

import axios from "axios"

function UploadResume() {

  const [file, setFile] =
    useState<File | null>(null)

  const [loading, setLoading] =
    useState(false)

  const uploadResume = async () => {

    if (!file) {

      alert("Please select a file")

      return
    }

    try {

      setLoading(true)

      const formData = new FormData()

      formData.append(
        "file",
        file
      )

      // GET JWT TOKEN

      const token =
        localStorage.getItem(
          "token"
        )

      // API REQUEST

      const response =
        await axios.post(

          "http://127.0.0.1:8000/upload-resume",

          formData,

          {
            headers: {

              "Content-Type":
                "multipart/form-data",

              Authorization:
                `Bearer ${token}`
            }
          }
        )

      // SUCCESS

      alert(
        "Resume uploaded successfully"
      )

      console.log(
        response.data
      )

      // SAVE FILEPATH

      localStorage.setItem(

  "last_uploaded_resume",

  response.data.filepath.replace(
    /\\/g,
    "/"
  )
)
      // REDIRECT TO DASHBOARD

      window.location.href =
        "/candidate-dashboard"

    } catch (error: any) {

      console.error(error)

      console.log(
        error.response?.data
      )

      alert("Upload failed")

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

        Upload Resume

      </h1>

      <div className="
        bg-zinc-900
        border
        border-zinc-800
        rounded-3xl
        p-10
        max-w-2xl
      ">

        <input

          type="file"

          accept=".pdf"

          onChange={(e) => {

            if (e.target.files) {

              setFile(
                e.target.files[0]
              )
            }
          }}

          className="
            mb-8
            block
            w-full
            text-zinc-300
          "
        />

        <button

          onClick={uploadResume}

          disabled={loading}

          className="
            bg-blue-600
            hover:bg-blue-700
            transition
            px-8
            py-4
            rounded-2xl
            font-semibold
            disabled:opacity-50
          "
        >

          {

            loading

            ? "Uploading..."

            : "Upload Resume"
          }

        </button>

      </div>

    </div>
  )
}

export default UploadResume