// 预定义的城市列表（包含经纬度坐标）
const cities = [
    { name: '北京', country: '中国', lat: 39.9042, lon: 116.4074 },
    { name: '上海', country: '中国', lat: 31.2304, lon: 121.4737 },
    { name: '广州', country: '中国', lat: 23.1291, lon: 113.2644 },
    { name: '深圳', country: '中国', lat: 22.5431, lon: 114.0579 },
    { name: '成都', country: '中国', lat: 30.6624, lon: 104.0633 },
    { name: '杭州', country: '中国', lat: 30.2741, lon: 120.1551 },
    { name: '西安', country: '中国', lat: 34.3416, lon: 108.9398 },
    { name: '南京', country: '中国', lat: 32.0603, lon: 118.7969 },
    { name: '东京', country: '日本', lat: 35.6762, lon: 139.6503 },
    { name: '首尔', country: '韩国', lat: 37.5665, lon: 126.9780 },
    { name: '新加坡', country: '新加坡', lat: 1.3521, lon: 103.8198 },
    { name: '曼谷', country: '泰国', lat: 13.7563, lon: 100.5018 },
    { name: '纽约', country: '美国', lat: 40.7128, lon: -74.0060 },
    { name: '伦敦', country: '英国', lat: 51.5074, lon: -0.1278 },
    { name: '巴黎', country: '法国', lat: 48.8566, lon: 2.3522 },
    { name: '悉尼', country: '澳大利亚', lat: -33.8688, lon: 151.2093 },
    { name: '莫斯科', country: '俄罗斯', lat: 55.7558, lon: 37.6173 },
    { name: '开罗', country: '埃及', lat: 30.0444, lon: 31.2357 },
    { name: '里约热内卢', country: '巴西', lat: -22.9068, lon: -43.1729 },
    { name: '孟买', country: '印度', lat: 19.0760, lon: 72.8777 }
];

// 天气代码对应的图标
const weatherIcons = {
    0: '☀️',   // 晴天
    1: '🌤️',   // 大部分晴天
    2: '⛅',   // 部分多云
    3: '☁️',   // 阴天
    45: '🌫️',  // 雾
    48: '🌫️',  // 沉积霜雾
    51: '🌦️',  // 小雨
    53: '🌦️',  // 中雨
    55: '🌦️',  // 大雨
    56: '🌨️',  // 冻雨
    57: '🌨️',  // 强冻雨
    61: '🌧️',  // 小雨
    63: '🌧️',  // 中雨
    65: '🌧️',  // 大雨
    66: '🌨️',  // 冻雨
    67: '🌨️',  // 强冻雨
    71: '❄️',  // 小雪
    73: '❄️',  // 中雪
    75: '❄️',  // 大雪
    77: '❄️',  // 雪粒
    80: '🌦️',  // 小雨
    81: '🌧️',  // 中雨
    82: '🌧️',  // 大雨
    85: '❄️',  // 小雪
    86: '❄️',  // 大雪
    95: '⛈️',  // 雷暴
    96: '⛈️',  // 带冰雹的雷暴
    99: '⛈️'   // 强雷暴带冰雹
};

// 天气代码对应的描述
const weatherDescriptions = {
    0: '晴天',
    1: '大部分晴天',
    2: '部分多云',
    3: '阴天',
    45: '雾',
    48: '沉积霜雾',
    51: '小雨',
    53: '中雨',
    55: '大雨',
    56: '冻雨',
    57: '强冻雨',
    61: '小雨',
    63: '中雨',
    65: '大雨',
    66: '冻雨',
    67: '强冻雨',
    71: '小雪',
    73: '中雪',
    75: '大雪',
    77: '雪粒',
    80: '小雨',
    81: '中雨',
    82: '大雨',
    85: '小雪',
    86: '大雪',
    95: '雷暴',
    96: '带冰雹的雷暴',
    99: '强雷暴带冰雹'
};

// 获取随机城市
function getRandomCity() {
    const randomIndex = Math.floor(Math.random() * cities.length);
    return cities[randomIndex];
}

