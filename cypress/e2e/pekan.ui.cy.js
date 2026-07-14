describe('OrangeHRM Login Feature', () => {

    beforeEach(() => {
        cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    });

    it('Login-001: Login dengan username dan password yang tepat', () => {
        cy.get('input[name="username"]').type('Admin');
        cy.get('input[name="password"]').type('admin123');
        cy.get('button[type="submit"]').click();
        cy.url().should('include', '/dashboard');
    });

    it('Login-002: Login dengan username dan password yang tidak tepat', () => {
        cy.get('input[name="username"]').type('Admin');
        cy.get('input[name="password"]').type('admin122');
        cy.get('button[type="submit"]').click();
        cy.get('.oxd-alert-content-text').should('contain', 'Invalid credentials');
    });

    it('Login-003: Login dengan password yang tidak tepat', () => {
        cy.get('input[name="username"]').type('Admin');
        cy.get('input[name="password"]').type('admin124');
        cy.get('button[type="submit"]').click();
        cy.get('.oxd-alert-content-text').should('contain', 'Invalid credentials');
    });

    it('Login-004: Forgot Password dan membatalkannya', () => {
        cy.contains('Forgot your password?').click();
        cy.get('input[name="username"]').type('Admin');
        cy.contains('Cancel').click();
        cy.url().should('include', '/login');
    });

    it('Login-005: Forgot Password tanpa input username', () => {
        cy.contains('Forgot your password?').click();
        cy.get('button[type="submit"]').click();
        cy.get('.oxd-input-field-error-message').should('contain', 'Required');
    });

    it('Login-006: Login tanpa mengisi username', () => {
        cy.get('input[name="password"]').type('admin123');
        cy.get('button[type="submit"]').click();
        cy.get('.oxd-input-field-error-message').should('contain', 'Required');
    });

    it('Login-007: Keluar dari akun (Logout)', () => {
        cy.get('input[name="username"]').type('Admin');
        cy.get('input[name="password"]').type('admin123');
        cy.get('button[type="submit"]').click();
        cy.get('.oxd-userdropdown-name').click();
        cy.contains('Logout').click();
        cy.url().should('include', '/login');
    });

    it('Login-008: Login dengan username yang tidak tepat', () => {
        cy.get('input[name="username"]').type('Admin1');
        cy.get('input[name="password"]').type('admin123');
        cy.get('button[type="submit"]').click();
        cy.get('.oxd-alert-content-text').should('contain', 'Invalid credentials');
    });

    it('Login-009: Login tanpa mengisi username dan password', () => {
        cy.get('button[type="submit"]').click();
        cy.get('.oxd-input-field-error-message').should('have.length', 2);
    });

    it('Login-010: Login tanpa mengisi password', () => {
        cy.get('input[name="username"]').type('Admin');
        cy.get('button[type="submit"]').click();
        cy.get('.oxd-input-field-error-message').should('contain', 'Required');
    });

    it('Login-011: Change Password tanpa mengisi field', () => {
        cy.get('input[name="username"]').type('Admin');
        cy.get('input[name="password"]').type('admin123');
        cy.get('button[type="submit"]').click();
        cy.get('.oxd-userdropdown-name').click();
        cy.contains('Change Password').click();
        cy.get('button[type="submit"]').click();
        cy.get('.oxd-input-field-error-message').should('be.visible');
    });

    it('Login-012: Change Password dengan konfirmasi salah', () => {
        cy.get('input[name="username"]').type('Admin');
        cy.get('input[name="password"]').type('admin123');
        cy.get('button[type="submit"]').click();
        cy.get('.oxd-userdropdown-name').click();
        cy.contains('Change Password').click();
        cy.get('input[type="password"]').eq(0).type('admin123');
        cy.get('input[type="password"]').eq(1).type('newPass123');
        cy.get('input[type="password"]').eq(2).type('wrongMatch');
        cy.get('.oxd-input-field-error-message').should('contain', 'Passwords do not match');
    });
});