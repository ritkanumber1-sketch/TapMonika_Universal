# Автогенерация data/tracks.json из папки audio/
import json, os

audio_dir = os.path.join(os.path.dirname(__file__), '..', 'audio')
out_file = os.path.join(os.path.dirname(__file__), '..', 'data', 'tracks.json')
tracks = []
if os.path.exists(audio_dir):
    mp3s = sorted([f for f in os.listdir(audio_dir) if f.lower().endswith('.mp3')])
    for i, f in enumerate(mp3s, start=1):
        tracks.append({"id": f"track_{i:02d}", "title": os.path.splitext(f)[0], "file": f"audio/{f}"})
with open(out_file, 'w', encoding='utf-8') as fp:
    json.dump({"tracks": tracks}, fp, ensure_ascii=False, indent=2)
print(f"Обновлено треков: {len(tracks)}")
