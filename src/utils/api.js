import axios from 'axios'

/**
 * Submit contact form data to serverless function
 * @param {Object} formData - Form data including files
 * @returns {Promise} API response
 */
export const submitContactForm = async (formData) => {
  try {
    // For Netlify Functions
    const response = await axios.post('/.netlify/functions/contact', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
    return response.data
  } catch (error) {
    console.error('Contact form submission error:', error)
    throw error
  }
}

/**
 * Alternative: Submit to Formspree
 * Uncomment and use this if you prefer Formspree over serverless functions
 */
// export const submitToFormspree = async (formData) => {
//   const FORMSPREE_ENDPOINT = 'https://formspree.io/f/YOUR_FORM_ID'
//   
//   try {
//     const response = await axios.post(FORMSPREE_ENDPOINT, formData, {
//       headers: {
//         'Content-Type': 'multipart/form-data',
//       },
//     })
//     return response.data
//   } catch (error) {
//     console.error('Formspree submission error:', error)
//     throw error
//   }
// }