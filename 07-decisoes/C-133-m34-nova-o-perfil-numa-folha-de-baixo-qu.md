# C-133 · O Perfil numa folha de baixo que sobe do avatar, com véu

Seção: Telas

## Contexto

M04-03 (nova). A spec ou o wireframe dizia: O avatar da agenda (tela 08) só abre um aviso: "Perfil, jornada e sair ficam neste menu, o Waste usa BottomSheet aqui". A spec não tem a tela, e a regra do app era o tema seguir o do celular, sem escolha

## Decisão

O Perfil numa folha de baixo que sobe do avatar, com véu: a pessoa (20418 - Anderson Ribeiro, motorista, CNH D, Log Minas Transportes, CD Barreiro), a jornada de hoje (do login, sem a pausa, como o Tempo em rota da M13-02; contra a jornada máxima da linha do veículo em Parâmetros) e a pausa, a Aparência (Automático, Claro e Escuro, com o Automático seguindo o celular, o padrão) e o Sair, com confirmação. O Sair trava com a rota em andamento (encerrar, ou o Trocar motorista) e com registro no aparelho (espera a rede). Entra na fileira de Atividades com o número 34, sem renumerar

## Por quê

Revisão de 17/10: o motorista tem de poder trocar pro escuro, e o menu que o PM previu não existia. Automático por padrão é o mais seguro (nada muda sem a pessoa querer) e o escuro ajuda à noite. Sair com a rota aberta deixaria a viagem sem motorista; sair com registro no aparelho arriscaria perder o que não subiu (nada se perde sem rede)
