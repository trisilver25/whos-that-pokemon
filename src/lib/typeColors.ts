const TYPE_COLORS: Record<string, string> = {
  normal: '#A8A77A',
  fire: '#EE8130',
  water: '#6390F0',
  electric: '#F7D02C',
  grass: '#7AC74C',
  ice: '#96D9D6',
  fighting: '#C22E28',
  poison: '#A33EA1',
  ground: '#E2BF65',
  flying: '#A98FF3',
  psychic: '#F95587',
  bug: '#A6B91A',
  rock: '#B6A136',
  ghost: '#735797',
  dragon: '#6F35FC',
  dark: '#705746',
  steel: '#B7B7CE',
  fairy: '#D685AD',
}

function channelToLinear(channel: number) {
  const value = channel / 255
  return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
}

function readableTextColor(hex: string) {
  const red = channelToLinear(Number.parseInt(hex.slice(1, 3), 16))
  const green = channelToLinear(Number.parseInt(hex.slice(3, 5), 16))
  const blue = channelToLinear(Number.parseInt(hex.slice(5, 7), 16))
  const luminance = 0.2126 * red + 0.7152 * green + 0.0722 * blue

  return luminance > 0.42 ? '#17181c' : '#fff8e1'
}

export function getTypeStyle(type: string) {
  const background = TYPE_COLORS[type.toLowerCase()] ?? '#9AA0A6'

  return {
    backgroundColor: background,
    color: readableTextColor(background),
  }
}
