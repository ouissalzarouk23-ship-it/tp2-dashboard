// Graphique 1 : Courbe
new Chart(document.querySelector("#graph-inscriptions"), {
  type: "line",
  data: {
    labels: ["Sept.", "Oct.", "Nov.", "Déc."],
    datasets: [{ label: "Inscriptions", data: [32, 45, 28, 19] }]
  },
  options: { responsive: true, maintainAspectRatio: false }
});

// Graphique 2 : Anneau
new Chart(document.querySelector("#graph-repartition"), {
  type: "doughnut",
  data: {
    labels: ["Informatique", "Math", "Physique", "SVT", "Économie"],
    datasets: [{ label: "Répartition", data: [40, 25, 20, 20, 19] }]
  },
  options: { responsive: true, maintainAspectRatio: false }
});