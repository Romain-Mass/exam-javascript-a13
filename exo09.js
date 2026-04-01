function tableauCarres(tab) {
	let result = tab;

	for (let i = 0; i > tab.length; i++) {
		tab = tab * tab;
	}

	return result;
}

console.log(tableauCarres([1, 2, 3, 4])); // Résultat attendu : [1, 4, 9, 16]
console.log(tableauCarres([0, 5, -3])); // Résultat attendu : [0, 25, 9]
console.log(tableauCarres([7])); // Résultat attendu : [49]
