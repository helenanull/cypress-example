Cypress.Commands.add('createArticle', () => {
    const apiUrl = Cypress.expose('apiUrl')
    const link = 'https://github.com/helenanull/cypress-example'
    const randomPostTitle = `My post title ${Math.random().toString().slice(2, 11)}`

    return cy.window()
        .then((win) => {
            const token = win.localStorage.getItem('jwtToken')
            expect(token, 'authentication token').to.be.a('string')
                .and.not.be.empty

            return token
        })
        .then(token => cy.request({
            url: `${apiUrl}/articles`,
            method: 'POST',
            headers: {
                authorization: `Token ${token}`
            },
            body: {
                article: {
                    title: randomPostTitle,
                    description: link,
                    body: `This article is created with Cypress. See code here: ${link}`,
                    tagList: ['cypress', 'simple', 'test-automation']
                }
            },
            log: false
        }))
        .then((response) => {
            expect(response.status).to.eq(201)

            return {
                slug: response.body.article.slug,
                title: response.body.article.title
            }
        })
})
