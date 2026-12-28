/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/renderer/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        pingfang: ['"PingFang SC"', 'sans-serif']
      },
      colors: {
        'Global-Colors-Navy': {
          400: '#5050FA'
        },
        'basic-light': {
          0: '#FFFFFF',
          1: '#F7F9FC',
          2: '#EDF1F7',
          3: '#E4E9F2',
          4: '#C5CEE0',
          5: '#8F9BB3',
          6: '#2E3A59',
          7: '#222B45',
          8: '#192038',
          9: '#151A30',
          10: '#101426'
        },
        primary: {
          DEFAULT: '#5050FA',
          hover: '#3838F8'
        },
        success: {
          1: '#E5FFF3',
          5: '#00C87F'
        },
        ai: {
          DEFAULT: 'linear-gradient(225deg, #7D41FF 0%, #5E51FF 100%)'
        }
      },
      // rem 单位间距（用于响应式缩放）
      spacing: {
        '0.5r': '0.125rem', // 2px
        '1r': '0.25rem', // 4px
        '2r': '0.5rem', // 8px
        '3r': '0.75rem', // 12px
        '4r': '1rem', // 16px
        '5r': '1.25rem', // 20px
        '6r': '1.5rem', // 24px
        '8r': '2rem', // 32px
        '10r': '2.5rem', // 40px
        '12r': '3rem', // 48px
        '16r': '4rem', // 64px
        '20r': '5rem', // 80px
        '25r': '6.25rem', // 100px
        '50r': '12.5rem', // 200px
        '100r': '25rem' // 400px
      },
      // rem 单位字体大小
      fontSize: {
        'xs-r': ['0.75rem', { lineHeight: '1rem' }], // 12px
        'sm-r': ['0.875rem', { lineHeight: '1.25rem' }], // 14px
        'base-r': ['1rem', { lineHeight: '1.5rem' }], // 16px
        'lg-r': ['1.125rem', { lineHeight: '1.75rem' }], // 18px
        'xl-r': ['1.25rem', { lineHeight: '1.75rem' }], // 20px
        '2xl-r': ['1.5rem', { lineHeight: '2rem' }], // 24px
        '3xl-r': ['1.625rem', { lineHeight: '2rem' }], // 26px
        '4xl-r': ['1.875rem', { lineHeight: '2.25rem' }] // 30px
      },
      boxShadow: {
        card: '0px 4px 20px 0px rgba(0, 0, 0, 0.06)',
        button: '0px 0px 0px 2px rgba(217, 217, 218, 0.25)',
        'ai-button':
          '0px 4px 8px 0px rgba(0, 0, 0, 0.1), inset 0px 1px 0px 0px rgba(255, 255, 255, 0.05)'
      },
      borderRadius: {
        6: '6px',
        8: '8px',
        10: '10px',
        12: '12px',
        16: '16px',
        20: '20px',
        // rem 单位圆角
        'sm-r': '0.25rem', // 4px
        'md-r': '0.5rem', // 8px
        'lg-r': '0.75rem', // 12px
        'xl-r': '1rem' // 16px
      },
      // rem 单位宽高
      width: {
        '25r': '6.25rem', // 100px
        '50r': '12.5rem', // 200px
        '75r': '18.75rem', // 300px
        '100r': '25rem' // 400px
      },
      height: {
        '10r': '2.5rem', // 40px
        '12r': '3rem' // 48px
      },
      minWidth: {
        '25r': '6.25rem', // 100px
        '50r': '12.5rem' // 200px
      },
      maxWidth: {
        '100r': '25rem', // 400px
        '150r': '37.5rem' // 600px
      }
    }
  },
  plugins: [],
  safelist: ['draggable']
}
