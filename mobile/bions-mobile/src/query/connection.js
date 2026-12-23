/**
 * Apakah HP tersambung menurut kabar NetInfo. Tersambung belum berarti server menjawab; itu diketahui dari request.
 *
 * @param {{ isConnected: boolean|null, isInternetReachable?: boolean|null }} net
 * @param {boolean} needsInternet true bila servernya di internet, bukan di jaringan lokal.
 * @returns {boolean|null} null bila HP belum tahu.
 */
export function isConnected(net, needsInternet) {
  if (net.isConnected == null) return null;
  return net.isConnected && !(needsInternet && net.isInternetReachable === false);
}
