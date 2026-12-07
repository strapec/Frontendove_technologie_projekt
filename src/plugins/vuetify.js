import 'vuetify/styles'
import '@mdi/font/css/materialdesignicons.css'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'

export default createVuetify({
  components,
  directives,
  theme: {
    defaultTheme: 'aquaLight',
    themes: {
      aquaLight: {
        dark: false,
        colors: {
          primary: '#0288D1',
          secondary: '#26A69A',
          accent: '#00BCD4',
          background: '#F1F8FB',
          surface: '#FFFFFF',
        },
      },
      aquaDark: {
        dark: true,
        colors: {
          primary: '#4FC3F7',
          secondary: '#4DB6AC',
          accent: '#26C6DA',
          background: '#0B1D2A',
          surface: '#12293A',
        },
      },
    },
  },
})
