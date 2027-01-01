# Помощник для переименования скачанных MP3 в формат track_02.mp3, track_03.mp3...
import os

audio_dir = os.path.join(os.path.dirname(__file__), '..', 'audio')
files = [f for f in os.listdir(audio_dir) if f.lower().endswith('.mp3') and f != 'tap_sound.mp3']
for i, fname in enumerate(sorted(files), start=2):
    new_name = f'track_{i:02d}.mp3'
    print(f'{fname} -> {new_name}')
