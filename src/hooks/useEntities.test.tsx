import { renderHook } from '@testing-library/react';
import { useEntities } from '@/hooks/useEntities';
import { useHassStore } from '@/stores/hass.store';

// Mock useHass
const defaultEntitiesMock = {
  'light.living_room': { state: 'on', attributes: {} },
  'switch.kitchen': { state: 'off', attributes: {} }
};
jest.mock('@/stores/hass.store');
const useHassMock = jest.mocked(useHassStore).mockReturnValue({
  entities: defaultEntitiesMock
})

describe('useEntities', () => {
  it('should return all entities if no ids provided', () => {
    // Arrange & Act
    const { result } = renderHook(() => useEntities());

    // Assert
    expect(result.current).toEqual(defaultEntitiesMock);
  });

  it('should filter entities if ids provided', () => {
    // Arrange
    const addedEntitiesMock = {
      'sensor.temp': { state: '20', attributes: {} }
    };

    useHassMock.mockReturnValueOnce({
      entities: {
        ...defaultEntitiesMock,
        ...addedEntitiesMock
      }
    });

    // Act
    const { result } = renderHook(() => useEntities(['light.living_room', 'sensor.temp']));

    // Assert
    expect(result.current).toEqual({
      'light.living_room': defaultEntitiesMock['light.living_room'],
      'sensor.temp': addedEntitiesMock['sensor.temp']
    });
    expect(result.current).not.toHaveProperty('switch.kitchen');
  });
});
