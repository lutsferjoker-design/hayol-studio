import whisper

model = whisper.load_model('base')
result = model.transcribe(r'c:\Users\lutsf\Downloads\ElevenLabs_2026-10-31T13_03_27_Adam - Engaging, Friendly and Bright_pvc_sp95_s75_sb75_v3.mp3')

print("\n" + "="*50)
print("SPOKEN TEXT:")
print("="*50)
print(result['text'].strip())
print("="*50)
print("SEGMENTS & TIMINGS:")
for seg in result['segments']:
    print(f"[{seg['start']:5.2f}s -> {seg['end']:5.2f}s] {seg['text']}")
print("="*50)

