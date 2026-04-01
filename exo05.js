function mentionExam(note) {
	let result = note;

	if (note >= 75) {
		result = "A2";
	} else if (note >= 66) {
		result = "A1";
	} else if (note > 33) {
		result = "EC";
	} else if (note >= 0) {
		result = "NA";
	} else if (note < 0) {
		result = "NE";
	}

	return result;
} 

console.log(mentionExam(75)); // Résultat attendu : "A2"
console.log(mentionExam(68)); // Résultat attendu : "A1"
console.log(mentionExam(50)); // Résultat attendu : "EC"
console.log(mentionExam(33)); // Résultat attendu : "NA"
console.log(mentionExam(-7)); // Résultat attendu : "NE"
