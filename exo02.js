function convertirEnSecondes(heures, minutes) {
	let d = new Date();
	let hours = d.getHours() * 3600 + d;
	let minute = d.getMinutes() * 60 + d;

	let total = hours + minute;

	return total;
}

console.log(convertirEnSecondes(1, 30)); // Résultat attendu : 5400
console.log(convertirEnSecondes(0, 45)); // Résultat attendu : 2700
console.log(convertirEnSecondes(2, 0)); // Résultat attendu : 7200
