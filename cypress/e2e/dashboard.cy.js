describe('Dashboard de Produtos', () => {
    it('Deve carregar e exibir 20 produtos da API', () => {
        cy.visit('index.html'); 
        
        // 1. Verificação de Carregamento (API)
        // Espera-se que 20 cards de produtos tenham sido criados.
        cy.get('#listaProdutos .col').should('have.length.at.least', 20);

        // 2. Verificação de Conteúdo
        // O elemento que contém o título de um produto (H5) não deve estar vazio.
        cy.get('.card-title').first().should('not.be.empty');

        // 3. Verificação de Interação
        // Verifica se o titulo da loja na navbar está correto.
        cy.get('.navbar-brand').should('contain', 'QA Fake Store');
    });
});