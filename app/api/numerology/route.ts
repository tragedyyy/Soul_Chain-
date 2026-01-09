import { NextRequest, NextResponse } from 'next/server';

// Numerology interpretations
const numerologyMeanings: Record<number, string> = {
  1: 'The Pioneer - Leader of new beginnings',
  2: 'The Harmonizer - Seeker of balance and partnership',
  3: 'The Creator - Expressor of joy and creativity',
  4: 'The Builder - Foundation of stability and order',
  5: 'The Adventurer - Explorer of freedom and change',
  6: 'The Nurturer - Guardian of love and responsibility',
  7: 'The Seeker - Mystic of hidden truths',
  8: 'The Achiever - Master of material success',
  9: 'The Humanitarian - Giver of universal love',
  10: 'The Leader - Embodiment of divine will',
  11: 'The Intuitive - Messenger of spiritual insight',
  12: 'The Artist - Creator of beauty and harmony',
  13: 'The Transformer - Catalyst of change and renewal',
  14: 'The Explorer - Seeker of freedom and adventure',
  15: 'The Free Spirit - Emancipator of creative expression',
  16: 'The Philosopher - Seeker of wisdom and truth',
  17: 'The Star - Shining light of hope and inspiration',
  18: 'The Humanitarian - Giver of universal compassion',
  19: 'The Leader - Pioneer of new frontiers',
  20: 'The Diplomat - Bridge builder of harmony',
  21: 'The World Traveler - Explorer of infinite possibilities',
  22: 'The Master Builder - Architect of great visions',
  23: 'The Communicator - Messenger of divine expression',
  24: 'The Nurturer - Guardian of universal love',
  25: 'The Seeker - Explorer of inner wisdom',
  26: 'The Teacher - Guide of knowledge and understanding',
  27: 'The Mystic - Channel of spiritual wisdom',
  28: 'The Leader - Architect of new realities',
  29: 'The Visionary - Seer of infinite potential',
  30: 'The Creator - Expressor of divine creativity',
  31: 'The Innovator - Pioneer of new ideas',
  32: 'The Master - Architect of transformation',
  33: 'The Teacher - Guide of spiritual enlightenment',
  34: 'The Explorer - Seeker of truth and freedom',
  35: 'The Artist - Creator of beauty and harmony',
  36: 'The Humanitarian - Giver of universal love',
  37: 'The Seeker - Mystic of hidden knowledge',
  38: 'The Leader - Pioneer of new frontiers',
  39: 'The Creator - Expressor of divine inspiration',
  40: 'The Builder - Foundation of stability',
  41: 'The Innovator - Pioneer of transformation',
  42: 'The Seeker - Explorer of cosmic wisdom',
  43: 'The Creator - Expressor of infinite creativity',
  44: 'The Master - Architect of great change',
  45: 'The Explorer - Seeker of freedom and adventure',
  46: 'The Builder - Foundation of material success',
  47: 'The Mystic - Channel of spiritual insight',
  48: 'The Leader - Pioneer of new possibilities',
  49: 'The Humanitarian - Giver of universal compassion',
  50: 'The Free Spirit - Emancipator of creative expression',
  51: 'The Seeker - Explorer of inner truth',
  52: 'The Teacher - Guide of knowledge',
  53: 'The Creator - Expressor of divine beauty',
  54: 'The Explorer - Seeker of adventure',
  55: 'The Master - Architect of transformation',
  56: 'The Nurturer - Guardian of love',
  57: 'The Seeker - Mystic of hidden wisdom',
  58: 'The Leader - Pioneer of innovation',
  59: 'The Creator - Expressor of inspiration',
  60: 'The Humanitarian - Giver of universal love',
  61: 'The Seeker - Explorer of truth',
  62: 'The Builder - Foundation of stability',
  63: 'The Creator - Expressor of creativity',
  64: 'The Master - Architect of change',
  65: 'The Explorer - Seeker of freedom',
  66: 'The Nurturer - Guardian of compassion',
  67: 'The Mystic - Channel of wisdom',
  68: 'The Leader - Pioneer of new frontiers',
  69: 'The Creator - Expressor of divine inspiration',
  70: 'The Seeker - Explorer of inner knowledge',
  71: 'The Teacher - Guide of understanding',
  72: 'The Humanitarian - Giver of love',
  73: 'The Mystic - Channel of spiritual truth',
  74: 'The Builder - Foundation of order',
  75: 'The Explorer - Seeker of adventure',
  76: 'The Creator - Expressor of beauty',
  77: 'The Seeker - Mystic of hidden truths',
  78: 'The Leader - Pioneer of innovation',
  79: 'The Humanitarian - Giver of compassion',
  80: 'The Master - Architect of success',
  81: 'The Creator - Expressor of infinite creativity',
  82: 'The Seeker - Explorer of wisdom',
  83: 'The Teacher - Guide of knowledge',
  84: 'The Builder - Foundation of stability',
  85: 'The Explorer - Seeker of freedom',
  86: 'The Nurturer - Guardian of love',
  87: 'The Mystic - Channel of insight',
  88: 'The Leader - Pioneer of transformation',
  89: 'The Creator - Expressor of inspiration',
  90: 'The Humanitarian - Giver of universal love',
  91: 'The Seeker - Explorer of truth',
  92: 'The Teacher - Guide of understanding',
  93: 'The Creator - Expressor of divine beauty',
  94: 'The Builder - Foundation of order',
  95: 'The Explorer - Seeker of adventure',
  96: 'The Nurturer - Guardian of compassion',
  97: 'The Mystic - Channel of wisdom',
  98: 'The Leader - Pioneer of new frontiers',
  99: 'The Master - Architect of transformation',
};

function charToNumber(char: string): number {
  const lower = char.toLowerCase();
  if (lower >= 'a' && lower <= 'z') {
    return lower.charCodeAt(0) - 'a'.charCodeAt(0) + 1;
  }
  if (char >= '0' && char <= '9') {
    return parseInt(char, 10);
  }
  return 0;
}

function reduceToTwoDigits(num: number): number {
  while (num > 99) {
    num = num
      .toString()
      .split('')
      .reduce((sum, digit) => sum + parseInt(digit, 10), 0);
  }
  return num;
}

export async function POST(request: NextRequest) {
  try {
    const { address } = await request.json();

    if (!address || typeof address !== 'string') {
      return NextResponse.json(
        { error: 'Invalid address provided' },
        { status: 400 }
      );
    }

    // Remove '0x' prefix and convert to lowercase
    const cleanAddress = address.toLowerCase().replace('0x', '');

    // Convert each character to number and sum
    let sum = 0;
    for (const char of cleanAddress) {
      sum += charToNumber(char);
    }

    // Reduce to two digits
    const numerologyNumber = reduceToTwoDigits(sum);
    const meaning = numerologyMeanings[numerologyNumber] || `The Mystic - Seeker of hidden truths (${numerologyNumber})`;

    return NextResponse.json({
      number: numerologyNumber,
      meaning,
      address: address,
    });
  } catch (error) {
    console.error('Numerology calculation error:', error);
    return NextResponse.json(
      { error: 'Failed to calculate numerology' },
      { status: 500 }
    );
  }
}

