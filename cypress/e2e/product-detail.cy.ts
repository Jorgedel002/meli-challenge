describe('Product Detail E2E Tests', () => {
  beforeEach(() => {
    // Visitar la página principal antes de cada test
    cy.visit('/');
  });

  it('should navigate to product detail from search results', () => {
    // Realizar búsqueda
    cy.get('[data-cy="header-search-input"]').type('iphone');
    cy.get('[data-cy="header-search-button"]').click();
    
    // Esperar a que carguen los resultados
    cy.get('[data-testid="product-card"]').should('have.length.greaterThan', 0);
    
    // Hacer clic en el primer producto
    cy.get('[data-testid="product-card"]').first().click();
    
    // Verificar que navegó a la página de detalle
    cy.url().should('include', '/items/');
    cy.url().should('include', '?search=iphone');
    
    // Verificar que la página de detalle cargó correctamente
    cy.get('.product-detail').should('be.visible');
    cy.get('.product-detail__title').should('be.visible');
    cy.get('.product-detail__price').should('be.visible');
  });

  it('should display complete product information', () => {
    // Realizar búsqueda primero para obtener un producto real
    cy.get('[data-cy="header-search-input"]').type('iphone');
    cy.get('[data-cy="header-search-button"]').click();
    
    // Esperar a que carguen los resultados y hacer clic en el primer producto
    cy.get('[data-testid="product-card"]').should('have.length.greaterThan', 0);
    cy.get('[data-testid="product-card"]').first().click();
    
    // Verificar elementos principales del detalle
    cy.get('.product-detail__title').should('be.visible');
    cy.get('.product-detail__price').should('be.visible');
    cy.get('.product-detail__condition').should('be.visible');
    cy.get('.product-detail__buy-button').should('be.visible');
    cy.get('.product-detail__description-title').should('be.visible');
    cy.get('.product-detail__description-text').should('be.visible');
    
    // Verificar que el botón de compra es clickeable
    cy.get('.product-detail__buy-button').should('contain', 'Comprar');
    cy.get('.product-detail__buy-button').should('not.be.disabled');
    
    // Verificar que la descripción tiene contenido
    cy.get('.product-detail__description-text').should('not.be.empty');
  });

  it('should display breadcrumbs with search context', () => {
    const searchQuery = 'samsung';
    
    // Realizar búsqueda y navegar a detalle
    cy.get('[data-cy="header-search-input"]').type(searchQuery);
    cy.get('[data-cy="header-search-button"]').click();
    cy.get('[data-testid="product-card"]').first().click();
    
    // Verificar breadcrumbs
    cy.get('.breadcrumbs').should('be.visible');
    cy.get('.breadcrumbs__item').should('have.length.greaterThan', 0);
  });

  it('should handle direct URL access to product detail', () => {
    // Primero obtener un producto real navegando normalmente
    cy.get('[data-cy="header-search-input"]').type('iphone');
    cy.get('[data-cy="header-search-button"]').click();
    
    // Hacer clic en el primer producto para navegar
    cy.get('[data-testid="product-card"]').first().click();
    
    // Obtener la URL actual que contiene el ID del producto
    cy.url().then((currentUrl) => {
      const url = new URL(currentUrl);
      const productId = url.pathname.split('/items/')[1];
      
      // Visitar directamente la URL del producto
      cy.visit(`/items/${productId}?search=iphone`);
      
      // Verificar que la página carga correctamente
      cy.get('.product-detail').should('be.visible');
      cy.get('.product-detail__title').should('be.visible');
      cy.get('.product-detail__price').should('be.visible');
      
      // Verificar que el breadcrumb está presente
      cy.get('.breadcrumbs').should('be.visible');
      
      // Verificar que el parámetro de búsqueda se mantiene en el header
      cy.get('[data-cy="header-search-input"]').should('have.value', 'iphone');
    });
  });

  it('should handle non-existent product ID', () => {
    // Intentar acceder a un producto que no existe
    cy.visit('/items/INVALID_ID', { failOnStatusCode: false });
    
    // Verificar manejo de error - usar la clase correcta del componente
    cy.get('.product-detail-page__error').should('be.visible');
    cy.get('.product-detail-page__error h2').should('contain', 'Error al cargar el producto');
  });

  it('should allow navigation back to search results', () => {
    const searchQuery = 'laptop';
    
    // Realizar búsqueda y navegar a detalle
    cy.get('[data-cy="header-search-input"]').type(searchQuery);
    cy.get('[data-cy="header-search-button"]').click();
    cy.get('[data-testid="product-card"]').first().click();
    
    // Verificar que estamos en la página de detalle
    cy.url().should('include', '/items/');
    
    // Navegar de vuelta usando el navegador
    cy.go('back');
    
    // Verificar que volvimos a los resultados de búsqueda
    cy.url().should('include', '/items');
    cy.url().should('include', `search=${searchQuery}`);
    cy.get('[data-testid="product-card"]').should('have.length.greaterThan', 0);
  });

  it('should allow new search from product detail page', () => {
    // Realizar búsqueda primero para obtener un producto real
    cy.get('[data-cy="header-search-input"]').type('iphone');
    cy.get('[data-cy="header-search-button"]').click();
    
    // Navegar a detalle del primer producto
    cy.get('[data-testid="product-card"]').first().click();
    
    // Simular nueva búsqueda desde la página de detalle navegando directamente
    cy.window().then((win) => {
      win.location.href = '/items?search=macbook';
    });
    
    // Verificar que navegó a nuevos resultados
    cy.url().should('include', '/items');
    cy.url().should('include', 'search=macbook');
    cy.get('[data-testid="product-card"]').should('have.length.greaterThan', 0);
  });

  it('should navigate to home when clicking logo', () => {
    // Realizar búsqueda primero para obtener un producto real
    cy.get('[data-cy="header-search-input"]').type('iphone');
    cy.get('[data-cy="header-search-button"]').click();
    
    // Navegar a detalle del primer producto
    cy.get('[data-testid="product-card"]').first().click();
    
    // Hacer clic en el logo
    cy.get('.header__logo-img').click();
    
    // Verificar que navegó al home
    cy.url().should('eq', Cypress.config().baseUrl + '/');
  });

  it('should display image gallery correctly', () => {
    // Realizar búsqueda primero para obtener un producto real
    cy.get('[data-cy="header-search-input"]').type('iphone');
    cy.get('[data-cy="header-search-button"]').click();
    
    // Navegar a detalle del primer producto
    cy.get('[data-testid="product-card"]').first().click();
    
    // Verificar que la galería de imágenes está presente
    cy.get('.image-gallery').should('be.visible');
    
    // Verificar que la imagen principal está visible (desktop)
    cy.get('.image-gallery__main-image').should('be.visible');
    
    // Verificar que la imagen principal tiene atributos correctos
    cy.get('.image-gallery__main-image').should('have.attr', 'src');
    cy.get('.image-gallery__main-image').should('have.attr', 'alt');
    
    // Verificar que los thumbnails están presentes (desktop)
    cy.get('.image-gallery__thumbnails').should('be.visible');
    cy.get('.image-gallery__thumbnail').should('have.length.greaterThan', 0);
  });

  it('should be responsive on mobile viewport', () => {
    // Cambiar a viewport móvil
    cy.viewport(375, 667);
    
    // Realizar búsqueda primero para obtener un producto real
    cy.get('[data-cy="header-search-input"]').type('iphone');
    cy.get('[data-cy="header-search-button"]').click();
    
    // Navegar a detalle del primer producto
    cy.get('[data-testid="product-card"]').first().click();
    
    // Verificar que los elementos siguen siendo visibles
    cy.get('.product-detail__title').should('be.visible');
    cy.get('.product-detail__price').should('be.visible');
    cy.get('.product-detail__buy-button').should('be.visible');
    cy.get('.image-gallery').should('be.visible');
    
    // Verificar que en móvil se muestra el carousel en lugar de thumbnails
    cy.get('.image-gallery--mobile').should('be.visible');
    cy.get('.image-gallery__carousel').should('be.visible');
    
  });
});