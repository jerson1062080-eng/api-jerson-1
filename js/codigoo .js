// añadir la url api

const url = 'https://pokeapi.co/api/v2/pokemon?limit=200';
fetch(url)
    .then(response => response.json())
    .then(async data => {
        const pokemons = data.results;
        const contenedor = document.getElementById('personajes');
        for (const p of pokemons) {
            const info = await fetch(p.url).then(res => res.json());
            const card = document.createElement('div');
            card.classList.add('card');
            card.innerHTML = `
        <img src="${info.sprites.front_default}"alt="${info.name}">
        <h3>${info.name}</h3>
        <p>tipo principal:${info.types[0].type.name}</p>
        <p>weight:${info.types[0].type.name}</p>
        
        `;
            contenedor.appendChild(card);
        }

    })
    .catch(error => console.error('Error')
    )