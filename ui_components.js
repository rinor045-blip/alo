export const createMovieCard = (movie) => {
    return `
        <div class="movie-card relative group cursor-pointer w-full" onclick="window.navigateToMovie(${movie.id})">
            <!-- Poster -->
            <div class="relative aspect-[2/3] overflow-hidden rounded-xl bg-gray-800 shadow-lg">
                <img src="${movie.poster}" alt="${movie.title}" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110">
                
                <!-- HD Badge -->
                <div class="absolute top-2 left-2 bg-black/60 backdrop-blur-md border border-white/10 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider text-white">
                    ${movie.quality}
                </div>

                <!-- Hover Overlay with Play Button -->
                <div class="play-overlay absolute inset-0 bg-black/40 backdrop-blur-[2px] opacity-0 transition-opacity duration-300 flex items-center justify-center">
                    <div class="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 text-white transform scale-90 transition-transform group-hover:scale-100">
                        <i data-lucide="play" class="fill-current w-5 h-5 ml-1"></i>
                    </div>
                </div>
            </div>

            <!-- Meta Data -->
            <div class="mt-3">
                <h3 class="text-white font-medium text-sm line-clamp-1 group-hover:text-blue-400 transition-colors">${movie.title}</h3>
                <div class="flex items-center justify-between mt-1 text-xs text-gray-400">
                    <span>${movie.year}</span>
                    <div class="flex items-center gap-2">
                         <span class="border border-gray-700 px-1 rounded text-[10px]">${movie.type === 'series' ? 'TV' : 'Movie'}</span>
                         <span>${movie.duration}</span>
                    </div>
                </div>
            </div>
        </div>
    `;
};

