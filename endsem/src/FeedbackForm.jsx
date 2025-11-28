import { useState, useRef } from 'react'
import './App.css'

export default function FeedbackForm() {
  const [name, setName] = useState('')
  const [course, setCourse] = useState('')
  const [rating, setRating] = useState('')
  const [comments, setComments] = useState('')
  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState(null)
  const [errors, setErrors] = useState({})
  const [success, setSuccess] = useState('')
  const inputRef = useRef(null)

  function validate() {
    const e = {}
    if (!name.trim()) e.name = 'Name is required.'
    if (!course.trim()) e.course = 'Course is required.'
    if (!rating) e.rating = 'Rating is required.'
    if (file) {
      const maxSize = 5 * 1024 * 1024 // 5MB
      if (file.size > maxSize) e.file = 'File must be under 5MB.'
      const allowed = ['image/png', 'image/jpeg', 'image/jpg']
      if (!allowed.includes(file.type)) e.file = 'Allowed file types: PNG, JPG, JPEG.'
    }
    return e
  }

  function handleFileChange(e) {
    const f = e.target.files[0]
    setFile(null)
    setPreview(null)
    if (!f) return
    const allowed = ['image/png', 'image/jpeg', 'image/jpg']
    if (!allowed.includes(f.type)) {
      setErrors((prev) => ({ ...prev, file: 'Allowed file types: PNG, JPG, JPEG.' }))
      return
    }
    const maxSize = 5 * 1024 * 1024
    if (f.size > maxSize) {
      setErrors((prev) => ({ ...prev, file: 'File must be under 5MB.' }))
      return
    }
    setFile(f)
    setPreview(URL.createObjectURL(f))
    setErrors((prev) => {
      const copy = { ...prev }
      delete copy.file
      return copy
    })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setSuccess('')
    const eobj = validate()
    setErrors(eobj)
    if (Object.keys(eobj).length) return

    // Simulate submission: log collected data
    const formData = {
      name: name.trim(),
      course: course.trim(),
      rating,
      comments: comments.trim(),
      file: file
        ? { name: file.name, type: file.type, size: file.size }
        : null,
      submittedAt: new Date().toISOString(),
    }

    console.log('Feedback submitted:', formData)

    // Optional: read file as base64 and log (safe for small screenshots)
    if (file) {
      const reader = new FileReader()
      reader.onload = () => {
        console.log('File base64 preview (first 200 chars):', String(reader.result).slice(0, 200))
      }
      reader.readAsDataURL(file)
    }

    setSuccess('Thank you — your feedback was submitted successfully.')
    // Clear form after success
    setName('')
    setCourse('')
    setRating('')
    setComments('')
    setFile(null)
    setPreview(null)
    if (inputRef.current) inputRef.current.value = ''
    setErrors({})
  }

  return (
    <section className="feedback-wrap">
      <h2>Course Feedback</h2>
      <form className="feedback-form" onSubmit={handleSubmit} noValidate>
        <label>
          Name
          <input value={name} onChange={(e) => setName(e.target.value)} />
          {errors.name && <small className="error">{errors.name}</small>}
        </label>

        <label>
          Course
          <input value={course} onChange={(e) => setCourse(e.target.value)} placeholder="e.g. Calculus 101" />
          {errors.course && <small className="error">{errors.course}</small>}
        </label>

        <label>
          Rating
          <select value={rating} onChange={(e) => setRating(e.target.value)}>
            <option value="">Select rating</option>
            <option value="1">1 - Poor</option>
            <option value="2">2 - Fair</option>
            <option value="3">3 - Good</option>
            <option value="4">4 - Very Good</option>
            <option value="5">5 - Excellent</option>
          </select>
          {errors.rating && <small className="error">{errors.rating}</small>}
        </label>

        <label>
          Comments
          <textarea value={comments} onChange={(e) => setComments(e.target.value)} placeholder="Additional feedback" />
        </label>

        <label>
          Screenshot (optional)
          <input type="file" accept="image/*" onChange={handleFileChange} ref={inputRef} />
          {errors.file && <small className="error">{errors.file}</small>}
        </label>

        {preview && (
          <div className="preview">
            <p>Preview:</p>
            <img src={preview} alt="preview" />
          </div>
        )}

        <div className="form-actions">
          <button type="submit">Submit Feedback</button>
        </div>
        {success && <p className="success">{success}</p>}
      </form>
    </section>
  )
}
