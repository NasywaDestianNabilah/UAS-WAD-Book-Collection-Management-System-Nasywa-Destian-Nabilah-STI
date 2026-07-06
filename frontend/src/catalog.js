// Warna "punggung buku" (spine) per kategori — dipakai sebagai aksen kiri di setiap card
export const CATEGORY_SPINE = {
  'Fiksi': '#7a2e2e',
  'Non-Fiksi': '#2f4a3d',
  'Teknologi': '#355a78',
  'Sains': '#3d6b54',
  'Sejarah': '#8c6239',
  'Filsafat': '#5b4b78',
  'Pendidikan': '#a6824c',
  'Lainnya': '#6b6558',
};

export function spineColor(category) {
  return CATEGORY_SPINE[category] || CATEGORY_SPINE['Lainnya'];
}