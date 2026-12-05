# Känslokortet

Socialt samspel åk 1–3 (Lgr22 SH.1-3.1.3). En scen med två barn, en fråga och tre kort;
barnet väljer det som hjälper och hör vad den andra känner.

Statisk app: `public/` serveras som den är. `python3 generate.py` samlar appens repliker,
`python3 mp3.py` spelar in nya (edge-tts, sv-SE-Sofie; de befintliga är inspelade med Malin, ElevenLabs, via Shipholm), `node verify.cjs` kontrollerar
data, rösttäckning och kodkrav. `python3 gor_ikon.py` ritar ikonerna.
