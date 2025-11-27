// Configuração - Altere o DISCORD_ID para o seu ID do Discord
let DISCORD_ID = 'YOUR_DISCORD_ID'; // Substitua pelo seu ID do Discord
const UPDATE_INTERVAL = 5000; // Atualiza a cada 5 segundos

// Configuração - Texto "Sobre mim"
const ABOUT_TEXT = 'Adicione uma descrição sobre você aqui. Você pode editar isso no arquivo script.js na variável ABOUT_TEXT.';

// Obter ID da URL se disponível
const urlParams = new URLSearchParams(window.location.search);
const discordIdFromUrl = urlParams.get('id');
if (discordIdFromUrl) {
    DISCORD_ID = discordIdFromUrl;
}

// Mapeamento de status
const statusMap = {
    online: { text: 'Online', class: 'online' },
    idle: { text: 'Ausente', class: 'idle' },
    dnd: { text: 'Ocupado', class: 'dnd' },
    offline: { text: 'Offline', class: 'offline' }
};

// Função para buscar dados do Discord via Lanyard
async function fetchDiscordData() {
    if (DISCORD_ID === 'YOUR_DISCORD_ID') {
        showError('Configure o DISCORD_ID no arquivo script.js ou use ?id=SEU_ID na URL');
        return;
    }

    try {
        const API_URL = `https://api.lanyard.rest/v1/users/${DISCORD_ID}`;
        const response = await fetch(API_URL);
        if (!response.ok) {
            throw new Error('Erro ao buscar dados');
        }
        const data = await response.json();
        
        if (data.success && data.data) {
            updateProfile(data.data);
        } else {
            showError('Dados não encontrados');
        }
    } catch (error) {
        console.error('Erro:', error);
        showError('Erro ao conectar com a API');
    }
}

