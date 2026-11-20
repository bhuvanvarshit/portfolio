"""Record Tricky's lines as MP3 files with Microsoft's neural "Ana" voice (a cute, cartoon-style voice).

    pip install edge-tts
    node scripts/collect-voice-lines.mjs     # lists every line Tricky can say
    python scripts/make_voice.py             # records any missing ones (add --force to redo all)

Files go to public/assets/voice/<key>.mp3 and the list of recorded keys to src/data/voice-keys.json.
Re-run both commands whenever you change what Tricky says; only new lines are recorded.
Needs an internet connection (edge-tts calls Microsoft's online voice service).
"""
import asyncio, json, re, sys
from pathlib import Path
import edge_tts

ROOT = Path(__file__).resolve().parent.parent
LINES = json.loads((ROOT / 'scripts' / 'voice-lines.json').read_text(encoding='utf-8'))
OUT = ROOT / 'public' / 'assets' / 'voice'
VOICE, RATE, PITCH = 'en-US-AnaNeural', '+6%', '+6Hz'

# Say tech words the way a person would.
SAY = [
    (r'notifyListeners\(\)', 'notify listeners'), (r'ChangeNotifier', 'Change Notifier'),
    (r'FastAPI', 'Fast A P I'), (r'PostgreSQL', 'Postgres Q L'), (r'\bAPIs\b', 'A P Is'), (r'\bAPI\b', 'A P I'),
    (r'\bUI\b', 'U I'), (r'\bJSON\b', 'Jason'), (r'\bHTTP\b', 'H T T P'), (r'\bREST\b', 'rest'),
    (r'\bDart\b', 'Dart'), (r'\bACS\b', 'A C S'), (r'\bDMS\b', 'D M S'), (r'[“”]', '"'), (r'[‘’]', "'"),
]
def spoken(text):
    for pat, rep in SAY:
        text = re.sub(pat, rep, text)
    return text

async def record(sem, item):
    target = OUT / f"{item['key']}.mp3"
    if target.exists() and '--force' not in sys.argv:
        return True
    async with sem:
        for attempt in range(3):
            try:
                await edge_tts.Communicate(spoken(item['text']), VOICE, rate=RATE, pitch=PITCH).save(str(target))
                print('recorded', target.name, '-', item['text'][:60])
                return True
            except Exception as e:
                print('retry', attempt + 1, e)
                await asyncio.sleep(1.5)
    return False

async def main():
    OUT.mkdir(parents=True, exist_ok=True)
    sem = asyncio.Semaphore(4)
    ok = await asyncio.gather(*(record(sem, it) for it in LINES))
    keys = sorted(it['key'] for it, good in zip(LINES, ok) if good and (OUT / f"{it['key']}.mp3").exists())
    (ROOT / 'src' / 'data' / 'voice-keys.json').write_text(json.dumps(keys), encoding='utf-8')
    print(f'{len(keys)}/{len(LINES)} lines have audio')

asyncio.run(main())
