from pathlib import Path
import re

path = Path('src/data/earrings.ts')
text = path.read_text(encoding='utf-8')

local_images = [
    '/assets/images/images(1).png',
    '/assets/images/images(2).png',
    '/assets/images/images(3).png',
    '/assets/images/images(4).png',
    '/assets/images/images(5).png',
    '/assets/images/images(6).png',
    '/assets/images/images(7).png',
    '/assets/images/images(8).png',
]

pattern = re.compile(r"'https://images\.pexels\.com[^']+'")
count = 0


def repl(match):
    global count
    img = local_images[count % len(local_images)]
    count += 1
    return f"'{img}'"

new_text = pattern.sub(repl, text)
path.write_text(new_text, encoding='utf-8')
print(f"Replaced {count} image URLs.")
