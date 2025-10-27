/// <reference types="cypress" />
// ***********************************************
// This example commands.ts shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************

// Comando personalizado para buscar productos
Cypress.Commands.add('searchProduct', (query: string) => {
  cy.get('[data-testid="search-input"]').clear().type(query);
  cy.get('[data-testid="search-button"]').click();
});

// Comando personalizado para verificar que la página de resultados cargó
Cypress.Commands.add('waitForSearchResults', () => {
  cy.get('[data-testid="product-list"]').should('be.visible');
  cy.get('.product-card').should('have.length.greaterThan', 0);
});

// Comando personalizado para hacer clic en un producto específico
Cypress.Commands.add('clickProduct', (productIndex: number = 0) => {
  cy.get('.product-card').eq(productIndex).click();
});

// Comando personalizado para verificar que la página de detalle cargó
Cypress.Commands.add('waitForProductDetail', () => {
  cy.get('[data-testid="product-detail"]').should('be.visible');
  cy.get('.product-detail__title').should('be.visible');
  cy.get('.product-detail__price').should('be.visible');
});

// Comando personalizado para navegar al home
Cypress.Commands.add('goHome', () => {
  cy.get('[data-testid="logo"]').click();
  cy.url().should('eq', Cypress.config().baseUrl + '/');
});

// Declaración de tipos para TypeScript
declare global {
  namespace Cypress {
    interface Chainable {
      searchProduct(query: string): Chainable<void>
      waitForSearchResults(): Chainable<void>
      clickProduct(productIndex?: number): Chainable<void>
      waitForProductDetail(): Chainable<void>
      goHome(): Chainable<void>
    }
  }
}