# Quanto uma empresa precisa lucrar por mês para empatar com o CDB e pagar o trabalho do dono.
# Uso: py episodios/001-cdb-ou-negocio/calcular.py
import json
from pathlib import Path

aqui = Path(__file__).parent
p = json.loads((aqui / "premissas.json").read_text(encoding="utf-8"))


def br(n):
    return str(n).replace(".", ",")


inv = p["investimento"]
valor_hora = p["rendaMensal"] / (p["horasSemana"] * p["semanasPorMes"])


def cdb_mes(cdi):
    return inv * cdi * p["percentualCdi"] * (1 - p["irCdb"]) / 12


# linhas 1 a 10 são as premissas; as fórmulas apontam para a coluna B
linhas = [
    ["Investimento", br(inv)],
    ["CDI ao ano (fração)", br(p["cdi"])],
    ["CDI menor, hipótese para 2027", br(p["cdiMenor"])],
    ["Percentual do CDI pago pelo CDB", br(p["percentualCdi"])],
    ["IR do CDB (1 ano)", br(p["irCdb"])],
    ["Renda média do conta própria por mês", br(p["rendaMensal"])],
    ["Horas por semana (média conta própria)", br(p["horasSemana"])],
    ["Semanas por mês", br(p["semanasPorMes"])],
    ["Valor da hora", "=B6/(B7*B8)"],
    ["CDB líquido por mês", "=B1*B2*B4*(1-B5)/12"],
]


def secao(titulo, cabecalho):
    linhas.extend([[], [titulo], cabecalho])


secao("1. Lucro mensal para empatar (em 1 ano)",
      ["Cenário", "Horas por semana", "CDI", "CDB por mês", "Seu trabalho por mês", "Lucro para empatar"])
empate = []
for nome, horas, cdi, f_horas, f_cdi in [
    ("Base", p["horasSemana"], p["cdi"], "=$B$7", "=$B$2"),
    ("Taxa menor", p["horasSemana"], p["cdiMenor"], "=$B$7", "=$B$3"),
    ("Meio período", p["horasSemana"] / 2, p["cdi"], "=$B$7/2", "=$B$2"),
    ("Sem contar seu trabalho", 0, p["cdi"], "0", "=$B$2"),
]:
    n = len(linhas) + 1
    linhas.append([nome, f_horas, f_cdi, f"=$B$1*C{n}*$B$4*(1-$B$5)/12", f"=B{n}*$B$8*$B$9", f"=D{n}+E{n}"])
    trabalho = horas * p["semanasPorMes"] * valor_hora
    empate.append({"nome": nome, "horas": horas, "cdi": cdi, "cdbMes": round(cdb_mes(cdi), 2),
                   "trabalho": round(trabalho, 2), "lucroEmpate": round(cdb_mes(cdi) + trabalho, 2)})

secao("2. Lucro mensal para recuperar o investimento (com 45 h por semana)", ["Prazo em anos", "Lucro por mês"])
retorno = []
for anos in p["prazosAnos"]:
    n = len(linhas) + 1
    linhas.append([br(anos), f"=$B$6+$B$1/(A{n}*12)"])
    retorno.append({"anos": anos, "lucroMensal": round(p["rendaMensal"] + inv / (anos * 12), 2)})

secao("3. Saindo depois de 1 ano: lucro mensal para empatar (hipótese de recuperação)",
      ["Parte do investimento recuperada", "Lucro por mês"])
saida = []
for parte in p["recuperadoNaSaida"]:
    n = len(linhas) + 1
    linhas.append([br(parte), f"=$B$6+$B$10+$B$1*(1-A{n})/12"])
    saida.append({"recuperado": parte,
                  "lucroMensal": round(p["rendaMensal"] + cdb_mes(p["cdi"]) + inv * (1 - parte) / 12, 2)})

resultado = {"negocio": p["negocio"], "investimento": inv, "valorHora": round(valor_hora, 2),
             "empate": empate, "retorno": retorno, "saida": saida,
             "inflacaoMes": round(inv * p["ipca2027"] / 12, 2), "sobrevivencia5Anos": p["sobrevivencia5Anos"]}
(aqui / "resultado.json").write_text(json.dumps(resultado, ensure_ascii=False, indent=2), encoding="utf-8")
csv = "\n".join(";".join('"' + str(c).replace('"', '""') + '"' for c in linha) for linha in linhas)
(aqui / "planilha.csv").write_text(csv, encoding="utf-8-sig")
print(json.dumps(resultado, ensure_ascii=False))
