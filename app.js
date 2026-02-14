import { movies } from './data.js';
import { createMovieCard, createHeroSection, createMovieDetailView } from './ui_components.js';

const appContainer = document.getElementById('app-container');
const searchTrigger = document.getElementById('search-trigger');
const searchModal = document.getElementById('search-modal');
const closeSearch = document.getElementById('close-search');


let currentCategory = 'all';


window.navigateToMovie = (id) => {
    const movie = movies.find(m => m.id === id);
    if (!movie) return;


    const related = movies
        .filter(m => m.id !== id)
        .sort(() => 0.5 - Math.random()) // Shuffle
        .slice(0, 4);


    window.scrollTo(0, 0);


    appContainer.innerHTML = createMovieDetailView(movie, related);
    lucide.createIcons();
    

    gsap.from("#app-container > div", { opacity: 0, y: 20, duration: 0.5, ease: "power2.out" });
};

const renderHome = (category = 'all') => {

    let filteredMovies = movies;
    if (category !== 'all') {
        if (category === 'movie' || category === 'series' || category === 'animation') {
            filteredMovies = movies.filter(m => m.type === category);
        } else {

             filteredMovies = movies;
        }
    }

    const featuredMovie = movies.find(m => m.isFeatured) || movies[0];
    const gridContent = filteredMovies.map(createMovieCard).join('');

    const html = `
        ${createHeroSection(featuredMovie)}
        
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex items-center justify-between mb-6">
                <h2 class="text-2xl font-bold text-white capitalize flex items-center gap-2">
                    <span class="w-1 h-6 bg-blue-500 rounded-full"></span>
                    ${category === 'all' ? 'Trending Now' : category}
                </h2>
                
                <!-- Filter Pills (Visual only for now) -->
                <div class="hidden sm:flex gap-2">
                     <button class="text-xs px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 transition-colors">Popular</button>
                     <button class="text-xs px-3 py-1 rounded-full bg-transparent border border-white/10 hover:border-white/30 transition-colors text-gray-400">Newest</button>
                </div>
            </div>

            <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                ${gridContent}
            </div>
            
            <div class="mt-20 mb-12 border-t border-white/5 pt-8 text-center">
                 <button class="px-6 py-3 border border-blue-500/30 text-blue-400 rounded-full hover:bg-blue-500/10 transition-colors text-sm font-medium">
                    Load More Movies
                 </button>
            </div>
        </div>
    `;

    appContainer.innerHTML = html;
    lucide.createIcons();
    

    gsap.from(".movie-card", {
        opacity: 0,
        y: 30,
        stagger: 0.1,
        duration: 0.6,
        ease: "power2.out",
        scrollTrigger: {
            trigger: ".movie-card",
            start: "top 80%"
        }
    });
};


document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        

        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        e.target.classList.add('active');


        const cat = e.target.dataset.cat;
        renderHome(cat);
    });
});


searchTrigger.addEventListener('click', () => {
    searchModal.classList.remove('hidden');

    setTimeout(() => {
        searchModal.classList.remove('opacity-0');
        searchModal.querySelector('input').focus();
    }, 10);
});

const hideSearch = () => {
    searchModal.classList.add('opacity-0');
    setTimeout(() => {
        searchModal.classList.add('hidden');
    }, 300);
};

closeSearch.addEventListener('click', hideSearch);
searchModal.addEventListener('click', (e) => {
    if (e.target === searchModal) hideSearch();
});



document.addEventListener('DOMContentLoaded', () => {
    renderHome();
});
