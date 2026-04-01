function categorieAge(age) {
	let result = age;

	if (age < 13) {
		result = "Enfant";
	} else if (age < 18) {
		result = "Adolescent";
	} else if (age < 65) {
		result = "Adulte";
	} else if (age >= 65) {
		result = "Senior";
	}

	return result;
}

console.log(categorieAge(8)); // Résultat attendu : "Enfant"
console.log(categorieAge(15)); // Résultat attendu : "Adolescent"
console.log(categorieAge(34)); // Résultat attendu : "Adulte"
console.log(categorieAge(70)); // Résultat attendu : "Senior
