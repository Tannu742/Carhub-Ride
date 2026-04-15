export const currency = (value) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);

export const badgeClass = (value) => {
  const normalized = value.toLowerCase();

  if (
    normalized.includes('available') ||
    normalized.includes('accepted') ||
    normalized.includes('completed') ||
    normalized.includes('active') ||
    normalized.includes('paid')
  ) {
    return 'text-bg-success';
  }

  if (
    normalized.includes('pending') ||
    normalized.includes('review') ||
    normalized.includes('requested') ||
    normalized.includes('on ride') ||
    normalized.includes('in progress') ||
    normalized.includes('searching')
  ) {
    return 'text-bg-warning';
  }

  if (
    normalized.includes('rejected') ||
    normalized.includes('offline') ||
    normalized.includes('cancelled')
  ) {
    return 'text-bg-danger';
  }

  return 'text-bg-secondary';
};

export const calculateFare = ({
  distanceKm,
  etaMinutes,
  baseFare,
  perKm,
  perMinute,
  surgeMultiplier = 1,
}) =>
  Math.round((baseFare + distanceKm * perKm + etaMinutes * perMinute) * surgeMultiplier);
