// Grobe Platzhalter-Logik für das Punktesystem
export function calculateScore(guess, target) {
  let points = 0;
  if (guess.country === target.country) points += 100;
  if (guess.artist === target.artist) points += 100;
  // TODO: Zeitliche Distanz & Regionen-Nähe berechnen
  return points;
}
