import json

data = json.load(open('public/audio/course3/timing.json', encoding='utf-8'))
print('voiceReady:', data.get('voiceReady'))
total = 0
for s in data['scenes']:
    tot = sum(s['lines'])
    total += tot
    print(f"{s['id']}: {len(s['lines'])} lines, {tot:.1f}s ({tot/60:.2f} mins)")

print(f"\nTotal: {total:.1f}s ({total/60:.2f} mins)")