// 获取天气图标
function getWeatherIcon(code) {
    return weatherIcons[code] || '☀️';
}

// 获取天气描述
function getWeatherDescription(code) {
    return weatherDescriptions[code] || '未知';
}

// 格式化时间
function formatTime(timeString) {
    const date = new Date(timeString);
    const hours = date.getHours();
    return `${hours.toString().padStart(2, '0')}:00`;
}

// 显示加载状态
function showLoading() {
    document.getElementById('loading').style.display = 'block';
    document.getElementById('weatherContent').style.display = 'none';
    document.getElementById('errorMessage').style.display = 'none';
}

// 显示天气内容
function showWeather() {
    document.getElementById('loading').style.display = 'none';
    document.getElementById('weatherContent').style.display = 'block';
    document.getElementById('errorMessage').style.display = 'none';
}

// 显示错误信息
function showError() {
    document.getElementById('loading').style.display = 'none';
    document.getElementById('weatherContent').style.display = 'none';
    document.getElementById('errorMessage').style.display = 'block';
}

// 更新天气信息
function updateWeatherUI(data, city) {
    const current = data.current;
    const hourly = data.hourly;

    // 更新位置信息
    document.getElementById('locationName').textContent = city.name;
    document.getElementById('locationDetails').textContent = `${city.country} (${city.lat.toFixed(2)}, ${city.lon.toFixed(2)})`;

    // 更新当前天气
    const weatherCode = current.weather_code;
    document.getElementById('temperature').textContent = Math.round(current.temperature_2m);
    document.getElementById('weatherIcon').textContent = getWeatherIcon(weatherCode);
    document.getElementById('weatherDescription').textContent = getWeatherDescription(weatherCode);

    // 更新详细信息
    document.getElementById('apparentTemp').textContent = `${Math.round(current.apparent_temperature)}°C`;
    document.getElementById('humidity').textContent = `${current.relative_humidity_2m}%`;
    document.getElementById('windspeed').textContent = `${current.wind_speed_10m} km/h`;
    document.getElementById('precipitation').textContent = `${current.precipitation_probability || 0}%`;

    // 更新24小时预报
    const hourlyList = document.getElementById('hourlyList');
    hourlyList.innerHTML = '';
    
    // 显示接下来24小时的预报（每3小时一个）
    for (let i = 0; i < 24 && i < hourly.time.length; i += 3) {
        const hourItem = document.createElement('div');
        hourItem.className = 'hourly-item';
        
        const time = formatTime(hourly.time[i]);
        const icon = getWeatherIcon(hourly.weather_code[i]);
        const temp = Math.round(hourly.temperature_2m[i]);
        
        hourItem.innerHTML = `
            <div class="time">${time}</div>
            <div class="icon">${icon}</div>
            <div class="temp">${temp}°C</div>
        `;
        
        hourlyList.appendChild(hourItem);
    }
}

// 从 Open-Meteo API 获取天气数据
async function fetchWeatherData(city) {
    const baseUrl = 'https://api.open-meteo.com/v1/forecast';
    const params = new URLSearchParams({
        latitude: city.lat,
        longitude: city.lon,
        current: 'temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m,precipitation_probability',
        hourly: 'temperature_2m,weather_code',
        timezone: 'auto',
        forecast_days: 1
    });

    try {
        const response = await fetch(`${baseUrl}?${params}`);
        if (!response.ok) {
            throw new Error('网络请求失败');
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('获取天气数据失败:', error);
        throw error;
    }
}

// 加载随机天气
async function loadRandomWeather() {
    showLoading();
    
    try {
        const city = getRandomCity();
        const weatherData = await fetchWeatherData(city);
        updateWeatherUI(weatherData, city);
        showWeather();
    } catch (error) {
        console.error('加载天气失败:', error);
        showError();
    }
}

// 页面加载时自动加载天气
window.addEventListener('DOMContentLoaded', () => {
    loadRandomWeather();
});

