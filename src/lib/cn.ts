type ClassValue = string | false | null | undefined

export function cn(...classes: Array<ClassValue | ClassValue[]>): string {
  return classes.flat().filter(Boolean).join(' ')
}
