import registration from '../selectors/register.css'
import header from '../selectors/header.css'

describe('Register', () => {
    beforeEach(() => {
        const random = `cy${Math.random().toString().slice(2, 8)}`
        cy.wrap(random).as('username')
        cy.wrap(`${random}@mailinator.com`).as('email')
        cy.visit('/register')
    })

    it('can register a new account', function () {
        cy.intercept('POST', '**/api/users').as('registerRequest')

        cy.get(registration.usernameField).type(this.username)
        cy.get(registration.emailField).type(this.email)
        cy.get(registration.passwordField).type('Cypress12')
        cy.get(registration.signUpButton).click()

        cy.wait('@registerRequest').then((xhr) => {
            // check request body
            expect(xhr.request.body.user.email).to.eq(this.email)
            expect(xhr.request.body.user.password).to.eq('Cypress12')
            expect(xhr.request.body.user.username).to.eq(this.username)

            // check response
            expect(xhr.response.statusCode).to.eq(201)
            expect(xhr.response.body.user.email).to.eq(this.email)
            expect(xhr.response.body.user.username).to.eq(this.username)
            expect(xhr.response.body.user.token).to.be.a('string')
                .and.not.be.empty
        })

        // verify successful authentication in UI
        cy.get(header.navbarLinks).should('be.visible')
            .and('have.length', 4)
            .and('contain', this.username)
    })
})
