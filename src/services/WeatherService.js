const API_CONFIG = {
  key: 'ed9b5fb6f9e7241ef08cd5ab82b9a61d',
  baseUrl: 'https://api.openweathermap.org/data/2.5/weather',
  cacheTimeout: 10 * 60 * 1000,
};

const weatherCache = new Map();

const cacheUtils = {
  get: (city) => {
    const cacheKey = city.toLowerCase();
    const cached = weatherCache.get(cacheKey);
    
    if (cached && Date.now() - cached.timestamp < API_CONFIG.cacheTimeout) {
      return cached.data;
    }
    
    if (cached) {
      weatherCache.delete(cacheKey);
    }
    
    return null;
  },

  set: (city, data) => {
    const cacheKey = city.toLowerCase();
    weatherCache.set(cacheKey, {
      data,
      timestamp: Date.now()
    });
  },

  clear: () => weatherCache.clear(),
  
  size: () => weatherCache.size
};

const handleApiError = (response) => {
  const errorMessages = {
    404: 'Місто не знайдено. Перевірте правильність назви.',
    401: 'Невірний API ключ. Перевірте налаштування.',
    429: 'Перевищено ліміт запитів. Спробуйте пізніше.',
    500: 'Помилка сервера. Спробуйте пізніше.'
  };

  return errorMessages[response.status] || 'Помилка при отриманні даних погоди.';
};

export const getWeather = async (city) => {
  const cachedData = cacheUtils.get(city);
  if (cachedData) {
    console.log('Використовуємо кешовані дані для:', city);
    return cachedData;
  }

  try {
    const url = `${API_CONFIG.baseUrl}?q=${encodeURIComponent(city)}&appid=${API_CONFIG.key}&units=metric&lang=uk`;
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(handleApiError(response));
    }

    const data = await response.json();
    cacheUtils.set(city, data);
    
    return data;
  } catch (error) {
    if (error.name === 'TypeError' && error.message.includes('fetch')) {
      throw new Error('Помилка мережі. Перевірте підключення до інтернету.');
    }
    throw error;
  }
};

export const weatherUtils = {
  clearCache: cacheUtils.clear,
  getCacheSize: cacheUtils.size
};

export default { getWeather, ...weatherUtils };
