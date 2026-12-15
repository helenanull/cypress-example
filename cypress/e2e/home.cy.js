import home from '../selectors/home.css'

describe('Home page', () => {
    it('contains correct elements when logged out', () => {
        cy.visit('')
        cy.get(home.feedToggleButtons).should('be.visible')
            .and('have.length', 2)
            .and('contain', 'Global Feed')
            .and('have.css', 'color', 'rgb(55, 58, 60)')
        cy.get(home.articles).should('be.visible')
            .and('have.length.at.least', 2)
        cy.get(home.sidebar).should('be.visible')
        cy.get(home.sidebarTags).should('be.visible')
            .and('have.length.at.least', 3)
    })

    it('contains correct elements when logged in', () => {
        const apiUrl = Cypress.expose('apiUrl')

        // mock my feed data
        cy.intercept(`${apiUrl}/articles/feed?limit=10*`, {
            fixture: 'my_feed'
        })
        cy.register()
        cy.visit('')
        cy.get(home.feedToggleButtons).should('be.visible')
            .and('have.length', 3)
        cy.get(home.articles).should('be.visible')
            .and('have.length', 1)
        cy.get(home.sidebarTags).should('be.visible')
            .and('have.length.at.least', 3)
    })

    it('can see popular tags', () => {
        cy.intercept('GET', '**/api/tags').as('tagRequest')

        cy.visit('/')

        cy.get(home.sidebar).should('be.visible')
            .and('contain', 'Popular Tags')

        cy.wait('@tagRequest').then((xhr) => {
            expect(xhr.response.statusCode).to.eq(200)
            expect(xhr.response.body.tags).to.be.an('array')
                .and.not.be.empty

            cy.get(home.sidebarTags).should('be.visible')
                .and('have.length', xhr.response.body.tags.length)
        })
    })
})
