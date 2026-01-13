document.addEventListener('DOMContentLoaded', () => {
    
    console.log("R* ENGINE: SYSTEMS ONLINE");

    // =================================================================
    // 1. SYSTEM LOADER (BOOT SEQUENCE)
    // =================================================================
    const loader = document.querySelector('.loader-screen');
    
    setTimeout(() => {
        document.body.classList.remove('loading');
        setTimeout(() => {
            if(loader) loader.style.display = 'none';
        }, 1000);
    }, 1500);

    // =================================================================
    // 2. PHYSICS CURSOR (INTERPOLAÇÃO LERP)
    // =================================================================
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');
    
    let mouseX = 0, mouseY = 0;
    let outlineX = 0, outlineY = 0;

    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        if(cursorDot) {
            cursorDot.style.left = `${mouseX}px`;
            cursorDot.style.top = `${mouseY}px`;
        }
        if(cursorOutline) cursorOutline.style.opacity = 1;
    });

    const animateCursor = () => {
        outlineX += (mouseX - outlineX) * 0.15;
        outlineY += (mouseY - outlineY) * 0.15;

        if(cursorOutline) {
            cursorOutline.style.left = `${outlineX}px`;
            cursorOutline.style.top = `${outlineY}px`;
        }
        requestAnimationFrame(animateCursor);
    };
    animateCursor();

    // =================================================================
    // 3. MAGNETIC BUTTONS
    // =================================================================
    const magneticElements = document.querySelectorAll('.hover-trigger, .btn, .launcher-btn');

    magneticElements.forEach(el => {
        el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            el.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
            document.body.classList.add('hover-active');
        });

        el.addEventListener('mouseleave', () => {
            el.style.transform = `translate(0px, 0px)`;
            document.body.classList.remove('hover-active');
        });
    });

    // =================================================================
    // 4. 3D TILT EFFECT
    // =================================================================
    const tiltElements = document.querySelectorAll('.news-card, .rdr2-content');

    tiltElements.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = ((y - centerY) / centerY) * -5;
            const rotateY = ((x - centerX) / centerX) * 5; 

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
        });
    });

    // =================================================================
    // 5. & 6. ROCKSTAR RADIO (AGORA USANDO O ARQUIVO MP4/MP3)
    // =================================================================
    const toggleMusicBtn = document.getElementById('toggle-music');
    const radioPlayer = document.querySelector('.radio-player');
    const trackName = document.querySelector('.track-name');
    const playIcon = document.querySelector('.icon-play');
    const pauseIcon = document.querySelector('.icon-pause');
    
    // Pega o elemento <audio> que adicionamos no HTML
    const audioEl = document.getElementById('radio-audio');
    
    // Sons de click da UI (opcional, deixei o código pronto mas comentado)
    // const uiClick = new Audio('click-sound.mp3'); 
    
    let isRadioPlaying = false;
    let fadeInterval; // Variável para controlar os intervalos de volume

    const startRadio = () => {
        if(!audioEl) return;
        
        // Limpa qualquer fade anterior para não bugar
        clearInterval(fadeInterval);
        
        audioEl.volume = 0; // Começa mudo
        
        // Tenta dar play (navegadores exigem interação do usuário antes)
        audioEl.play().then(() => {
            // Fade In: Aumenta o volume de 0 até 0.5 em ~1 segundo
            let vol = 0;
            fadeInterval = setInterval(() => {
                if (vol < 0.5) { 
                    vol += 0.05;
                    // Garante que não passa de 1 nem fica negativo
                    audioEl.volume = Math.min(vol, 1);
                } else {
                    clearInterval(fadeInterval);
                }
            }, 100);

            // Atualiza o visual do player
            radioPlayer.classList.add('playing');
            if(playIcon) playIcon.style.display = 'none';
            if(pauseIcon) pauseIcon.style.display = 'block';
            
            // Muda o texto para a música do Tom Petty
            if(trackName) {
                trackName.innerText = "NOW PLAYING: LOVE IS A LONG ROAD";
                trackName.style.color = "var(--r-yellow)";
            }
            
            isRadioPlaying = true;
        }).catch(error => {
            console.error("Erro ao reproduzir áudio:", error);
            alert("Erro: Verifique se o arquivo 'music.mp4' está na pasta correta.");
        });
    };

    const stopRadio = () => {
        if(!audioEl) return;

        // Limpa qualquer fade anterior
        clearInterval(fadeInterval);

        // Fade Out: Abaixa o volume suavemente antes de pausar
        let vol = audioEl.volume;
        fadeInterval = setInterval(() => {
            if (vol > 0.05) {
                vol -= 0.05;
                audioEl.volume = Math.max(vol, 0);
            } else {
                clearInterval(fadeInterval);
                audioEl.pause(); // Pausa de verdade quando o volume zera
                // audioEl.currentTime = 0; // Descomente se quiser que a música reinicie do zero sempre
            }
        }, 50);

        // Atualiza o visual do player
        radioPlayer.classList.remove('playing');
        if(playIcon) playIcon.style.display = 'block';
        if(pauseIcon) pauseIcon.style.display = 'none';
        
        if(trackName) {
            trackName.innerText = "SYSTEM OFFLINE";
            trackName.style.color = "#888";
        }
        
        isRadioPlaying = false;
    };

    if(toggleMusicBtn) {
        toggleMusicBtn.addEventListener('click', () => {
            if(!isRadioPlaying) startRadio();
            else stopRadio();
        });
    }

    // =================================================================
    // 7. HYPER SCRAMBLE (EFEITO MATRIX)
    // =================================================================
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890!@#$";
    
    document.querySelectorAll('.menu-items a, .trailer-title .glitch-text').forEach(item => {
        if(!item.dataset.value) item.dataset.value = item.innerText;

        item.addEventListener('mouseenter', event => {
            let iteration = 0;
            const target = event.target;
            
            clearInterval(target.interval);
            
            target.interval = setInterval(() => {
                target.innerText = target.innerText
                    .split("")
                    .map((letter, index) => {
                        if(index < iteration) return target.dataset.value[index];
                        return chars[Math.floor(Math.random() * chars.length)];
                    })
                    .join("");
                
                if(iteration >= target.dataset.value.length){ 
                    clearInterval(target.interval);
                }
                
                iteration += 1 / 3;
            }, 30);
        });
    });

    // =================================================================
    // 8. SCROLL OBSERVER
    // =================================================================
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal-text, .reveal-scroll').forEach(el => observer.observe(el));

    // =================================================================
    // 9. MENU & MARQUEE LOOP
    // =================================================================
    const hamburger = document.querySelector('.hamburger');
    const menuOverlay = document.querySelector('.menu-overlay');
    const menuLinks = document.querySelectorAll('.menu-items a');

    if(hamburger) {
        hamburger.addEventListener('click', () => {
            menuOverlay.classList.toggle('active');
            
            // Toca um som de click simples gerado na hora (opcional)
            // playClickSound(); // Removido para usar apenas o áudio do arquivo se preferir

            if(menuOverlay.classList.contains('active')) {
                menuLinks.forEach((link, index) => {
                    link.style.transitionDelay = `${0.1 + (index * 0.1)}s`;
                });
                document.body.style.overflow = 'hidden';
            } else {
                menuLinks.forEach(link => link.style.transitionDelay = '0s');
                document.body.style.overflow = 'auto';
            }
        });
    }

    menuLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuOverlay.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    });

    const track = document.querySelector('.games-marquee .track');
    if(track) {
        track.innerHTML += track.innerHTML;
    }

});