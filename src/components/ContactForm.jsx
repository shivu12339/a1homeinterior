import { useState } from 'react'
import { PaperClipIcon, CheckCircleIcon, XCircleIcon } from '@heroicons/react/24/outline'

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    message: '',
    files: null,
  })

  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)

  const services = [
    'Modular Kitchen',
    'Wardrobes',
    'Wall Units',
    'TV Units',
    'Crockery Unit',
    'POP Work',
    'Texture Painting',
    'Wallpaper',
    'Wooden Flooring',
    'Chimney & Hob',
    'Gas Copper Piping',
    'Core Cutting & Civil Works',
    'Complete Home Interior',
  ]

  // ✅ Form Validation
  const validateForm = () => {
    const newErrors = {}

    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required'
    } else if (!/^[6-9]\d{9}$/.test(formData.phone.trim())) {
      newErrors.phone = 'Please enter a valid 10-digit Indian phone number'
    }

    if (formData.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address'
    }

    if (formData.files) {
      const maxSize = 5 * 1024 * 1024 // 5MB
      const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg', 'application/pdf']
      Array.from(formData.files).forEach((file) => {
        if (file.size > maxSize) newErrors.files = 'Each file must be less than 5MB'
        if (!allowedTypes.includes(file.type))
          newErrors.files = 'Only JPG, PNG, and PDF files are allowed'
      })
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e) => {
    const { name, value, files } = e.target
    if (name === 'files') setFormData({ ...formData, files })
    else setFormData({ ...formData, [name]: value })

    if (errors[name]) setErrors({ ...errors, [name]: '' })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validateForm()) return

    setIsSubmitting(true)
    setSubmitStatus(null)

    try {
      const submitData = new FormData()
      Object.entries(formData).forEach(([key, value]) => {
        if (key === 'files' && value) {
          Array.from(value).forEach((file) => submitData.append('files', file))
        } else {
          submitData.append(key, value)
        }
      })

      const response = await fetch('/.netlify/functions/contact', {
        method: 'POST',
        body: submitData,
      })

      if (response.ok) {
        setSubmitStatus('success')
        setFormData({
          name: '',
          phone: '',
          email: '',
          service: '',
          message: '',
          files: null,
        })
        const fileInput = document.getElementById('file-upload')
        if (fileInput) fileInput.value = ''
      } else throw new Error('Submission failed')
    } catch (error) {
      console.error('Form submission error:', error)
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Name */}
      <div>
        <label className="block text-sm font-semibold text-gray-800 mb-2">Full Name <span className="text-red-500">*</span></label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter your full name"
          className={`w-full px-4 py-3 border rounded-lg bg-white focus:ring-2 focus:ring-[#d4af37] focus:border-transparent transition-all ${
            errors.name ? 'border-red-500' : 'border-[#f1e6c4]'
          }`}
        />
        {errors.name && <p className="text-sm text-red-500 mt-1">{errors.name}</p>}
      </div>

      {/* Phone */}
      <div>
        <label className="block text-sm font-semibold text-gray-800 mb-2">Phone Number <span className="text-red-500">*</span></label>
        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="10-digit mobile number"
          className={`w-full px-4 py-3 border rounded-lg bg-white focus:ring-2 focus:ring-[#d4af37] focus:border-transparent transition-all ${
            errors.phone ? 'border-red-500' : 'border-[#f1e6c4]'
          }`}
        />
        {errors.phone && <p className="text-sm text-red-500 mt-1">{errors.phone}</p>}
      </div>

      {/* Email */}
      <div>
        <label className="block text-sm font-semibold text-gray-800 mb-2">Email Address</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="your.email@example.com"
          className={`w-full px-4 py-3 border rounded-lg bg-white focus:ring-2 focus:ring-[#d4af37] focus:border-transparent transition-all ${
            errors.email ? 'border-red-500' : 'border-[#f1e6c4]'
          }`}
        />
        {errors.email && <p className="text-sm text-red-500 mt-1">{errors.email}</p>}
      </div>

      {/* Service */}
      <div>
        <label className="block text-sm font-semibold text-gray-800 mb-2">Service Required</label>
        <select
          name="service"
          value={formData.service}
          onChange={handleChange}
          className="w-full px-4 py-3 border border-[#f1e6c4] rounded-lg focus:ring-2 focus:ring-[#d4af37] focus:border-transparent bg-white transition-all"
        >
          <option value="">Select a service</option>
          {services.map((service) => (
            <option key={service}>{service}</option>
          ))}
        </select>
      </div>

      {/* Message */}
      <div>
        <label className="block text-sm font-semibold text-gray-800 mb-2">Message</label>
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Tell us about your project requirements..."
          rows="4"
          className="w-full px-4 py-3 border border-[#f1e6c4] rounded-lg bg-white focus:ring-2 focus:ring-[#d4af37] focus:border-transparent transition-all resize-none"
        />
      </div>

      {/* File Upload */}
      <div>
        <label className="block text-sm font-semibold text-gray-800 mb-2">Upload Images (Optional)</label>
        <label
          htmlFor="file-upload"
          className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-[#e9dba5] rounded-lg cursor-pointer bg-[#fffaf2] hover:bg-[#faf6ef] transition-all"
        >
          <PaperClipIcon className="w-10 h-10 mb-2 text-[#b79540]" />
          <p className="text-sm text-gray-700">
            <span className="font-semibold text-[#b79540]">Click to upload</span> or drag and drop
          </p>
          <p className="text-xs text-gray-500">PNG, JPG or PDF (Max 5MB each)</p>
          <input
            id="file-upload"
            name="files"
            type="file"
            multiple
            accept="image/jpeg,image/png,application/pdf"
            className="hidden"
            onChange={handleChange}
          />
        </label>
        {formData.files && (
          <p className="mt-2 text-sm text-gray-700">{formData.files.length} file(s) selected</p>
        )}
        {errors.files && <p className="text-sm text-red-500 mt-1">{errors.files}</p>}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-[#d4af37] text-black py-3 px-6 rounded-lg font-semibold hover:bg-[#b79540] focus:ring-4 focus:ring-[#f1e6c4] disabled:bg-gray-400 disabled:cursor-not-allowed transition-all shadow-md"
      >
        {isSubmitting ? 'Submitting...' : 'Send Message'}
      </button>

      {/* Status Messages */}
      {submitStatus === 'success' && (
        <div className="flex items-center gap-2 text-green-700 bg-green-50 border border-green-200 p-4 rounded-lg">
          <CheckCircleIcon className="h-5 w-5" />
          <p>Thank you! Your message has been sent successfully. We'll contact you soon.</p>
        </div>
      )}
      {submitStatus === 'error' && (
        <div className="flex items-center gap-2 text-red-700 bg-red-50 border border-red-200 p-4 rounded-lg">
          <XCircleIcon className="h-5 w-5" />
          <p>
            Sorry, there was an error sending your message. Please try again or call us at{' '}
            <a href="tel:+919742341870" className="font-semibold text-[#b79540] underline">
              +91 97423 41870
            </a>
          </p>
        </div>
      )}
    </form>
  )
}

export default ContactForm
