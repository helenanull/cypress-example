import profile from '../selectors/profile.css'

describe('Profile page', () => {
    beforeEach(() => {
        cy.register().then((response) => {
            // we need username to visit profile url
            cy.wrap(response.username).as('username')
        })
    })

    it('contains correct elements', function () {
        cy.visit(`/profile/${this.username}`)
        cy.get(profile.editProfileButton).should('be.visible')
            .and('have.attr', 'href', '/settings')
        cy.get(profile.userInfoArea).should('be.visible')
        cy.get(profile.myArticlesTab).should('be.visible')
            .and('have.css', 'color', 'rgb(55, 58, 60)')
        cy.get(profile.favouritedArticlesTab).should('be.visible')
    })

    it('can see created articles', function () {
        cy.createArticle()
        cy.visit(`/profile/${this.username}`)
        cy.get(profile.articles).should('be.visible')
            .and('have.length', 1)
            .and('contain', 'My post title')
    })

    it('can see favorited articles', function () {
        const apiUrl = Cypress.expose('apiUrl')

        // we already test adding favorite from UI in home spec
        // here we can use API to favourite an article and bypass UI
        cy.createArticle().then(({ slug }) => {
            cy.window().then((win) => {
                const token = win.localStorage.getItem('jwtToken')

                cy.request({
                    method: 'POST',
                    url: `${apiUrl}/articles/${slug}/favorite`,
                    headers: {
                        authorization: `Token ${token}`
                    },
                    log: false
                })
            })
        })

        cy.visit(`/profile/${this.username}`)
        cy.get(profile.favouritedArticlesTab).click()
        cy.get(profile.articles).should('be.visible')
            .and('have.length', 1)
            .and('contain', 'My post title')
    })

    it('can see favorited articles - mock response', function () {
        cy.intercept({
            method: 'GET',
            pathname: '/api/articles',
            query: {
                favorited: this.username
            }
        }, {
            fixture: 'favorited_list'
        }).as('favoritedArticles')

        cy.visit(`/profile/${this.username}`)
        cy.get(profile.favouritedArticlesTab).click()

        cy.wait('@favoritedArticles')

        cy.get(profile.articles).should('be.visible')
            .and('have.length', 1)
            .and('contain', 'My Cypress article')
    })
})
