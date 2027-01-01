import json, os

def main():
    base = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
    data_dir = os.path.join(base, 'data')
    ok = 0
    for fn in os.listdir(data_dir):
        if fn.endswith('.json'):
            with open(os.path.join(data_dir, fn), 'r', encoding='utf-8') as f:
                json.load(f)
            ok += 1
    print(f"Verified {ok} JSON files successfully.")

if __name__ == '__main__':
    main()
