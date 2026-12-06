# loup-garou-en-ligne
Jeu Loup-Garou en ligne multijoueur avec création de parties privées par code

<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Loup-Garou en ligne</title>
<style>
* {
  box-sizing: border-box;
}
body {
  margin: 0;
  font-family: Arial, sans-serif;
  background: #10131d;
  color: white;
  text-align: center;
}
header {
  padding: 35px 15px;
  background: #191f30;
}
h1 {
  font-size: 34px;
  color: #d84b4b;
}
main {
  max-width: 420px;
  margin: 35px auto;
  padding: 20px;
}
.card {
  background: #20283a;
  padding: 25px;
  margin: 20px 0;
  border-radius: 15px;
}
button {
  background: #c83d48;
  color: white;
  border: none;
  padding: 14px;
  width: 100%;
  border-radius: 9px;
  font-size: 17px;
  margin-top: 12px;
  cursor: pointer;
}
button:hover {
  background: #ed505b;
}
input {
  width: 100%;
  padding: 14px;
  border-radius: 8px;
  border: none;
  margin-top: 12px;
  font-size: 17px;
  text-align: center;
}
#message {
  margin-top: 20px;
  color: #f2c56b;
}
</style>
</head>
<body>

<header>
  <h1>🐺 LOUP-GAROU</h1>
  <p>Le village n'est jamais tranquille...</p>
</header>

<main>
  <div class="card">
    <h2>Créer une partie</h2>
    <p>Crée ton salon et invite tes amis !</p>
    <button onclick="creerPartie()">Créer une partie</button>
  </div>

  <div class="card">
    <h2>Rejoindre une partie</h2>
    <p>Entre le code de ton salon.</p>
    <input id="code" placeholder="Code de la partie">
    <button onclick="rejoindrePartie()">Rejoindre</button>
  </div>

  <div id="message"></div>
</main>

<script>
function creerPartie() {
  const code = Math.random().toString(36)
    .substring(2, 8).toUpperCase();

  document.getElementById("message").innerHTML =
    "🐺 Ton code de partie : <strong>" + code +
    "</strong><br>La création de vrais salons en ligne sera ajoutée avec le serveur multijoueur.";
}

function rejoindrePartie() {
  const code = document.getElementById("code")
    .value.trim().toUpperCase();

  if (code.length === 0) {
    document.getElementById("message").textContent =
      "Entre un code de partie !";
  } else {
    document.getElementById("message").textContent =
      "Le système de connexion aux salons sera bientôt disponible.";
  }
}
</script>

</body>
</html>
