# C-136 · O mesmo padrão do alerta de área (D-15)

Seção: Telas

## Contexto

M08, M16-01, M12. A spec ou o wireframe dizia: Fora da janela: "por ativo, na torre e no app ao mesmo tempo" (spec); no wireframe, o cartão "Operação fora da janela" na pausa, com Registrar ocorrência e Retomar entregas

## Decisão

O mesmo padrão do alerta de área (D-15). Navegando, a faixa vermelha no lugar da de área, sem tomar a tela e sem detalhe pra abrir (M08-10). Na pausa, passada a tolerância, o tempo fica vermelho e o aviso diz desde quando (M16-05). Na chegada na UO, o cartão diz por quanto, e o alerta fecha com a duração (M12-06). Vermelho é alerta que a torre já recebeu; o âmbar fica pro que ainda dá pra corrigir (a tolerância correndo, M16-04). Justificar fica com a torre

## Por quê

A régua é uma só (a pausa que estoura a tolerância entra nela, spec), e o alerta de área já ensinou onde olhar. O fora da janela não tem área nem regra pra mostrar além da hora, que já está na faixa. Na pausa, a ação continua uma só (C-124)

## Onde aparece

M08-10 · M16-04 · M16-05 · M12-06
