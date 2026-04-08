import { describe, it, expect } from 'vitest'
import { cn } from './cn'

describe('cn', () => {
  it('handles string inputs', () => {
    expect(cn('class1')).toBe('class1')
    expect(cn('class1', 'class2')).toBe('class1 class2')
  })

  it('handles falsy values', () => {
    expect(cn('class1', null, undefined, false)).toBe('class1')
    expect(cn(null, undefined, false, 'class1')).toBe('class1')
  })

  it('handles object inputs', () => {
    expect(cn({ class1: true, class2: false })).toBe('class1')
    expect(cn({ class1: true, class2: true })).toBe('class1 class2')
    expect(cn({ class1: false, class2: false })).toBe('')
  })

  it('handles array inputs', () => {
    expect(cn(['class1', 'class2'])).toBe('class1 class2')
    expect(cn(['class1', null, 'class2'])).toBe('class1 class2')
  })

  it('handles mixed inputs', () => {
    expect(cn('class1', { class2: true, class3: false }, ['class4'])).toBe('class1 class2 class4')
    expect(cn({ active: true }, 'btn', ['primary', null])).toBe('active btn primary')
  })

  it('handles nested arrays', () => {
    expect(cn(['class1', ['class2', 'class3']])).toBe('class1 class2 class3')
  })
})
