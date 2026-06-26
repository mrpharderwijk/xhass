import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { AuthPage } from '@/components/layout/auth-page/auth-page';

// Mock StatusModal to avoid context issues
jest.mock('@/components/status-modal/status-modal', () => ({
    StatusModal: () => <div data-testid="status-modal" />,
}));

describe('Page Component', () => {
    it('should render children', () => {
        render(
            <AuthPage>
                <div data-testid="child-content">Child Content</div>
            </AuthPage>
        );

        expect(screen.getByTestId('child-content')).toBeInTheDocument();
    });

    it('should render status modal', () => {
        render(<AuthPage><div /></AuthPage>);
        expect(screen.getByTestId('status-modal')).toBeInTheDocument();
    });
});
