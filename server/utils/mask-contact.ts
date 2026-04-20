import isValidEmail from './is-valid-email'
import isValidInternationalPhoneNumber from './is-valid-international-phone-number'

/**
 * Masks an email address, keeping the first and last character of the username part,
 * except usernames of one or two characters are fully masked.
 * Example: "jane.doe@example.com" -> "j******e@example.com"
 */
export function maskEmail(email: string): string {
  return email.replace(/^([^@]+)(@.+)$/, (_match, username, domain) => {
    if (username.length <= 2) {
      return '*'.repeat(username.length) + domain
    }

    return (
      username[0] +
      '*'.repeat(username.length - 2) +
      username.slice(-1) +
      domain
    )
  })
}

/**
 * Masks a phone number, keeping the last 4 digits.
 * Example: "+14155551234" -> "********1234"
 */
export function maskPhone(phone: string): string {
  if (phone.length <= 4) return phone
  return '*'.repeat(phone.length - 4) + phone.slice(-4)
}

/**
 * Masks a contact (email or phone), or keeps only the first and last
 * characters when the format is unrecognized.
 */
export function maskContact(contact: string): string {
  if (isValidEmail(contact)) return maskEmail(contact)
  if (isValidInternationalPhoneNumber(contact)) return maskPhone(contact)

  if (contact.length <= 2) {
    return '*'.repeat(contact.length)
  }
  return contact[0] + '*'.repeat(contact.length - 2) + contact.slice(-1)
}
