const defaultConfig = {
  main_title: "Кодирование звуковой и аудиоинформации",
  subtitle: "Основы цифровой обработки звука",
  background_color: "#667eea",
  secondary_color: "#764ba2",
  text_color: "#444444",
  card_color: "#667eea",
  accent_color: "#f8f9ff",
  font_family: "Segoe UI",
  font_size: 18
};

const config = window.elementSdk?.config || defaultConfig;

async function onConfigChange(config) {
  const mainTitle = document.getElementById('main-title');
  const subtitle = document.getElementById('subtitle');
  
  if (mainTitle) {
    mainTitle.textContent = config.main_title || defaultConfig.main_title;
  }
  if (subtitle) {
    subtitle.textContent = config.subtitle || defaultConfig.subtitle;
  }

  const customFont = config.font_family || defaultConfig.font_family;
  const baseFontStack = 'Tahoma, Geneva, Verdana, sans-serif';
  document.body.style.fontFamily = `${customFont}, ${baseFontStack}`;

  const baseSize = config.font_size || defaultConfig.font_size;
  document.querySelectorAll('h1').forEach(el => el.style.fontSize = `${baseSize * 2.67}px`);
  document.querySelectorAll('h2').forEach(el => el.style.fontSize = `${baseSize * 1.78}px`);
  document.querySelectorAll('.subtitle').forEach(el => el.style.fontSize = `${baseSize * 1.11}px`);
  document.querySelectorAll('.content-box h3').forEach(el => el.style.fontSize = `${baseSize * 1.33}px`);
  document.querySelectorAll('.content-box p, ul li').forEach(el => el.style.fontSize = `${baseSize}px`);
  document.querySelectorAll('.formula-box').forEach(el => el.style.fontSize = `${baseSize * 1.11}px`);
  document.querySelectorAll('.info-card h4').forEach(el => el.style.fontSize = `${baseSize * 1.22}px`);
  document.querySelectorAll('.info-card p').forEach(el => el.style.fontSize = `${baseSize * 0.89}px`);

  const bgColor = config.background_color || defaultConfig.background_color;
  const secondaryColor = config.secondary_color || defaultConfig.secondary_color;
  document.body.style.background = `linear-gradient(135deg, ${bgColor} 0%, ${secondaryColor} 100%)`;

  const textColor = config.text_color || defaultConfig.text_color;
  document.querySelectorAll('.content-box p, ul li').forEach(el => el.style.color = textColor);

  const cardColor = config.card_color || defaultConfig.card_color;
  document.querySelectorAll('h1').forEach(el => el.style.color = cardColor);
  document.querySelectorAll('.content-box').forEach(el => el.style.borderLeftColor = cardColor);
  document.querySelectorAll('.formula-box').forEach(el => el.style.borderColor = cardColor);

  document.querySelectorAll('h2').forEach(el => {
    el.style.color = secondaryColor;
    el.style.borderBottomColor = cardColor;
  });

  document.querySelectorAll('.content-box h3').forEach(el => el.style.color = secondaryColor);

  document.querySelectorAll('.info-card').forEach(el => {
    el.style.background = `linear-gradient(135deg, ${cardColor} 0%, ${secondaryColor} 100%)`;
  });

  document.querySelectorAll('.wave-bar').forEach(el => {
    el.style.background = `linear-gradient(to top, ${cardColor}, ${secondaryColor})`;
  });

  const accentColor = config.accent_color || defaultConfig.accent_color;
  document.querySelectorAll('.content-box').forEach(el => el.style.background = accentColor);
}

if (window.elementSdk) {
  window.elementSdk.init({
    defaultConfig,
    onConfigChange,
    mapToCapabilities: (config) => ({
      recolorables: [
        {
          get: () => config.background_color || defaultConfig.background_color,
          set: (value) => {
            config.background_color = value;
            window.elementSdk.setConfig({ background_color: value });
          }
        },
        {
          get: () => config.secondary_color || defaultConfig.secondary_color,
          set: (value) => {
            config.secondary_color = value;
            window.elementSdk.setConfig({ secondary_color: value });
          }
        },
        {
          get: () => config.text_color || defaultConfig.text_color,
          set: (value) => {
            config.text_color = value;
            window.elementSdk.setConfig({ text_color: value });
          }
        },
        {
          get: () => config.card_color || defaultConfig.card_color,
          set: (value) => {
            config.card_color = value;
            window.elementSdk.setConfig({ card_color: value });
          }
        },
        {
          get: () => config.accent_color || defaultConfig.accent_color,
          set: (value) => {
            config.accent_color = value;
            window.elementSdk.setConfig({ accent_color: value });
          }
        }
      ],
      borderables: [],
      fontEditable: {
        get: () => config.font_family || defaultConfig.font_family,
        set: (value) => {
          config.font_family = value;
          window.elementSdk.setConfig({ font_family: value });
        }
      },
      fontSizeable: {
        get: () => config.font_size || defaultConfig.font_size,
        set: (value) => {
          config.font_size = value;
          window.elementSdk.setConfig({ font_size: value });
        }
      }
    }),
    mapToEditPanelValues: (config) => new Map([
      ["main_title", config.main_title || defaultConfig.main_title],
      ["subtitle", config.subtitle || defaultConfig.subtitle]
    ])
  });

  onConfigChange(config);
}