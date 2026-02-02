// Mock data for demonstration
export const mockPhotos = [
  {
    id: 1,
    url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
    thumbnail: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400',
    title: {
      en: 'Mountain Sunrise',
      de: 'Sonnenaufgang in den Bergen',
      zh: '山间日出'
    },
    tags: {
      en: ['nature', 'mountains', 'sunrise', 'landscape'],
      de: ['Natur', 'Berge', 'Sonnenaufgang', 'Landschaft'],
      zh: ['自然', '山脉', '日出', '风景']
    },
    location: {
      name: 'Swiss Alps',
      lat: 46.8182,
      lng: 8.2275
    },
    uploadedBy: 'user@example.com',
    uploadedAt: '2024-01-15T08:30:00Z',
    privacy: 'public'
  },
  {
    id: 2,
    url: 'https://images.unsplash.com/photo-1477346611705-65d1883cee1e?w=800',
    thumbnail: 'https://images.unsplash.com/photo-1477346611705-65d1883cee1e?w=400',
    title: {
      en: 'Coastal Sunset',
      de: 'Küstensonnenuntergang',
      zh: '海岸日落'
    },
    tags: {
      en: ['ocean', 'sunset', 'beach', 'waves'],
      de: ['Meer', 'Sonnenuntergang', 'Strand', 'Wellen'],
      zh: ['海洋', '日落', '海滩', '波浪']
    },
    location: {
      name: 'Big Sur, California',
      lat: 36.2704,
      lng: -121.8081
    },
    uploadedBy: 'user2@example.com',
    uploadedAt: '2024-01-20T18:45:00Z',
    privacy: 'public'
  },
  {
    id: 3,
    url: 'https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?w=800',
    thumbnail: 'https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?w=400',
    title: {
      en: 'City Lights',
      de: 'Stadtlichter',
      zh: '城市之光'
    },
    tags: {
      en: ['city', 'night', 'architecture', 'urban'],
      de: ['Stadt', 'Nacht', 'Architektur', 'Urban'],
      zh: ['城市', '夜晚', '建筑', '都市']
    },
    location: {
      name: 'Tokyo, Japan',
      lat: 35.6762,
      lng: 139.6503
    },
    uploadedBy: 'user@example.com',
    uploadedAt: '2024-02-01T21:00:00Z',
    privacy: 'public'
  },
  {
    id: 4,
    url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800',
    thumbnail: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400',
    title: {
      en: 'Forest Path',
      de: 'Waldweg',
      zh: '森林小径'
    },
    tags: {
      en: ['forest', 'trees', 'path', 'nature'],
      de: ['Wald', 'Bäume', 'Pfad', 'Natur'],
      zh: ['森林', '树木', '小径', '自然']
    },
    location: {
      name: 'Black Forest, Germany',
      lat: 48.3,
      lng: 8.2
    },
    uploadedBy: 'user3@example.com',
    uploadedAt: '2024-02-10T14:20:00Z',
    privacy: 'limited'
  },
  {
    id: 5,
    url: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=800',
    thumbnail: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=400',
    title: {
      en: 'Desert Dunes',
      de: 'Wüstendünen',
      zh: '沙漠沙丘'
    },
    tags: {
      en: ['desert', 'sand', 'dunes', 'landscape'],
      de: ['Wüste', 'Sand', 'Dünen', 'Landschaft'],
      zh: ['沙漠', '沙子', '沙丘', '风景']
    },
    location: {
      name: 'Sahara Desert',
      lat: 25.0,
      lng: 0.0
    },
    uploadedBy: 'user2@example.com',
    uploadedAt: '2024-02-15T11:30:00Z',
    privacy: 'private'
  },
  {
    id: 6,
    url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800',
    thumbnail: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=400',
    title: {
      en: 'Mountain Lake',
      de: 'Bergsee',
      zh: '高山湖泊'
    },
    tags: {
      en: ['mountains', 'lake', 'reflection', 'alpine'],
      de: ['Berge', 'See', 'Spiegelung', 'Alpin'],
      zh: ['山脉', '湖泊', '倒影', '高山']
    },
    location: {
      name: 'Lake Louise, Canada',
      lat: 51.4254,
      lng: -116.1773
    },
    uploadedBy: 'user@example.com',
    uploadedAt: '2024-02-20T09:15:00Z',
    privacy: 'public'
  },
  {
    id: 7,
    url: 'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=800',
    thumbnail: 'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=400',
    title: {
      en: 'Cherry Blossoms',
      de: 'Kirschblüten',
      zh: '樱花'
    },
    tags: {
      en: ['flowers', 'spring', 'pink', 'nature'],
      de: ['Blumen', 'Frühling', 'Rosa', 'Natur'],
      zh: ['花朵', '春天', '粉色', '自然']
    },
    location: {
      name: 'Kyoto, Japan',
      lat: 35.0116,
      lng: 135.7681
    },
    uploadedBy: 'user3@example.com',
    uploadedAt: '2024-03-01T16:00:00Z',
    privacy: 'public'
  },
  {
    id: 8,
    url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
    thumbnail: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400',
    title: {
      en: 'Alpine Vista',
      de: 'Alpenblick',
      zh: '阿尔卑斯山景'
    },
    tags: {
      en: ['mountains', 'snow', 'peaks', 'wilderness'],
      de: ['Berge', 'Schnee', 'Gipfel', 'Wildnis'],
      zh: ['山脉', '雪', '山峰', '荒野']
    },
    location: {
      name: 'Matterhorn, Switzerland',
      lat: 45.9763,
      lng: 7.6586
    },
    uploadedBy: 'user@example.com',
    uploadedAt: '2024-03-05T10:30:00Z',
    privacy: 'public'
  }
];

export const currentUser = {
  email: 'user@example.com',
  name: 'Demo User'
};
