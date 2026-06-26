import useAuthStore from '@/stores/auth.store';
import { APP_NAME } from '@/utils/config';

describe('Auth Store', () => {
    it('should save and load auth data', async () => {
        const mockAuth = {
            data: {
                access_token: '123',
                expires_in: 100,
                refresh_token: 'abc',
                token_type: 'Bearer',
                hassUrl: 'http://localhost:8123',
                clientId: null,
                expires: 0,
            },
            hassUrl: 'http://localhost:8123',
            clientId: null,
            expires: 0,
            accessToken: '123',
            expired: false,
        };

        // Check if persist middleware is working by spying on localStorage
        const setItemTrace = jest.spyOn(Storage.prototype, 'setItem');

        // Save data
        useAuthStore.getState().saveAuthData(mockAuth as any);

        // Expect localStorage to be called with correct key
        expect(setItemTrace).toHaveBeenCalledWith(
            expect.stringContaining(`${APP_NAME}:auth`),
            expect.any(String)
        );

        // loadAuthData just returns the state in the current implementation
        // We can verify the state is updated
        const loaded = await useAuthStore.getState().loadAuthData();
        expect(loaded).toEqual(mockAuth);
    });
});
