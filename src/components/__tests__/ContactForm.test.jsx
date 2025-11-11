import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import '@testing-library/jest-dom'
import ContactForm from '../ContactForm'

// Mock fetch
global.fetch = jest.fn()

describe('ContactForm', () => {
  beforeEach(() => {
    // Clear all mocks before each test
    jest.clearAllMocks()
  })

  test('renders contact form with all fields', () => {
    render(<ContactForm />)

    expect(screen.getByLabelText(/full name/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/phone number/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/email address/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/service required/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/message/i)).toBeInTheDocument()
    expect(screen.getByText(/send message/i)).toBeInTheDocument()
  })

  test('shows validation error for empty required fields', async () => {
    render(<ContactForm />)

    const submitButton = screen.getByText(/send message/i)
    fireEvent.click(submitButton)

    await waitFor(() => {
      expect(screen.getByText(/name is required/i)).toBeInTheDocument()
      expect(screen.getByText(/phone number is required/i)).toBeInTheDocument()
    })
  })

  test('shows validation error for invalid phone number', async () => {
    render(<ContactForm />)

    const phoneInput = screen.getByLabelText(/phone number/i)
    const submitButton = screen.getByText(/send message/i)

    await userEvent.type(phoneInput, '123') // Invalid phone
    fireEvent.click(submitButton)

    await waitFor(() => {
      expect(
        screen.getByText(/please enter a valid 10-digit indian phone number/i)
      ).toBeInTheDocument()
    })
  })

  test('shows validation error for invalid email', async () => {
    render(<ContactForm />)

    const emailInput = screen.getByLabelText(/email address/i)
    const submitButton = screen.getByText(/send message/i)

    await userEvent.type(emailInput, 'invalid-email')
    fireEvent.click(submitButton)

    await waitFor(() => {
      expect(
        screen.getByText(/please enter a valid email address/i)
      ).toBeInTheDocument()
    })
  })

  test('submits form successfully with valid data', async () => {
    // Mock successful API response
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ success: true }),
    })

    render(<ContactForm />)

    // Fill in the form
    await userEvent.type(screen.getByLabelText(/full name/i), 'John Doe')
    await userEvent.type(screen.getByLabelText(/phone number/i), '9876543210')
    await userEvent.type(screen.getByLabelText(/email address/i), 'john@example.com')
    await userEvent.selectOptions(
      screen.getByLabelText(/service required/i),
      'Modular Kitchen'
    )
    await userEvent.type(
      screen.getByLabelText(/message/i),
      'I need a modular kitchen'
    )

    // Submit the form
    const submitButton = screen.getByText(/send message/i)
    fireEvent.click(submitButton)

    // Wait for success message
    await waitFor(() => {
      expect(
        screen.getByText(/thank you! your message has been sent successfully/i)
      ).toBeInTheDocument()
    })

    // Verify fetch was called
    expect(global.fetch).toHaveBeenCalledTimes(1)
  })

  test('shows error message on submission failure', async () => {
    // Mock failed API response
    global.fetch.mockRejectedValueOnce(new Error('Network error'))

    render(<ContactForm />)

    // Fill in minimum required fields
    await userEvent.type(screen.getByLabelText(/full name/i), 'John Doe')
    await userEvent.type(screen.getByLabelText(/phone number/i), '9876543210')

    // Submit the form
    const submitButton = screen.getByText(/send message/i)
    fireEvent.click(submitButton)

    // Wait for error message
    await waitFor(() => {
      expect(
        screen.getByText(/sorry, there was an error sending your message/i)
      ).toBeInTheDocument()
    })
  })

  test('clears form after successful submission', async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ success: true }),
    })

    render(<ContactForm />)

    const nameInput = screen.getByLabelText(/full name/i)
    const phoneInput = screen.getByLabelText(/phone number/i)

    await userEvent.type(nameInput, 'John Doe')
    await userEvent.type(phoneInput, '9876543210')

    const submitButton = screen.getByText(/send message/i)
    fireEvent.click(submitButton)

    await waitFor(() => {
      expect(nameInput.value).toBe('')
      expect(phoneInput.value).toBe('')
    })
  })

  test('disables submit button while submitting', async () => {
    global.fetch.mockImplementation(
      () =>
        new Promise((resolve) => setTimeout(() => resolve({ ok: true }), 100))
    )

    render(<ContactForm />)

    await userEvent.type(screen.getByLabelText(/full name/i), 'John Doe')
    await userEvent.type(screen.getByLabelText(/phone number/i), '9876543210')

    const submitButton = screen.getByText(/send message/i)
    fireEvent.click(submitButton)

    // Button should be disabled while submitting
    expect(submitButton).toBeDisabled()
    expect(screen.getByText(/submitting/i)).toBeInTheDocument()
  })
})