// Função para atualizar o perfil
function updateProfile(data) {
    // Avatar
    const avatar = document.getElementById('avatar');
    if (data.discord_user) {
        const avatarUrl = `https://cdn.discordapp.com/avatars/${data.discord_user.id}/${data.discord_user.avatar}.png?size=256`;
        avatar.src = avatarUrl;
        avatar.alt = data.discord_user.username;
    }

    // Username e Discriminator
    const usernameEl = document.getElementById('username');
    const discriminatorEl = document.getElementById('discriminator');
    if (data.discord_user) {
        // Usar display_name (global_name) se disponível, senão usar username
        const displayName = data.discord_user.global_name || data.discord_user.display_name || data.discord_user.username;
        usernameEl.textContent = displayName;
        
        // Mostrar o username como discriminator/handle
        if (data.discord_user.discriminator && data.discord_user.discriminator !== '0') {
            discriminatorEl.textContent = `${data.discord_user.username}#${data.discord_user.discriminator}`;
        } else {
            discriminatorEl.textContent = `@${data.discord_user.username}`;
        }
    }

    // ID do Discord
    if (data.discord_user) {
        document.getElementById('discord-id').textContent = data.discord_user.id;
    }

    // Status
    const status = data.discord_status || 'offline';
    const statusInfo = statusMap[status] || statusMap.offline;
    
    const statusIndicator = document.getElementById('status');
    statusIndicator.className = `status-indicator ${statusInfo.class}`;
    
    const statusBadge = document.getElementById('status-badge');
    if (statusBadge) {
        statusBadge.className = `status-badge ${statusInfo.class}`;
        const statusText = statusBadge.querySelector('#status-text');
        if (statusText) {
            statusText.textContent = statusInfo.text;
        }
    }

    // Sobre mim
    const aboutText = document.getElementById('about-text');
    if (aboutText) {
        aboutText.textContent = ABOUT_TEXT;
    }

    // Badges
    const badgesSection = document.getElementById('badges-section');
    const badgesList = document.getElementById('badges-list');
    
    // Mapeamento de flags para badges
    const badgeFlags = {
        1: { name: 'Staff', icon: '👑', color: '#5865f2' },
        2: { name: 'Partner', icon: '🤝', color: '#5865f2' },
        4: { name: 'Hypesquad', icon: '⚡', color: '#faa61a' },
        8: { name: 'Bug Hunter Level 1', icon: '🐛', color: '#43b581' },
        64: { name: 'Hypesquad Bravery', icon: '⚔️', color: '#9c84ef' },
        128: { name: 'Hypesquad Brilliance', icon: '✨', color: '#faa61a' },
        256: { name: 'Hypesquad Balance', icon: '⚖️', color: '#43b581' },
        512: { name: 'Early Supporter', icon: '💎', color: '#faa61a' },
        16384: { name: 'Bug Hunter Level 2', icon: '🐛', color: '#43b581' },
        131072: { name: 'Early Verified Bot Developer', icon: '🤖', color: '#5865f2' },
        262144: { name: 'Discord Certified Moderator', icon: '🛡️', color: '#43b581' },
        4194304: { name: 'Active Developer', icon: '💻', color: '#43b581' },
        17592186044416: { name: 'Nitro', icon: '💎', color: '#5865f2' }
    };
    
    if (data.discord_user && data.discord_user.public_flags) {
        const flags = data.discord_user.public_flags;
        const userBadges = [];
        
        // Verificar cada flag
        for (const [flag, badge] of Object.entries(badgeFlags)) {
            if (flags & parseInt(flag)) {
                userBadges.push(badge);
            }
        }
        
        if (userBadges.length > 0) {
            badgesSection.style.display = 'block';
            badgesList.innerHTML = '';
            
            userBadges.forEach(badge => {
                const badgeItem = document.createElement('div');
                badgeItem.className = 'badge-item';
                badgeItem.style.setProperty('--badge-color', badge.color);
                badgeItem.innerHTML = `
                    <span class="badge-icon">${badge.icon}</span>
                    <span class="badge-name">${badge.name}</span>
                `;
                badgesList.appendChild(badgeItem);
            });
        } else {
            badgesSection.style.display = 'none';
        }
    } else {
        badgesSection.style.display = 'none';
    }

    // Spotify
    const spotifyActivity = data.activities?.find(activity => activity.name === 'Spotify');
    const spotifySection = document.getElementById('spotify-section');
    
    if (spotifyActivity && spotifyActivity.assets) {
        spotifySection.style.display = 'block';
        
        // Album cover
        const largeImage = spotifyActivity.assets.large_image;
        if (largeImage) {
            let albumUrl;
            if (largeImage.startsWith('spotify:')) {
                const albumId = largeImage.replace('spotify:', '');
                albumUrl = `https://i.scdn.co/image/${albumId}`;
            } else if (largeImage.startsWith('https://')) {
                albumUrl = largeImage;
            } else {
                albumUrl = `https://i.scdn.co/image/${largeImage}`;
            }
            document.getElementById('spotify-album').src = albumUrl;
        }
        
        // Title and Artist
        if (spotifyActivity.details) {
            document.getElementById('spotify-title').textContent = spotifyActivity.details;
        }
        
        if (spotifyActivity.state) {
            document.getElementById('spotify-artist').textContent = spotifyActivity.state;
        }
        
        // Progress bar
        if (spotifyActivity.timestamps) {
            const start = spotifyActivity.timestamps.start;
            const end = spotifyActivity.timestamps.end;
            if (start && end) {
                const total = end - start;
                const elapsed = Date.now() - start;
                const progress = Math.min((elapsed / total) * 100, 100);
                
                const progressBar = document.getElementById('spotify-progress-bar');
                progressBar.style.width = `${progress}%`;
                
                // Update progress every second
                if (window.spotifyInterval) {
                    clearInterval(window.spotifyInterval);
                }
                window.spotifyInterval = setInterval(() => {
                    const elapsed = Date.now() - start;
                    const progress = Math.min((elapsed / total) * 100, 100);
                    progressBar.style.width = `${progress}%`;
                    
                    if (progress >= 100) {
                        clearInterval(window.spotifyInterval);
                    }
                }, 1000);
            } else if (start) {
                const progressBar = document.getElementById('spotify-progress-bar');
                progressBar.style.width = '50%';
            }
        }
    } else {
        spotifySection.style.display = 'none';
        if (window.spotifyInterval) {
            clearInterval(window.spotifyInterval);
        }
    }

    // Atividades (excluindo Spotify)
    const activitiesSection = document.getElementById('activities-section');
    const activitiesList = document.getElementById('activities-list');
    const otherActivities = data.activities?.filter(activity => activity.name !== 'Spotify') || [];
    
    if (otherActivities.length > 0) {
        activitiesSection.style.display = 'block';
        activitiesList.innerHTML = '';
        
        otherActivities.forEach(activity => {
            const activityItem = document.createElement('div');
            activityItem.className = 'activity-item';
            
            let activityHTML = '';
            
            // Imagem da atividade (se disponível)
            if (activity.assets && activity.assets.large_image) {
                let imageUrl;
                const largeImage = activity.assets.large_image;
                
                if (largeImage.startsWith('mp:')) {
                    // Imagem do Discord
                    imageUrl = `https://cdn.discordapp.com/app-assets/${activity.application_id}/${largeImage.replace('mp:', '')}.png`;
                } else if (largeImage.startsWith('https://')) {
                    imageUrl = largeImage;
                } else {
                    // Tentar construir URL padrão
                    imageUrl = `https://cdn.discordapp.com/app-assets/${activity.application_id}/${largeImage}.png`;
                }
                
                activityHTML += `<div class="activity-image-wrapper">
                    <img src="${imageUrl}" alt="${escapeHtml(activity.name)}" class="activity-image" onerror="this.style.display='none'">
                </div>`;
            }
            
            activityHTML += `<div class="activity-content">
                <div class="activity-name">${escapeHtml(activity.name)}</div>`;
            
            if (activity.details) {
                activityHTML += `<div class="activity-details">${escapeHtml(activity.details)}</div>`;
            }
            
            if (activity.state) {
                activityHTML += `<div class="activity-state">${escapeHtml(activity.state)}</div>`;
            }
            
            activityHTML += `</div>`;
            
            activityItem.innerHTML = activityHTML;
            activitiesList.appendChild(activityItem);
        });
    } else {
        activitiesSection.style.display = 'none';
    }
}

