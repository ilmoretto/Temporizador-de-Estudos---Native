/**
 * Formata segundos em formato MM:SS
 * @param {number} totalSegundos - Total de segundos para formatar
 * @returns {string} - Tempo formatado como MM:SS
 */
export function formatTime(totalSegundos) {
  const minutos = Math.floor(totalSegundos / 60);
  const segundos = totalSegundos % 60;
  return `${String(minutos).padStart(2, '0')}:${String(segundos).padStart(2, '0')}`;
}
