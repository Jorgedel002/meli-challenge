/// <reference types="cypress" />

describe('Search Flow E2E Tests', () => {
  beforeEach(() => {
    // Visitar la página principal antes de cada test
    cy.visit('/');
  });

  it('should display the home page correctly', () => {
    // Verificar que el logo está presente
    cy.get('.header__logo-img').should('be.visible');
    
    // Verificar que el input de búsqueda está presente
    cy.get('[data-cy="header-search-input"]').should('be.visible');

    cy.get('[data-cy="header-search-input"]').should('have.attr', 'placeholder', 'Nunca dejes de buscar');
    
    // Verificar que el botón de búsqueda está presente
    cy.get('[data-cy="header-search-button"]').should('be.visible');
  });

  it('should perform a successful search and display results', () => {
    const searchQuery = 'iphone';
    
    // Realizar búsqueda
    cy.get('[data-cy="header-search-input"]').type(searchQuery);
    cy.get('[data-cy="header-search-button"]').click();
    
    // Verificar que navegó a la página de resultados
    cy.url().should('include', '/items');
    cy.url().should('include', `search=${searchQuery}`);
    
    // Verificar que se muestran los breadcrumbs
    cy.get('.breadcrumbs').should('be.visible');
    
    // Verificar que se muestran productos
    cy.get('.product-card').should('have.length.greaterThan', 0);
    
    // Verificar estructura de las tarjetas de producto
    cy.get('.product-card').first().within(() => {
      cy.get('.product-card__image img').should('be.visible');
      cy.get('.product-card__title').should('be.visible');
      cy.get('.product-card__price').should('be.visible');
      cy.get('.product-card__condition').should('be.visible');
    });
  });

  it('should handle search with no results', () => {
    const searchQuery = 'productoquenoexiste123';
    
    // Realizar búsqueda que no devuelve resultados
    cy.get('[data-cy="header-search-input"]').type(searchQuery);
    cy.get('[data-cy="header-search-button"]').click();
    
    // Verificar que navegó a la página de resultados
    cy.url().should('include', '/items');
    cy.url().should('include', `search=${searchQuery}`);
    
    // Verificar mensaje de "no encontrado"
    cy.get('.product-list__empty').should('be.visible');
    cy.get('.product-list__empty h2').should('contain', 'No se encontraron productos');
  });

  it('should not search with empty query', () => {
    // Intentar buscar con query vacío
    cy.get('[data-cy="header-search-button"]').click();
    
    // Verificar que permanece en la página actual
    cy.url().should('eq', Cypress.config().baseUrl + '/');
  });

  it('should search from search results page', () => {
    // Realizar primera búsqueda
    cy.get('[data-cy="header-search-input"]').type('iphone');
    cy.get('[data-cy="header-search-button"]').click();
    
    // Esperar a que carguen los resultados
    cy.get('.product-card').should('have.length.greaterThan', 0);
    
    // Realizar nueva búsqueda desde la página de resultados
    cy.get('[data-cy="header-search-input"]').clear().type('macbook');
    cy.get('[data-cy="header-search-button"]').click();
    
    // Verificar que la URL se actualizó
    cy.url().should('include', 'search=macbook');
    
    // Verificar que se muestran nuevos resultados
    cy.get('.product-card').should('have.length.greaterThan', 0);
  });

  it('should maintain search query in input field', () => {
    const searchQuery = 'samsung';
    
    // Realizar búsqueda
    cy.get('[data-cy="header-search-input"]').type(searchQuery);
    cy.get('[data-cy="header-search-button"]').click();
    
    // Verificar que el input mantiene el valor de búsqueda
    cy.get('[data-cy="header-search-input"]').should('have.value', searchQuery);
  });

  it('should handle special characters in search', () => {
    const searchQuery = 'móvil & teléfono';
    
    // Realizar búsqueda con caracteres especiales
    cy.get('[data-cy="header-search-input"]').type(searchQuery);
    cy.get('[data-cy="header-search-button"]').click();
    
    // Verificar que la búsqueda se procesó correctamente
    cy.url().should('include', '/items');
    cy.url().should('include', 'search=');
  });

  it('should be responsive on mobile viewport', () => {
    // Cambiar a viewport móvil
    cy.viewport(375, 667);
    
    // Verificar que los elementos siguen siendo visibles y funcionales
    cy.get('.header__logo-img').should('be.visible');
    cy.get('[data-cy="header-search-input"]').should('be.visible');
    cy.get('[data-cy="header-search-button"]').should('be.visible');
    
    // Realizar búsqueda en móvil
    cy.get('[data-cy="header-search-input"]').type('test');
    cy.get('[data-cy="header-search-button"]').click();
    
    // Verificar que funciona correctamente
    cy.url().should('include', '/items');
  });
});