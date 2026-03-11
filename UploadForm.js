"use client"

import { useState } from "react"
import axios from "axios"

export default function UploadForm() {

  const [file, setFile] = useState(null)
  const [email, setEmail] = useState("")
  const [loading, setLoading] = useState(false)

  const submit = async () => {

    if (!file) {
      alert("Please select a file first")
      return
    }

    const formData = new FormData()
    formData.append("file", file)
    formData.append("email", email)

    try {

      setLoading(true)

      const response = await axios.post(
        "http://localhost:5000/api/upload",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data"
          }
        }
      )

      alert(response.data.message)

    } catch (error) {

      console.log(error)

      alert("Upload failed")

    }

    setLoading(false)

  }

  return (

    <div>

      <input
        type="file"
        onChange={(e)=>setFile(e.target.files[0])}
      />

      <br /><br />

      <input
        type="email"
        placeholder="Enter email"
        onChange={(e)=>setEmail(e.target.value)}
      />

      <br /><br />

      <button onClick={submit}>
        {loading ? "Processing..." : "Upload"}
      </button>

    </div>

  )
}