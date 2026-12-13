import { useCallback, useEffect, useRef, useState } from 'react'
import { fetchPokemonDetail, POKEMON_COUNT } from '../lib/pokeapi'
import { isCorrectGuess } from '../lib/normalizeGuess'
import type { PokemonDetail } from '../types/pokemon'

type QuizStatus = 'loading' | 'guessing' | 'revealed' | 'finished' | 'error'

export type MissedEntry = {
  id: number
  name: string
  typed: string
}

type QuizState = {
  status: QuizStatus
  pokemon: PokemonDetail | null
  isCorrect: boolean | null
  errorMessage: string | null
  score: number
  answeredCount: number
  missed: MissedEntry[]
}

const initialState: QuizState = {
  status: 'loading',
  pokemon: null,
  isCorrect: null,
  errorMessage: null,
  score: 0,
  answeredCount: 0,
  missed: [],
}

function createShuffledIds() {
  const ids = Array.from({ length: POKEMON_COUNT }, (_, index) => index + 1)

  for (let index = ids.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1))
    const current = ids[index]
    ids[index] = ids[swapIndex]
    ids[swapIndex] = current
  }

  return ids
}

export function useQuiz() {
  const [state, setState] = useState<QuizState>(initialState)
  const queueRef = useRef<number[]>([])
  const cursorRef = useRef(0)
  const requestRef = useRef(0)
  const lastIdRef = useRef<number | null>(null)
  const initializedRef = useRef(false)

  const pickNextId = useCallback(() => {
    if (cursorRef.current >= queueRef.current.length) {
      queueRef.current = createShuffledIds()
      cursorRef.current = 0
    }

    const id = queueRef.current[cursorRef.current]
    cursorRef.current += 1

    // Warm up the next Pokémon while the player looks at this one.
    const upcoming = queueRef.current[cursorRef.current]
    if (upcoming !== undefined) {
      void fetchPokemonDetail(upcoming).catch(() => {
        // Prefetch failures are harmless; the real load will retry.
      })
    }

    return id
  }, [])

  const load = useCallback(async (id: number) => {
    const requestId = requestRef.current + 1
    requestRef.current = requestId
    lastIdRef.current = id

    setState((current) => ({
      ...current,
      status: 'loading',
      pokemon: null,
      isCorrect: null,
      errorMessage: null,
    }))

    try {
      const pokemon = await fetchPokemonDetail(id)
      if (requestRef.current !== requestId) return

      setState((current) => ({
        ...current,
        status: 'guessing',
        pokemon,
        isCorrect: null,
        errorMessage: null,
      }))
    } catch (error) {
      if (requestRef.current !== requestId) return

      setState((current) => ({
        ...current,
        status: 'error',
        pokemon: null,
        isCorrect: null,
        errorMessage:
          error instanceof Error ? error.message : 'Something went wrong.',
      }))
    }
  }, [])

  const loadNext = useCallback(() => {
    void load(pickNextId())
  }, [load, pickNextId])

  const nextPokemon = useCallback(() => {
    loadNext()
  }, [loadNext])

  const retry = useCallback(() => {
    if (lastIdRef.current !== null) {
      void load(lastIdRef.current)
    }
  }, [load])

  const submitGuess = useCallback((guess: string) => {
    setState((current) => {
      if (current.status !== 'guessing' || !current.pokemon) return current

      const correct = isCorrectGuess(guess, current.pokemon)
      const typed = guess.trim()
      const missed = correct
        ? current.missed
        : [...current.missed, { id: current.pokemon.id, name: current.pokemon.name, typed }]

      return {
        ...current,
        status: 'revealed',
        isCorrect: correct,
        score: current.score + (correct ? 1 : 0),
        answeredCount: current.answeredCount + 1,
        missed,
      }
    })
  }, [])

  const finish = useCallback(() => {
    // Invalidate any in-flight load so it can't overwrite the finished screen.
    requestRef.current += 1
    setState((current) => {
      if (current.status === 'finished' || current.answeredCount < 1) return current
      return { ...current, status: 'finished' }
    })
  }, [])

  useEffect(() => {
    if (initializedRef.current) return
    initializedRef.current = true
    loadNext()
  }, [loadNext])

  return {
    ...state,
    submitGuess,
    nextPokemon,
    finish,
    retry,
  }
}
