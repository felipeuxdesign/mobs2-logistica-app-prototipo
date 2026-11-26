// A porta entre o palco e o app: o que no produto vem do sistema operacional (a hora, a posição, a cerca, a rede, o GPS,
// a área, a câmera) aqui vem do palco, como estado e eventos (PA-06). O app lê e escuta; só o palco e a simulação mandam.
// Nada aqui lê o relógio do computador: a hora é a do mock e anda só quando a simulação toca (PA-02).
import { useSyncExternalStore } from 'react';

function criarMundo() {
  let estado = {
    hora: 6 * 3600 + 30 * 60, // a hora do protótipo, em segundos desde a meia-noite de 17/09/2026
    tocando: false, // a simulação andando
    velocidade: 1, // quantos segundos do mock passam em um de verdade (PA-07, PA-25)
    ritmo: 'normal', // o ritmo de apresentação escolhido no palco: devagar, normal ou rapido (PA-25)
    rede: true,
    gps: true,
    naArea: false, // dentro da A-01
    gpsHora: null, // a última posição conhecida, quando o GPS some
    temaDoCelular: 'claro', // o tema do sistema, que o Automático da Aparência segue (PA-11): o do motorista é o claro
  };
  const ouvintesEstado = new Set();
  const ouvintesEvento = new Set();
  let tique = null;
  let ultimo = 0;
  const relogios = new Set(); // quem anda junto com a hora (a posição, os eventos agendados)

  const emitirEstado = () => ouvintesEstado.forEach((f) => f());
  const set = (parcial) => {
    estado = { ...estado, ...parcial };
    emitirEstado();
  };

  // o passo da simulação: a cada quadro do navegador, a hora anda pela velocidade
  const passo = (agora) => {
    if (!estado.tocando) return;
    const dt = Math.min(0.25, (agora - ultimo) / 1000);
    ultimo = agora;
    const antes = estado.hora;
    const depois = antes + dt * estado.velocidade;
    set({ hora: depois });
    relogios.forEach((f) => f(antes, depois));
    tique = requestAnimationFrame(passo);
  };

  return {
    get estado() {
      return estado;
    },
    assinar(f) {
      ouvintesEstado.add(f);
      return () => ouvintesEstado.delete(f);
    },
    // eventos do mundo: { tipo: 'cerca-uo' | 'cerca-parada' | 'chegou-longe' | 'rede' | 'gps' | 'area' ... }
    ouvir(f) {
      ouvintesEvento.add(f);
      return () => ouvintesEvento.delete(f);
    },
    emitir(evento) {
      ouvintesEvento.forEach((f) => f({ ...evento, hora: estado.hora }));
    },
    // quem precisa saber quando a hora passa de um ponto (a cerca, a A-01, a rede às 12:05)
    aoPassarDaHora(f) {
      relogios.add(f);
      return () => relogios.delete(f);
    },

    // o relógio
    definirHora(hora) {
      set({ hora });
    },
    // o fluxo leva o relógio pra hora do fato, nunca pra trás (PA-02)
    avancarPara(hora) {
      if (hora > estado.hora) {
        const antes = estado.hora;
        set({ hora });
        relogios.forEach((f) => f(antes, hora));
      }
    },
    tocar() {
      if (estado.tocando) return;
      set({ tocando: true });
      ultimo = performance.now();
      tique = requestAnimationFrame(passo);
    },
    pausar() {
      if (tique) cancelAnimationFrame(tique);
      tique = null;
      if (estado.tocando) set({ tocando: false });
    },
    // o ritmo da apresentação (PA-25): quantos segundos do mock passam em um segundo de verdade
    definirRitmo(v) {
      if (v > 0 && v !== estado.velocidade) set({ velocidade: v });
    },
    escolherRitmo(ritmo) {
      if (ritmo !== estado.ritmo) set({ ritmo });
    },

    // os interruptores do mundo
    definirRede(rede) {
      if (rede === estado.rede) return;
      set({ rede });
      this.emitir({ tipo: rede ? 'rede-volta' : 'rede-cai' });
    },
    definirGps(gps) {
      if (gps === estado.gps) return;
      set({ gps, gpsHora: gps ? null : estado.hora });
      this.emitir({ tipo: gps ? 'gps-volta' : 'gps-some' });
    },
    definirArea(naArea) {
      if (naArea === estado.naArea) return;
      set({ naArea });
      this.emitir({ tipo: naArea ? 'area-entra' : 'area-sai' });
    },
    // volta o mundo inteiro pro começo de uma referência (o ?ref=, a troca de caminho)
    reiniciar(parcial) {
      this.pausar();
      estado = { ...estado, velocidade: 1, rede: true, gps: true, naArea: false, gpsHora: null, ...parcial, tocando: false };
      emitirEstado();
    },
  };
}

export const mundo = criarMundo();

// o app lê o mundo por aqui (a hora, a rede, o GPS), como leria do sistema
export function useMundo(seletor = (e) => e) {
  return useSyncExternalStore(mundo.assinar, () => seletor(mundo.estado));
}
