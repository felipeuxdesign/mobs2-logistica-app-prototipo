// o tema do aparelho: a Aparência do Perfil (PA-11). O Automático segue o tema do celular, que no protótipo vem do
// mundo (mundo.js, temaDoCelular): o celular do motorista prefere o claro, então o app abre no claro com o Automático
// marcado (mesma entrada, mesma saída). Claro e Escuro valem seja qual for o do celular.
export const temaDe = (aparencia, temaDoCelular = 'claro') => (aparencia === 'escuro' || aparencia === 'claro' ? aparencia : temaDoCelular);
