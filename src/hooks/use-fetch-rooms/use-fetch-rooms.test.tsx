import { renderHook, waitFor } from '@testing-library/react';
import { useFetchRooms } from '@/hooks/use-fetch-rooms/use-fetch-rooms';
import { useHassStore } from '@/stores/hass.store';

const defaultHassStoreMock = {
    connection: null
};
jest.mock('@/stores/hass.store');
const useHassStoreMock = jest.mocked(useHassStore).mockReturnValue(defaultHassStoreMock);

describe('useFetchRooms', () => {
    it('should fetch and return rooms', async () => {
        // Arrange
        const mockRooms = [
            { area_id: 'living_room', name: 'Living Room', picture: null },
            { area_id: 'kitchen', name: 'Kitchen', picture: null }
        ];

        const mockSendMessagePromise = jest.fn().mockResolvedValue(mockRooms);
        const mockConnection = {
            sendMessagePromise: mockSendMessagePromise
        };

        useHassStoreMock.mockReturnValueOnce({
            ...defaultHassStoreMock,
            connection: mockConnection
        });

        const { result } = renderHook(() => useFetchRooms());

        // Initially empty
        expect(useHassStoreMock).toHaveBeenCalledTimes(1);

        expect(result.current).toEqual([]);

        // Wait for update
        await waitFor(() => {
            expect(result.current).toEqual(mockRooms);
        });

        expect(mockSendMessagePromise).toHaveBeenCalledWith({
            type: 'config/area_registry/list'
        });
    });

    it('should return empty if no connection', () => {
        // Arrange & Act
        const { result } = renderHook(() => useFetchRooms());

        // Assert
        expect(result.current).toEqual([]);
    });
});
