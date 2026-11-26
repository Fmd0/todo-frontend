import { isRecord } from '@/lib/api-client'
import type {
  MallArtTone,
  MallItem,
  MallOverview,
  MallProfile,
  RedeemedGift,
  RedemptionResult,
} from '@/types/mall'

const MALL_TONES: readonly string[] = [
  'peach',
  'sky',
  'lilac',
  'lime',
  'sand',
  'stone',
]

function isMallTone(value: unknown): value is MallArtTone {
  return typeof value === 'string' && MALL_TONES.includes(value)
}

function isInteger(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value)
}

function isMallProfile(value: unknown): value is MallProfile {
  return (
    isRecord(value) &&
    isInteger(value.points) &&
    isInteger(value.todayEarned) &&
    isInteger(value.weekEarned)
  )
}

function isMallItem(value: unknown): value is MallItem {
  return (
    isRecord(value) &&
    typeof value.id === 'string' &&
    typeof value.name === 'string' &&
    typeof value.description === 'string' &&
    typeof value.emoji === 'string' &&
    isMallTone(value.tone) &&
    isInteger(value.points) &&
    (value.tag === undefined || typeof value.tag === 'string')
  )
}

function isRedeemedGift(value: unknown): value is RedeemedGift {
  return (
    isRecord(value) &&
    typeof value.id === 'string' &&
    typeof value.itemId === 'string' &&
    typeof value.name === 'string' &&
    typeof value.emoji === 'string' &&
    isMallTone(value.tone) &&
    isInteger(value.points) &&
    typeof value.redeemedAt === 'string'
  )
}

export function isMallOverview(value: unknown): value is MallOverview {
  return (
    isRecord(value) &&
    isMallProfile(value.profile) &&
    Array.isArray(value.items) &&
    value.items.every(isMallItem)
  )
}

export function isRedeemedGiftList(value: unknown): value is RedeemedGift[] {
  return Array.isArray(value) && value.every(isRedeemedGift)
}

export function isRedemptionResult(value: unknown): value is RedemptionResult {
  return (
    isRecord(value) &&
    isMallProfile(value.profile) &&
    isRedeemedGift(value.redemption)
  )
}
