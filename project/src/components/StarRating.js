export class StarRating {
  static render(level, size = 'fs-4') {
    let stars = ''
    for (let i = 1; i <= 5; i++) {
      if (i <= level) {
        stars += `<i class="bi bi-star-fill text-warning ${size}"></i>`
      } else {
        stars += `<i class="bi bi-star text-muted ${size}"></i>`
      }
    }
    return stars
  }

  static getLevelColor(level) {
    const colors = {
      1: 'success',
      2: 'info',
      3: 'warning',
      4: 'danger',
      5: 'dark'
    }
    return colors[level] || 'secondary'
  }

  static getLevelBadge(level, category) {
    const color = this.getLevelColor(level)
    return `<span class="badge bg-${color}">${category}</span>`
  }
}