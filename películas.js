fetch('https://ghibliapi.vercel.app/films')
    .then(response => response.json())
    .then(data => {
        const Pelis = data;

        function renderMovies(movies) {
            let html = '';
            movies.forEach(pelicula => {
                const innerHTML = `
                    <div class="pelicula-item">
                        <div class="card">
                            <img src="${pelicula.image}" class="card-img-top" alt="${pelicula.title}">
                            <div class="card-body">
                                <h5 class="card-title">${pelicula.title}</h5>
                                <p class="card-text"><span>Director:</span> ${pelicula.director}</p>
                                <p class="card-text"><span>Año:</span> ${pelicula.release_date}</p>
                                <p class="card-text"><span>Puntuación:</span> ${pelicula.rt_score}</p>
                            </div>
                        </div>
                    </div>
                `;
                html += innerHTML;
            });
            document.getElementById('lista-peliculas').innerHTML = html;
        }

        renderMovies(Pelis);

        const inputBuscar = document.getElementById('buscar');
        
   
        inputBuscar.addEventListener('input', function() {
            const query = this.value.toLowerCase();
            const filtered = Pelis.filter(movie => movie.title.toLowerCase().includes(query));
            renderMovies(filtered);
        });
    })
    .catch(error => console.error('Error:', error));