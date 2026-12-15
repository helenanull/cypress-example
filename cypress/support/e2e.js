import './register.cmd'
import './article.cmd'

// Ignore uncaught exceptions from the external demo application
Cypress.on('uncaught:exception', () => false)
