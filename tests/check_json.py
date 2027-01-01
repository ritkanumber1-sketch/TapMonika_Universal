import json, os

data_dir = os.path.join(os.path.dirname(__file__), '..', 'data')
for name in sorted(os.listdir(data_dir)):
    if name.endswith('.json'):
        path = os.path.join(data_dir, name)
        with open(path, 'r', encoding='utf-8') as f:
            json.load(f)
        print('OK:', name)
