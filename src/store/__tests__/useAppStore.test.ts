/* eslint-disable @typescript-eslint/no-require-imports -- jest mock */
import { useAppStore } from '../useAppStore';

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);

describe('useAppStore', () => {
  beforeEach(() => {
    useAppStore.setState({ analysisCount: 0, recordingQueue: [] });
  });

  it('incrementAnalysis increases count', () => {
    expect(useAppStore.getState().analysisCount).toBe(0);
    useAppStore.getState().incrementAnalysis();
    expect(useAppStore.getState().analysisCount).toBe(1);
    useAppStore.getState().incrementAnalysis();
    expect(useAppStore.getState().analysisCount).toBe(2);
  });

  it('removeQueueItem drops matching id', () => {
    useAppStore.getState().addToQueue({ uri: 'a', name: 'f', language: 'en' });
    const id = useAppStore.getState().recordingQueue[0].id;
    expect(useAppStore.getState().recordingQueue).toHaveLength(1);
    useAppStore.getState().removeQueueItem(id);
    expect(useAppStore.getState().recordingQueue).toHaveLength(0);
  });
});
