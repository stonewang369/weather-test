# 随机天气展示网站

一个使用 Open-Meteo API 的天气展示网站，随机展示世界各地城市的天气情况。

## 功能特点

- 🌍 随机选择全球20个主要城市
- 🌤️ 实时天气数据展示
- 📊 详细的天气信息（温度、湿度、风速、降水概率等）
- 📈 24小时天气预报
- 🎨 现代化的响应式UI设计
- 🔄 一键切换随机城市

## 技术栈

- HTML5
- CSS3 (响应式设计)
- JavaScript (ES6+)
- Open-Meteo API

## 使用方法

1. 直接在浏览器中打开 `index.html` 文件
2. 页面会自动加载一个随机城市的天气信息
3. 点击"随机切换城市"按钮可以查看其他城市的天气

## API说明

本项目使用 [Open-Meteo API](https://open-meteo.com/) 获取天气数据，这是一个免费的天气API，无需注册或API密钥。

### API端点
- 基础URL: `https://api.open-meteo.com/v1/forecast`
- 参数: 经纬度坐标、时区等

## 包含的城市

网站包含以下20个城市的天气数据：
- 中国: 北京、上海、广州、深圳、成都、杭州、西安、南京
- 亚洲: 东京、首尔、新加坡、曼谷、孟买
- 欧洲: 伦敦、巴黎、莫斯科
- 美洲: 纽约、里约热内卢
- 其他: 悉尼、开罗

## 文件结构

```
weather-test/
├── index.html      # 主页面
├── style.css       # 样式文件
├── script.js       # JavaScript逻辑
└── README.md       # 项目说明
```

## 浏览器兼容性

支持所有现代浏览器（Chrome、Firefox、Safari、Edge等）

## 许可证

MIT License