export const createHeroSection = (movie) => {
    return `
        <div class="relative w-full h-[60vh] md:h-[70vh] flex items-end overflow-hidden mb-12">
            <!-- Background Image -->
            <div class="absolute inset-0 z-0">
                <img src="${movie.backdrop}" class="w-full h-full object-cover object-top" alt="${movie.title}">
            </div>
            
            <!-- Gradient Overlay -->
            <div class="absolute inset-0 z-10 hero-overlay"></div>

            <!-- Content -->
            <div class="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 w-full">
                <div class="max-w-2xl animate-fade-in-up">
                    <div class="flex items-center gap-3 mb-4">
                        <span class="px-2 py-1 bg-blue-600 rounded text-xs font-bold text-white uppercase tracking-wider">New Release</span>
                        <div class="flex items-center gap-1 text-yellow-400 text-sm font-bold">
                            <i data-lucide="star" class="w-4 h-4 fill-current"></i> ${movie.rating}
                        </div>
                    </div>
                    
                    <h1 class="text-4xl md:text-6xl font-bold text-white mb-4 leading-tight">${movie.title}</h1>
                    
                    <p class="text-gray-300 text-sm md:text-base line-clamp-3 mb-8 max-w-xl leading-relaxed">
                        ${movie.description}
                    </p>

                    <div class="flex items-center gap-4">
                        <button onclick="window.navigateToMovie(${movie.id})" class="play-btn-pulse bg-blue-600 hover:bg-blue-700 text-white px-8 py-3.5 rounded-full font-semibold flex items-center gap-2 transition-all hover:shadow-lg hover:shadow-blue-600/30">
                            <i data-lucide="play" class="fill-current w-5 h-5"></i>
                            Watch Now
                        </button>
                        <button class="glass-card text-white hover:bg-white/10 px-6 py-3.5 rounded-full font-medium transition-all flex items-center gap-2">
                            <i data-lucide="plus" class="w-5 h-5"></i>
                            My List
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
};

export const createMovieDetailView = (movie, relatedMovies) => {
    const serversHtml = movie.servers.map((server, index) => `
        <button class="server-btn px-4 py-2 bg-gray-800 hover:bg-blue-600 border border-gray-700 hover:border-blue-500 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${index === 0 ? 'bg-blue-600 border-blue-500' : ''}">
            <i data-lucide="server" class="w-4 h-4"></i>
            ${server.name}
        </button>
    `).join('');

    const relatedHtml = relatedMovies.map(m => createMovieCard(m)).join('');

    return `
        <div class="relative pt-8 pb-20">
            <!-- Backdrop Blur -->
            <div class="absolute inset-0 h-[50vh] overflow-hidden -z-10 opacity-30">
                <img src="${movie.backdrop}" class="w-full h-full object-cover blur-3xl scale-110">
                <div class="absolute inset-0 bg-gradient-to-b from-gray-900/50 to-gray-900"></div>
            </div>

            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <!-- Breadcrumb -->
                <div class="flex items-center gap-2 text-sm text-gray-400 mb-8">
                    <span class="hover:text-white cursor-pointer" onclick="window.location.reload()">Home</span>
                    <i data-lucide="chevron-right" class="w-4 h-4"></i>
                    <span class="text-white">${movie.title}</span>
                </div>

                <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
                    
                    <!-- Main Player Area (Left/Top) -->
                    <div class="lg:col-span-8 space-y-8">
                        <!-- Video Player Placeholder -->
                        <div class="video-container bg-black rounded-2xl border border-gray-800 relative group overflow-hidden">
                             <div class="absolute inset-0 flex items-center justify-center bg-gray-900 z-10" id="player-placeholder">
                                <div class="text-center">
                                    <div class="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 cursor-pointer hover:scale-110 transition-transform shadow-lg shadow-blue-900/50" onclick="alert('Player Initiated')">
                                        <i data-lucide="play" class="w-8 h-8 fill-white text-white ml-1"></i>
                                    </div>
                                    <p class="text-gray-400 font-medium">Click to Load Player</p>
                                </div>
                             </div>
                             <!-- Simulate iframe (hidden for now) -->
                             <iframe class="hidden" src="" allowfullscreen></iframe>
                        </div>

                        <!-- Server Select -->
                        <div class="bg-gray-800/50 backdrop-blur-sm rounded-xl p-4 border border-white/5">
                            <h3 class="text-sm font-semibold text-gray-400 mb-3 uppercase tracking-wider">Select Source</h3>
                            <div class="flex flex-wrap gap-3">
                                ${serversHtml}
                            </div>
                        </div>

                        <!-- Description Mobile (Visible only on small screens) -->
                        <div class="lg:hidden">
                            <h1 class="text-2xl font-bold text-white mb-2">${movie.title}</h1>
                            <div class="flex items-center gap-4 text-sm text-gray-400 mb-4">
                                <span>${movie.year}</span>
                                <span class="px-1.5 py-0.5 border border-gray-600 rounded text-xs">${movie.quality}</span>
                                <span>${movie.duration}</span>
                            </div>
                            <p class="text-gray-300 leading-relaxed">${movie.description}</p>
                        </div>
                    </div>

                    <!-- Sidebar Info (Right) -->
                    <div class="lg:col-span-4 space-y-8">
                        <!-- Desktop Info -->
                        <div class="hidden lg:block bg-gray-800/30 backdrop-blur-md rounded-2xl p-6 border border-white/5">
                            <img src="${movie.poster}" class="w-full rounded-lg shadow-xl mb-6 aspect-[2/3] object-cover">
                            
                            <h1 class="text-3xl font-bold text-white mb-2">${movie.title}</h1>
                            
                            <div class="flex flex-wrap gap-2 mb-6">
                                ${movie.genre.map(g => `<span class="px-3 py-1 bg-gray-700/50 rounded-full text-xs text-gray-300">${g}</span>`).join('')}
                            </div>

                            <div class="space-y-4 text-sm text-gray-300 border-t border-gray-700/50 pt-4">
                                <div class="flex justify-between">
                                    <span class="text-gray-500">Rating</span>
                                    <span class="text-yellow-400 font-bold"><i data-lucide="star" class="inline w-3 h-3 mb-0.5"></i> ${movie.rating}</span>
                                </div>
                                <div class="flex justify-between">
                                    <span class="text-gray-500">Release Date</span>
                                    <span>${movie.year}</span>
                                </div>
                                <div class="flex justify-between">
                                    <span class="text-gray-500">Duration</span>
                                    <span>${movie.duration}</span>
                                </div>
                            </div>

                            <p class="text-gray-400 mt-6 leading-relaxed text-sm">
                                ${movie.description}
                            </p>
                        </div>

                        <!-- Related Widget -->
                        <div>
                             <h3 class="text-lg font-bold text-white mb-4 flex items-center gap-2">
                                <i data-lucide="film" class="w-5 h-5 text-blue-500"></i>
                                You May Also Like
                             </h3>
                             <div class="grid grid-cols-2 gap-4">
                                ${relatedMovies.slice(0, 4).map(createMovieCard).join('')}
                             </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}
