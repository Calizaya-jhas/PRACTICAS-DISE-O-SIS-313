const contenedor = document.getElementById("contenedor");

fetch("https://dragonball-api.com/api/characters?page=1&limit=8")
  .then(res => res.json())
  .then(data => {

    data.items.forEach(personaje => {

      contenedor.innerHTML += `
      
        <div class="card">
          <img src="${personaje.image}" alt="${personaje.name}">
          <h2>${personaje.name}</h2>
        </div>

      `;
    });

  })
  .catch(error => {
    console.log("Error:", error);
  });