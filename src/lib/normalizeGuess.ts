import type { PokemonDetail } from '../types/pokemon'

/**
 * Extra spellings that should count as correct. Every entry is normalized
 * through the same pipeline as the player's guess.
 */
const NAME_ALIASES: Record<number, string[]> = {
  29: ['nidoran', 'nidoranfemale'], // Nidoran♀
  32: ['nidoran', 'nidoranmale'], // Nidoran♂
  83: ['farfetched', 'farfetch'], // Farfetch'd
  122: ['mistermime'], // Mr. Mime
}

export function normalizeGuess(value: string) {
  return value
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/♀/g, 'f')
    .replace(/♂/g, 'm')
    .replace(/[^a-z0-9]/g, '')
}

export function isCorrectGuess(guess: string, pokemon: PokemonDetail) {
  const normalized = normalizeGuess(guess)
  if (!normalized) return false

  const accepted = new Set<string>([
    normalizeGuess(pokemon.name),
    ...(NAME_ALIASES[pokemon.id] ?? []).map(normalizeGuess),
  ])

  return accepted.has(normalized)
}
