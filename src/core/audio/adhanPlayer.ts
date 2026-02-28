import { Audio, InterruptionModeAndroid, InterruptionModeIOS } from 'expo-av';

type PlaybackInstance = Audio.Sound | null;

let playbackInstance: PlaybackInstance = null;
let currentSource: string | number | null = null;

// Audio modunu yapılandır
export const configureAdhanAudioAsync = async () => {
  await Audio.setAudioModeAsync({
    allowsRecordingIOS: false,
    staysActiveInBackground: true,
    playsInSilentModeIOS: true,
    interruptionModeIOS: InterruptionModeIOS.MixWithOthers,
    shouldDuckAndroid: false,
    interruptionModeAndroid: InterruptionModeAndroid.DoNotMix,
    playThroughEarpieceAndroid: false,
  });
};

// Ses dosyasını yükle
export const loadAdhanAsync = async (uri: string | number) => {
  const sourceKey = typeof uri === 'number' ? `local_${uri}` : uri;
  
  // Aynı dosya zaten yüklüyse, mevcut instance'ı döndür
  if (currentSource === sourceKey && playbackInstance) {
    const status = await playbackInstance.getStatusAsync();
    if (status.isLoaded) {
      return playbackInstance;
    }
  }

  // Önceki instance'ı temizle
  if (playbackInstance) {
    try {
      await playbackInstance.unloadAsync();
    } catch (error) {
      // Hata yoksay - zaten temizlenmiş olabilir
    }
    playbackInstance = null;
    currentSource = null;
  }

  // Audio modunu yapılandır
  await configureAdhanAudioAsync();

  // Ses kaynağını hazırla
  const source: number | { uri: string } = typeof uri === 'number' ? uri : { uri };
  
  console.log('[adhanPlayer] Loading:', typeof uri === 'number' ? 'local file' : uri);

  try {
    // Ses dosyasını yükle
    const { sound } = await Audio.Sound.createAsync(
      source,
      {
        shouldPlay: false,
        isLooping: false,
        volume: 1.0,
      }
    );

    playbackInstance = sound;
    currentSource = sourceKey;
    console.log('[adhanPlayer] ✅ Loaded successfully');
    return sound;
  } catch (error) {
    console.error('[adhanPlayer] ❌ Load failed:', error);
    playbackInstance = null;
    currentSource = null;
    throw error;
  }
};

// Ses dosyasının yüklü olduğundan emin ol
export const ensureAdhanLoaded = async (uri: string | number) => {
  return loadAdhanAsync(uri);
};

// Ezanı çal
export const playAdhanAsync = async () => {
  if (!playbackInstance) {
    throw new Error('Ses dosyası yüklenmemiş');
  }

  try {
    const status = await playbackInstance.getStatusAsync();
    
    if (!status.isLoaded) {
      throw new Error('Ses dosyası yüklenmemiş');
    }

    // Eğer zaten çalıyorsa, durdur ve başa al
    if (status.isPlaying) {
      await playbackInstance.stopAsync();
      await playbackInstance.setPositionAsync(0);
    }

    // Çal
    await playbackInstance.playAsync();
    console.log('[adhanPlayer] ✅ Playing');
  } catch (error) {
    console.error('[adhanPlayer] ❌ Play failed:', error);
    throw error;
  }
};

// Ezanı durdur
export const stopAdhanAsync = async () => {
  if (!playbackInstance) {
    return;
  }

  try {
    const status = await playbackInstance.getStatusAsync();
    if (status.isLoaded && status.isPlaying) {
      await playbackInstance.stopAsync();
      await playbackInstance.setPositionAsync(0);
    }
  } catch (error) {
    // Hata yoksay
  }
};

// Ses dosyasını boşalt
export const unloadAdhanAsync = async () => {
  if (!playbackInstance) {
    return;
  }

  try {
    await playbackInstance.unloadAsync();
  } catch (error) {
    // Hata yoksay
  }
  
  playbackInstance = null;
  currentSource = null;
};
