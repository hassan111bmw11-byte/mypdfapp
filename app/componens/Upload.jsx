"use client"

import { useState } from "react"

export default function UploadPDF() {
  const [file, setFile] = useState(null)
  const [loading, setLoading] = useState(false)
  const [translatedText, setTranslatedText] = useState("")
  const [status, setStatus] = useState("")

  const handleUpload = async () => {
    if (!file) {
      setStatus("❌ اختر ملف PDF")
      return
    }

    setLoading(true)
    setStatus("⏳ جاري رفع الملف...")

    const formData = new FormData()
    formData.append("file", file)

    try {
      const response = await fetch("https://pfd-backend-0wol.onrender.com/upload", {
        method: "POST",
        body: formData
      })

      const data = await response.json()

      if (!response.ok) {
        console.error("SERVER ERROR:", data)
        throw new Error(data.error || "Server Error")
      }

      setTranslatedText(data.text)
      setStatus("✅ تمت الترجمة بنجاح")

    } catch (err) {
      console.error("🔥 FRONT ERROR:", err.message)
      setStatus("❌ حدث خطأ أثناء الترجمة")

    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col items-center text-amber-50 justify-center h-screen gap-5">
      
      <h1 className="text-3xl font-bold">📄 ترجمة ملفات PDF</h1>

      <input
        type="file"
        accept="application/pdf"
        onChange={(e) => setFile(e.target.files[0])}
        className="border p-2 rounded"
      />

      <button
        onClick={handleUpload}
        disabled={loading}
        className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
      >
        {loading ? "⏳ جاري المعالجة..." : "ترجمة الملف"}
      </button>

      <p>{status}</p>

      <div className="p-4 bg-white/30 rounded w-full flex justify-center overflow-auto">
        <p className="max-w-xl whitespace-pre-wrap">
          {translatedText}
        </p>
      </div>

    </div>
  )
}