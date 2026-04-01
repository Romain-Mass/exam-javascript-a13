function plusGrand(a, b) {
	let max = a;

	if (b > max) max = b;

	return max;
}

console.log(plusGrand(10, 3)); // Résultat attendu : 10
console.log(plusGrand(7, 42)); // Résultat attendu : 42
console.log(plusGrand(5, 5)); // Résultat attendu : 5
