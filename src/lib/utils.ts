import { FoodListing, DietType, FoodCategory, Destination } from '@/types';

export function getTimeRemaining(expiresAt: Date): { minutes: number; label: string; isUrgent: boolean } {
  const diff = expiresAt.getTime() - Date.now();
  const minutes = Math.max(0, Math.floor(diff / 60000));
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  const isUrgent = minutes <= 20;
  const label = hours > 0 ? `${hours}h ${mins}m left` : `${mins}m left${isUrgent ? '!' : ''}`;
  return { minutes, label, isUrgent };
}

export function getUrgencyPercent(listing: FoodListing): number {
  const total = listing.expiresAt.getTime() - listing.createdAt.getTime();
  const elapsed = Date.now() - listing.createdAt.getTime();
  return Math.min(100, Math.round((elapsed / total) * 100));
}

export function getDistanceLabel(index: number): string {
  const distances = ['0.4 km', '1.1 km', '1.8 km', '2.3 km', '3.0 km'];
  return distances[index % distances.length];
}

export function dietLabel(diet: DietType): string {
  const map: Record<DietType, string> = {
    veg: 'Vegetarian',
    'non-veg': 'Non-veg',
    mixed: 'Mixed',
    vegan: 'Vegan',
  };
  return map[diet];
}

export function categoryLabel(cat: FoodCategory): string {
  const map: Record<FoodCategory, string> = {
    'cooked-meal': 'Cooked Meal',
    packaged: 'Packaged',
    bakery: 'Bakery / Snacks',
    'fruits-veg': 'Fruits & Veg',
    other: 'Other',
  };
  return map[cat];
}

export function destinationLabel(dest: Destination): string {
  const map: Record<Destination, string> = {
    homeless: 'Homeless / Street',
    orphanage: 'Orphanage',
    'old-age-home': 'Old Age Home',
    any: 'Any (volunteer decides)',
  };
  return map[dest];
}

export function foodEmoji(category: FoodCategory): string {
  const map: Record<FoodCategory, string> = {
    'cooked-meal': '🍛',
    packaged: '📦',
    bakery: '🥪',
    'fruits-veg': '🥗',
    other: '🍱',
  };
  return map[category];
}

export function generateId(): string {
  return Math.random().toString(36).slice(2, 10);
}
