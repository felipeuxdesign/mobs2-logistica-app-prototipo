# C-140 · Os estados de sistema que não ganharam quadro ficam pro produto, com a regra escrita

Seção: Telas

## Contexto

Todas. A spec ou o wireframe dizia: (sem regra)

## Decisão

Os estados de sistema que não ganharam quadro ficam pro produto, com a regra escrita: localização só "durante o uso" (o mesmo aviso da M04-16, pedindo "sempre", senão o rastreamento para com a tela apagada); economia de energia ou bateria baixa (aviso na agenda e na rota, sem travar); câmera sem permissão (o aviso no lugar da câmera, com a ação dos ajustes); armazenamento cheio (aviso antes de abrir a câmera); notificações desligadas (aviso no Perfil: o alerta de área e o de fora da janela não chegam com o app fechado); versão mínima (o app desatualizado abre na tela de atualizar); sessão vencida nos 30 dias (volta pro login com o código e o usuário gravados)

## Por quê

O protótipo valida o fluxo; estes dependem do sistema do celular e de política do produto, e o molde já existe: o aviso que diz o que falta e a ação na barra (M04-16)

## Onde aparece

M04-16