// Função para mostrar erro
function showError(message) {
    const usernameEl = document.getElementById('username');
    usernameEl.textContent = message;
    usernameEl.style.color = '#f04747';
}

// Função para escapar HTML (prevenir XSS)
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Efeito 3D Interativo no Card
function init3DCard() {
    const card = document.querySelector('.profile-card');
    const container = document.querySelector('.container');
    
    if (!card || !container) return;
    
    let isHovering = false;
    
    container.addEventListener('mousemove', (e) => {
        const rect = container.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = ((y - centerY) / centerY) * -15;
        const rotateY = ((x - centerX) / centerX) * 15;
        
        // Efeito de elevação baseado na distância do centro
        const distanceX = Math.abs(x - centerX) / centerX;
        const distanceY = Math.abs(y - centerY) / centerY;
        const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);
        const elevation = Math.min(distance * 20, 15);
        
        // Aplicar transformação 3D
        card.style.transform = `
            translateZ(${elevation}px)
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
            scale(1.02)
        `;
        
        // Atualizar posição do brilho
        const glowX = (x / rect.width) * 100;
        const glowY = (y / rect.height) * 100;
        card.style.setProperty('--mouse-x', `${glowX}%`);
        card.style.setProperty('--mouse-y', `${glowY}%`);
        
        isHovering = true;
    });
    
    container.addEventListener('mouseleave', () => {
        card.style.transform = 'translateZ(0) rotateX(0) rotateY(0) scale(1)';
        card.style.setProperty('--mouse-x', '50%');
        card.style.setProperty('--mouse-y', '50%');
        isHovering = false;
    });
}

// Inicializar
fetchDiscordData();
setInterval(fetchDiscordData, UPDATE_INTERVAL);

// Criar chuva de pétalas
function createPetals() {
    const petalsContainer = document.querySelector('.petals-container');
    if (!petalsContainer) return;
    
    // Criar 30 pétalas com variações
    for (let i = 0; i < 30; i++) {
        const petal = document.createElement('div');
        petal.className = 'petal';
        
        // Variação de drift (movimento horizontal)
        const drift = (Math.random() - 0.5) * 200;
        petal.style.setProperty('--drift', drift);
        
        // Variação de posição inicial
        const leftPosition = Math.random() * 100;
        petal.style.left = `${leftPosition}%`;
        
        // Variação de tamanho (bem menores)
        const size = 3 + Math.random() * 3;
        petal.style.width = `${size}px`;
        petal.style.height = `${size}px`;
        
        // Variação de duração da animação
        const duration = 8 + Math.random() * 4;
        petal.style.animationDuration = `${duration}s`;
        
        // Variação de delay
        const delay = Math.random() * 3;
        petal.style.animationDelay = `${delay}s`;
        
        // Variação de opacidade
        const opacity = 0.4 + Math.random() * 0.4;
        petal.style.opacity = opacity;
        
        petalsContainer.appendChild(petal);
    }
}

// Animação de entrada das pétalas
function animatePetals() {
    const petals = document.querySelectorAll('.petal');
    petals.forEach((petal, index) => {
        petal.style.opacity = '0';
        setTimeout(() => {
            petal.style.transition = 'opacity 0.5s ease-in';
            petal.style.opacity = petal.style.opacity || '0.6';
        }, 2000 + (index * 50));
    });
}

// Aguardar carregamento do DOM
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        init3DCard();
        createPetals();
        setTimeout(animatePetals, 100);
    });
} else {
    init3DCard();
    createPetals();
    setTimeout(animatePetals, 100);
}
