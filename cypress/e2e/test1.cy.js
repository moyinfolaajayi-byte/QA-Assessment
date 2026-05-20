/// <reference types="cypress"/>

it('SmartComply Academy', () => {
  cy.visit('https://academy.smartcomply.com/auth/login')

  cy.get('[name="email"]').type('moyinfolaajayi+11@gmail.com')

  cy.get('[name="password"]').type('Password123.', { parseSpecialCharSequences: false })

  cy.get('button[type="submit"]').click()
})