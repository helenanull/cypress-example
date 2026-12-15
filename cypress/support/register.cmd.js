Cypress.Commands.add('register', (authenticate = true) => {
    const apiUrl = Cypress.expose('apiUrl')
    const username = `cy${Math.random().toString().slice(2, 11)}`
    const email = `${username}@mailinator.com`

    return cy.env(['password'])
        .then(({ password }) => cy.request({
            url: `${apiUrl}/users`,
            method: 'POST',
            body: {
                user: {
                    username: username,
                    email: email,
                    password: password
                }
            },
            log: false
        }))
        .then((response) => {
            expect(response.status).to.eq(201)

            const token = response.body.user.token

            if (authenticate) {
                cy.visit('/', {
                    onBeforeLoad: function (win) {
                        win.localStorage.setItem('jwtToken', token)
                    }
                })
            }

            cy.log('**user created**')
            cy.log(`**email: ${email}**`)
        })
        .then(() => ({
            email: email,
            username: username
        }))
})
