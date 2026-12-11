
// Premier graphique : inscriptions par mois

const graphiqueInscriptions =
    document.querySelector("#graph-inscriptions");

if (graphiqueInscriptions) {

    new Chart(graphiqueInscriptions, {

        type: "line",

        data: {

            labels: ["Sept.", "Oct.", "Nov.", "Déc."],

            datasets: [{

                label: "Inscriptions",

                data: [32, 45, 28, 19],

                borderColor: "#5267d8",

                backgroundColor: "rgba(82, 103, 216, 0.12)",

                fill: true,

                tension: 0.35

            }]

        },

        options: {

            responsive: true,

            maintainAspectRatio: false

        }

    });

}


// Deuxième graphique : répartition par filière

const graphiqueFilieres =
    document.querySelector("#graph-filieres");

if (graphiqueFilieres) {

    new Chart(graphiqueFilieres, {

        type: "doughnut",

        data: {

            labels: [
                "Informatique",
                "Gestion",
                "Réseaux",
                "Autres"
            ],

            datasets: [{

                label: "Étudiants",

                data: [45, 30, 25, 24],

                backgroundColor: [
                    "#5267d8",
                    "#21a179",
                    "#f0ad4e",
                    "#9b8bd5"
                ]

            }]

        },

        options: {

            responsive: true,

            maintainAspectRatio: false

        }

    });

}
