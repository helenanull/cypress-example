import login from '../selectors/login.css'
import header from '../selectors/header.css'

describe('Login', () => {
    // context is the same as describe
    context('unsuccessful', () => {
        it('can see error message when username/password incorrect', () => {
            // visit ('/login') -> will visit baseUrl + /login
            // baseUrl is set in config - cypress.json file
            cy.visit('/login')

            cy.get(login.emailField).type('random@test.com')
            cy.get(login.passwordField).type('random_pass')
            cy.get(login.signInButton).should('contain.text', 'Sign in').click()
            cy.get(login.errorMessages).should('be.visible')
                .and('contain', 'credentials invalid')
        })
    })

    context('successful', () => {
        beforeEach(() => {
            cy.register(false).then((response) => {
                cy.wrap(response.email).as('email')
            })

            cy.visit('/login')
        })

        it('can log in', function () {
            cy.get(login.emailField).type(this.email)

            cy.env(['password']).then(({ password }) => {
                cy.get(login.passwordField).type(password, { log: false })
            })

            cy.get(login.signInButton).click()
            cy.get(header.navbarLinks).should('be.visible')
                .and('have.length', 4)
                .and('contain', 'cy')
        })
    })
})
