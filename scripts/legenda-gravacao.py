# Apara a gravação e cria a legenda a partir da transcrição dela.
# Uso: py scripts/legenda-gravacao.py <n> <id>   (imprime o início e a duração do corte)
import json, sys

n, ident = sys.argv[1], sys.argv[2]
pasta = 'episodios/001-cdb-ou-negocio/gravacao'
t = json.load(open(f'{pasta}/cap{n}-transcricao.json', encoding='utf-8'))
w = [x for x in t['words'] if x['type'] == 'word']
corte = max(w[0]['start'] - 0.3, 0)
duracao = round(w[-1]['end'] + 0.45 - corte, 2)
p = [{'texto': x['text'], 'inicio': round(x['start'] - corte, 3), 'fim': round(x['end'] - corte, 3)} for x in w]

# números falados por extenso viram algarismos na legenda
trocas = {'dois mil': '2 mil', 'trinta e cinco': '35', 'quatrocentos e setenta': '470',
          'cinco mil e setecentos': '5.700', 'sete mil e oitocentos': '7.800'}
for falado, escrito in trocas.items():
    s = falado.split()
    for i in range(len(p) - len(s), -1, -1):
        if [q['texto'].lower().strip('.,') for q in p[i:i + len(s)]] == s:
            fim = p[i + len(s) - 1]['texto']
            pontuacao = fim[len(fim.rstrip('.,')):]
            p[i:i + len(s)] = [{'texto': escrito + pontuacao, 'inicio': p[i]['inicio'], 'fim': p[i + len(s) - 1]['fim']}]

d = {'id': ident, 'texto': ' '.join(q['texto'] for q in p), 'audio': f'narracao/{ident}.mp3',
     'duracaoSegundos': duracao, 'palavras': p}
json.dump(d, open(f'public/narracao/{ident}.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=2)
print(round(corte, 2), duracao)
