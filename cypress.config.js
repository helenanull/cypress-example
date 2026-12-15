const { defineConfig } = require('cypress')

module.exports = defineConfig({
    expose: {
        apiUrl: 'https://api.realworld.show/api'
    },
    env: {
        device: 'web',
        password: 'Cypress123'
    },
    retries: {
        runMode: 1,
        openMode: 0
    },
    viewportWidth: 1266,
    viewportHeight: 768,
    e2e: {
        baseUrl: 'https://demo.realworld.show',
        setupNodeEvents: function (on, config) {
            switch (config.env.device) {
                case 'mob':
                    config.viewportWidth = 360
                    config.viewportHeight = 780
                    break
                case 'web':
                    break
                default:
                    throw new Error('Unsupported device. Use mob or web.')
            }

            return config
        }
    }
})
