import type { PokemonDetail } from '../types/pokemon'

const API_URL = 'https://pokeapi.co/api/v2'
const CACHE_KEY = 'wtp:detail:v1:'
const CACHE_TTL_MS = 1000 * 60 * 60 * 24 * 30

export const POKEMON_COUNT = 151

type PokeApiPokemon = {
  id: number
  name: string
  sprites: {
    front_default: string | null
    other?: {
      home?: { front_default: string | null }
      'official-artwork'?: { front_default: string | null }
    }
  }
  types: Array<{ slot: number; type: { name: string } }>
}

type PokeApiSpecies = {
  names: Array<{ name: string; language: { name: string } }>
  flavor_text_entries: Array<{ flavor_text: string; language: { name: string } }>
}

type CachedDetail = {
  savedAt: number
  value: PokemonDetail
}

const detailCache = new Map<number, Promise<PokemonDetail>>()

function readCache(id: number): PokemonDetail | null {
  try {
    const raw = window.localStorage.getItem(`${CACHE_KEY}${id}`)
    if (!raw) return null

    const cached = JSON.parse(raw) as CachedDetail
    if (
      typeof cached?.savedAt !== 'number' ||
      !cached.value ||
      Date.now() - cached.savedAt > CACHE_TTL_MS
    ) {
      window.localStorage.removeItem(`${CACHE_KEY}${id}`)
      return null
    }

    return cached.value
  } catch {
    return null
  }
}

function writeCache(id: number, value: PokemonDetail) {
  try {
    const cached: CachedDetail = { savedAt: Date.now(), value }
    window.localStorage.setItem(`${CACHE_KEY}${id}`, JSON.stringify(cached))
  } catch {
    // Storage can be full or blocked; the in-memory cache still works.
  }
}

function cleanFlavorText(text: string) {
  return text
    .replace(/[\n\f\r]+/g, ' ')
    .replace(/\u00ad/g, '')
    .replace(/POKéMON/g, 'Pokémon')
    .replace(/POKéDEX/g, 'Pokédex')
    .replace(/\s+/g, ' ')
    .trim()
}

function prettifyName(name: string) {
  return name
    .split('-')
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ')
}

function pickArtwork(pokemon: PokeApiPokemon) {
  return (
    pokemon.sprites.other?.home?.front_default ??
    pokemon.sprites.other?.['official-artwork']?.front_default ??
    pokemon.sprites.front_default ??
    `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/${pokemon.id}.png`
  )
}

function pickEnglishName(pokemon: PokeApiPokemon, species: PokeApiSpecies) {
  return (
    species.names.find((entry) => entry.language.name === 'en')?.name ??
    prettifyName(pokemon.name)
  )
}

function pickFlavorText(name: string, species: PokeApiSpecies) {
  const entries = species.flavor_text_entries.filter(
    (entry) => entry.language.name === 'en',
  )
  const latest = entries.at(-1)

  if (!latest) return `${name} is a mysterious Pokémon.`

  return cleanFlavorText(latest.flavor_text) || `${name} is a mysterious Pokémon.`
}

async function loadDetail(id: number): Promise<PokemonDetail> {
  const cached = readCache(id)
  if (cached) return cached

  const [pokemonResponse, speciesResponse] = await Promise.all([
    fetch(`${API_URL}/pokemon/${id}`),
    fetch(`${API_URL}/pokemon-species/${id}`),
  ])

  if (!pokemonResponse.ok) {
    throw new Error(`Pokémon request failed (${pokemonResponse.status}).`)
  }

  if (!speciesResponse.ok) {
    throw new Error(`Pokédex request failed (${speciesResponse.status}).`)
  }

  const [pokemon, species] = (await Promise.all([
    pokemonResponse.json(),
    speciesResponse.json(),
  ])) as [PokeApiPokemon, PokeApiSpecies]

  const name = pickEnglishName(pokemon, species)
  const detail: PokemonDetail = {
    id: pokemon.id,
    name,
    types: [...pokemon.types]
      .sort((a, b) => a.slot - b.slot)
      .map((entry) => entry.type.name),
    artwork: pickArtwork(pokemon),
    flavorText: pickFlavorText(name, species),
  }

  writeCache(id, detail)
  return detail
}

export function fetchPokemonDetail(id: number): Promise<PokemonDetail> {
  const cached = detailCache.get(id)
  if (cached) return cached

  const promise = loadDetail(id)
  detailCache.set(id, promise)
  promise.catch(() => {
    detailCache.delete(id)
  })

  return promise
}
