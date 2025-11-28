// Vanilla JS implementation of the feedback form
export default function initFeedbackForm(root) {
  if (!root) return

  root.innerHTML = `
    <section class="feedback-wrap">
      <h2>Course Feedback</h2>
      <form class="feedback-form" novalidate>
        <label>
          Name
          <input name="name" />
          <small class="error" data-for="name"></small>
        </label>

        <label>
          Course
          <input name="course" placeholder="e.g. Calculus 101" />
          <small class="error" data-for="course"></small>
        </label>

        <label>
          Rating
          <select name="rating">
            <option value="">Select rating</option>
            <option value="1">1 - Poor</option>
            <option value="2">2 - Fair</option>
            <option value="3">3 - Good</option>
            <option value="4">4 - Very Good</option>
            <option value="5">5 - Excellent</option>
          </select>
          <small class="error" data-for="rating"></small>
        </label>

        <label>
          Comments
          <textarea name="comments" placeholder="Additional feedback"></textarea>
        </label>

        <label>
          Screenshot (optional)
          <input type="file" name="screenshot" accept="image/*" />
          <small class="error" data-for="file"></small>
        </label>

        <div class="preview" style="display:none">
          <p>Preview:</p>
          <img alt="preview" />
        </div>

        <div class="form-actions">
          <button type="submit">Submit Feedback</button>
        </div>
        <p class="success" style="display:none"></p>
      </form>
    </section>
  `

  const form = root.querySelector('.feedback-form')
  const inputName = form.querySelector('input[name="name"]')
  const inputCourse = form.querySelector('input[name="course"]')
  const selectRating = form.querySelector('select[name="rating"]')
  const textareaComments = form.querySelector('textarea[name="comments"]')
  const fileInput = form.querySelector('input[type="file"]')
  const previewWrap = form.querySelector('.preview')
  const previewImg = previewWrap.querySelector('img')
  const successP = form.querySelector('.success')

  function setError(field, msg) {
    const el = form.querySelector(`small[data-for="${field}"]`)
    if (!el) return
    el.textContent = msg || ''
  }

  function clearErrors() {
    form.querySelectorAll('small.error').forEach((s) => (s.textContent = ''))
  }

  fileInput.addEventListener('change', (e) => {
    const f = e.target.files[0]
    previewWrap.style.display = 'none'
    previewImg.src = ''
    setError('file', '')
    if (!f) return
    const allowed = ['image/png', 'image/jpeg', 'image/jpg']
    if (!allowed.includes(f.type)) return setError('file', 'Allowed file types: PNG, JPG, JPEG.')
    const maxSize = 5 * 1024 * 1024
    if (f.size > maxSize) return setError('file', 'File must be under 5MB.')
    previewImg.src = URL.createObjectURL(f)
    previewWrap.style.display = ''
  })

  form.addEventListener('submit', (e) => {
    e.preventDefault()
    clearErrors()
    successP.style.display = 'none'
    successP.textContent = ''

    const name = inputName.value.trim()
    const course = inputCourse.value.trim()
    const rating = selectRating.value
    const comments = textareaComments.value.trim()
    const f = fileInput.files[0]
    const errors = {}

    if (!name) errors.name = 'Name is required.'
    if (!course) errors.course = 'Course is required.'
    if (!rating) errors.rating = 'Rating is required.'
    if (f) {
      const allowed = ['image/png', 'image/jpeg', 'image/jpg']
      const maxSize = 5 * 1024 * 1024
      if (!allowed.includes(f.type)) errors.file = 'Allowed file types: PNG, JPG, JPEG.'
      if (f.size > maxSize) errors.file = 'File must be under 5MB.'
    }

    Object.entries(errors).forEach(([k, v]) => setError(k, v))
    if (Object.keys(errors).length) return

    const data = {
      name,
      course,
      rating,
      comments,
      file: f ? { name: f.name, type: f.type, size: f.size } : null,
      submittedAt: new Date().toISOString(),
    }

    console.log('Feedback submitted:', data)

    if (f) {
      const reader = new FileReader()
      reader.onload = () => {
        console.log('File base64 preview (first 200 chars):', String(reader.result).slice(0, 200))
      }
      reader.readAsDataURL(f)
    }

    successP.textContent = 'Thank you — your feedback was submitted successfully.'
    successP.style.display = ''

    // Reset form
    form.reset()
    previewWrap.style.display = 'none'
    previewImg.src = ''
  })
}
