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

            const user = response.body.user

            expect(user.username).to.eq(username)
            expect(user.email).to.eq(email)
            expect(user.token).to.be.a('string')
                .and.not.be.empty

            if (authenticate) {
                cy.visit('/', {
                    onBeforeLoad: function (win) {
                        win.localStorage.setItem('jwtToken', user.token)
                    }
                })
            }

            cy.log(`User created: ${email}`)
        })
        .then(() => ({
            email: email,
            username: username
        }))
})
