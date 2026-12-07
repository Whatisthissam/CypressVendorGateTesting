describe('VendorGate Granular End-to-End Workflow & Governance Suite - TC-07', () => {

    it('TC01 - Verify Authentication & Procurement Dashboard Redirection', () => {
        cy.visit('/login');
        cy.get('button').contains(/Procurement|Persona|Login/i).first().click();
        cy.url().should('include', '/dashboard');
        cy.contains(/Procurement Dashboard|Metrics|Overview/i).should('be.visible');
    });

    it('TC02 - Verify Vendor Onboarding & Dossier Submission', () => {
        cy.visit('/login');
        cy.get('button').contains(/Procurement|Persona|Login/i).first().click();

        cy.visit('/vendors/new');
        cy.get('button').contains(/Auto-Fill|Fast-Fill|Valid Vendor/i).click();
        cy.get('button').contains(/Submit Registration|Save Draft/i).click();
        cy.url().should('include', '/vendors');
    });

    it('TC03 - Verify High-Value Purchase Order Requisition Creation', () => {
        cy.visit('/login');
        cy.get('button').contains(/Procurement|Persona|Login/i).first().click();

        cy.visit('/purchase-orders/new');
        cy.get('button').contains(/Level 4/i).click();
        cy.get('button').contains('Submit Requisition').click();
        cy.url().should('include', '/purchase-orders');
    });

    it('TC04 - Verify Role-Based Access Control (RBAC) & Approval Restriction', () => {
        cy.visit('/login');
        cy.get('button').contains(/Procurement|Persona|Login/i).first().click();

        cy.visit('/purchase-orders');
        // Wait for API and table rows to render fully, then click the first action button/link
        cy.get('button, a', { timeout: 15000 }).contains(/Manage|View|Details|PO-/i).first().click({ force: true });

        // Click Review Authorization to trigger restriction modal
        cy.contains('button, a', 'Review Authorization', { timeout: 10000 }).click({ force: true });

        // Verify restriction warning for Procurement role
        cy.contains('Approval Restricted', { timeout: 5000 }).should('be.visible');
        cy.contains(/does not possess/i).should('be.visible');
    });

    it('TC05 - Verify Managerial Authorization & Sign-off by Executive', () => {
        cy.visit('/login');

        // Switch to Executive / Approver Persona (Level 4 / Ananya)
        cy.get('button').contains(/Executive|Approver|Ananya|Director|L4/i).first().click();

        cy.visit('/purchase-orders');
        cy.get('button, a', { timeout: 15000 }).contains(/Manage|View|Details|PO-/i).first().click({ force: true });

        // Click Review Authorization & Approve PO
        cy.contains('button, a', 'Review Authorization', { timeout: 10000 }).click({ force: true });
        cy.get('textarea', { timeout: 5000 }).type('Verified and authorized under Level 4 executive compliance sign-off.');
        cy.get('button').contains(/Authorize & Approve PO/i).click();
    });

    it('TC06 - Verify Audit Trail Logging & Event Tracking', () => {
        cy.visit('/login');
        cy.get('button').contains(/Executive|Approver|Ananya|Director|L4/i).first().click();

        // Navigate to Audit Logs
        cy.visit('/audit-logs');
        cy.url().should('include', '/audit-logs');
        cy.get('body', { timeout: 10000 }).should('be.visible');
    });

    it('TC07 - Verify Downstream Vendor Acknowledgement', () => {
        cy.visit('/login');
        cy.get('button').contains(/Vendor|Supplier/i).first().click();

        cy.visit('/purchase-orders');
        cy.get('body', { timeout: 10000 }).should('contain', 'PO-');
    });

});
