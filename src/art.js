const images = import.meta.glob('./art/*.webp', { eager: true, query: '?url', import: 'default' })
export const artwork = (name) => images['./art/' + name + '.webp']
export { default as mark } from './art/mark.svg?inline'
