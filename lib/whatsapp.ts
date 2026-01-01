// WhatsApp integration utilities

// WhatsApp phone numbers
export const WHATSAPP_NUMBERS = {
  primary: "917986080221",
  secondary: "919478460117",
}

/**
 * Opens WhatsApp with a pre-filled message
 * @param message - The message to send
 * @param phoneNumber - Optional phone number (defaults to primary)
 */
export function openWhatsApp(message: string, phoneNumber: string = WHATSAPP_NUMBERS.primary): void {
  const encodedMessage = encodeURIComponent(message)
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`

  window.open(whatsappUrl, "_blank")
}

/**
 * Generates a formatted WhatsApp message based on form data
 * @param formData - Form submission data
 * @param serviceType - Type of service being requested
 */
export function generateMessage(
  formData: {
    name?: string
    phone?: string
    email?: string
    service?: string
    message?: string
  },
  serviceType?: string,
): string {
  let message = "👋 *Hello 9to9 Hub*\n\n"

  if (formData.name) {
    message += `*Name:* ${formData.name}\n`
  }

  if (formData.phone) {
    message += `*Phone:* ${formData.phone}\n`
  }

  if (formData.email) {
    message += `*Email:* ${formData.email}\n`
  }

  // Map service IDs to service names
  const serviceMap: { [key: string]: string } = {
    form: "Form Help (फॉर्म भरना)",
    design: "Design Work (डिज़ाइन)",
    website: "Website Building (वेबसाइट)",
    ticket: "Ticket Booking (टिकट)",
  }

  if (formData.service) {
    const serviceName = serviceMap[formData.service] || formData.service
    message += `*Service:* ${serviceName}\n`
  }

  if (serviceType) {
    message += `*Service Type:* ${serviceType}\n`
  }

  if (formData.message) {
    message += `\n*Details:*\n${formData.message}\n`
  } else {
    message += `\nI'm interested in your services. Please help me with details.\n`
  }

  message += `\n---\n_Sent from 9to9 Hub Website_`

  return message
}

/**
 * Generates a simple WhatsApp message for service inquiry
 * @param serviceName - Name of the service
 */
export function generateServiceMessage(serviceName: string): string {
  return `Hi 9to9 Hub,\n\nI'm interested in your ${serviceName} service. Please provide more details and pricing.\n\nThank you!`
}
