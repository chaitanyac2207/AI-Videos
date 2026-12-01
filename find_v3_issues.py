import json, re

with open('src/AICourseV3/script.te.json', 'r', encoding='utf-8') as f:
    scenes = json.load(f)

# Regex for emojis (including supplementary characters, pictographs, symbols)
emoji_pattern = re.compile(
    r"[\U00010000-\U0010ffff"
    r"\u2600-\u26ff"
    r"\u2700-\u27bf"
    r"\u2300-\u23ff"
    r"\u2b50\u2b55\u231a\u231b\u25aa\u25ab\u25fe\u25fd"
    r"]",
    flags=re.UNICODE
)

print(f"Total scenes in Video 3: {len(scenes)}")
found_emojis = []
for s_idx, s in enumerate(scenes):
    for l_idx, line in enumerate(s['lines']):
        emojis = emoji_pattern.findall(line)
        if emojis:
            found_emojis.append((s['id'], l_idx, emojis, line))
            print(f"Scene {s['id']} Line {l_idx:02d}: Emojis {emojis}")
            print(f"   Text: {line}")

if not found_emojis:
    print("No Unicode emojis found via emoji_pattern. Searching for ascii smileys like :), :*, :D, etc...")
    ascii_smileys = re.compile(r"[:;=8][\-o\*\']?[\)\]\(\[dDpP/\:\}\{@\|\*]")
    for s_idx, s in enumerate(scenes):
        for l_idx, line in enumerate(s['lines']):
            m = ascii_smileys.findall(line)
            if m:
                print(f"ASCII smiley in Scene {s['id']} Line {l_idx:02d}: {m} -> {line}")
