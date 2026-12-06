import { describe, test, expect } from 'vitest'
import { maskContact, maskEmail, maskPhone } from '../../utils/mask-contact'

describe('maskContact', () => {
  test('masks an unrecognized format', () => {
    const contact = 'random'
    const result = maskContact(contact)
    expect(result).toBe('r****m')
  })

  test('masks an invalid email', () => {
    const contact = 'invalid@email@email.com'
    const result = maskContact(contact)
    expect(result).toBe('i*********************m')
  })

  test('masks an invalid phone number', () => {
    const contact = '1112223334444'
    const result = maskContact(contact)
    expect(result).toBe('1***********4')
  })

  test.each([
    ['', ''],
    ['a', '*'],
    ['ab', '**'],
    ['abc', 'a*c'],
  ])('masks short contact %j as %j', (contact, expected) => {
    expect(maskContact(contact)).toBe(expected)
  })

  test('masks valid email', () => {
    const contact = 'email@email.com'
    const result = maskContact(contact)
    expect(result).toBe('e***l@email.com')
  })

  test('masks valid phone number', () => {
    const contact = '+18887779999'
    const result = maskContact(contact)
    expect(result).toBe('********9999')
  })
})

describe('maskEmail', () => {
  test.each([
    ['a@example.com', '*@example.com'],
    ['ab@example.com', '**@example.com'],
    ['abc@example.com', 'a*c@example.com'],
  ])('masks short email %s as %s', (contact, expected) => {
    expect(maskEmail(contact)).toBe(expected)
  })

  test('masks the middle of an email username', () => {
    const contact = 'l-randomremoved-l@meow.com'
    const result = maskEmail(contact)
    expect(result).toBe('l***************l@meow.com')
  })
})

describe('maskPhone', () => {
  test('masks all but the last four characters', () => {
    const contact = 'asdfasasdfkljdsklf4444'
    const result = maskPhone(contact)
    expect(result).toBe('******************4444')
  })
})
