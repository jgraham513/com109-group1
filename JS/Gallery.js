window.addEventListener('load', () => {
    // 1. Grab elements
    const track = document.getElementById('ds-track');
    const prevBtn = document.getElementById('ds-prev-btn');
    const nextBtn = document.getElementById('ds-next-btn');
    const playPauseBtn = document.getElementById('ds-play-pause-btn'); // NEW Element
    const wrapper = document.querySelector('.ds-gallery-wrapper');
    
    if (!track || !prevBtn || !nextBtn || !playPauseBtn) return;
    
    const originalSlides = Array.from(track.children);
    const clonesNeeded = 3; 

    // 2. Create Clones for the seamless loop
    for (let i = originalSlides.length - 1; i >= originalSlides.length - clonesNeeded; i--) {
        let clone = originalSlides[i].cloneNode(true);
        track.insertBefore(clone, track.firstChild);
    }

    for (let i = 0; i < clonesNeeded; i++) {
        let clone = originalSlides[i].cloneNode(true);
        track.appendChild(clone);
    }

    let currentIndex = clonesNeeded;
    let isTransitioning = false;
    let autoPlayTimer;
    let isPlaying = true; // NEW State tracker

    function getSlideWidth() {
        return track.children[0].offsetWidth + 15;
    }

    function updateSliderPosition(animate = true) {
        const slideWidth = getSlideWidth();
        if (animate) {
            track.style.transition = 'transform 0.4s ease-in-out';
        } else {
            track.style.transition = 'none'; 
        }
        track.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
    }

    updateSliderPosition(false);

    function moveNext() {
        if (isTransitioning) return; 
        isTransitioning = true;
        currentIndex++;
        updateSliderPosition(true);
    }

    function movePrev() {
        if (isTransitioning) return;
        isTransitioning = true;
        currentIndex--;
        updateSliderPosition(true);
    }

    track.addEventListener('transitionend', (e) => {
        if (e.target !== track) return; 
        isTransitioning = false;

        if (currentIndex >= track.children.length - clonesNeeded) {
            currentIndex = clonesNeeded; 
            updateSliderPosition(false); 
        } else if (currentIndex <= 0) {
            currentIndex = track.children.length - (clonesNeeded * 2); 
            updateSliderPosition(false); 
        }
    });

    // 3. Timer Controls
    function startTimer() {
        // Only start sliding if the gallery is currently in "Play" mode
        if (isPlaying) {
            autoPlayTimer = setInterval(moveNext, 3000); 
        }
    }

    function stopTimer() {
        clearInterval(autoPlayTimer);
    }

    function resetTimer() {
        stopTimer();
        startTimer();
    }

    // 4. Button Clicks
    // NEW: Play/Pause button logic
    playPauseBtn.addEventListener('click', () => {
        isPlaying = !isPlaying; // Toggle the state
        
        if (isPlaying) {
            playPauseBtn.innerHTML = '&#10074;&#10074;'; // Switch to Pause icon (||)
            startTimer();
        } else {
            playPauseBtn.innerHTML = '&#9658;'; // Switch to Play icon (►)
            stopTimer();
        }
    });

    nextBtn.addEventListener('click', () => {
        moveNext();
        resetTimer(); 
    });
    
    prevBtn.addEventListener('click', () => {
        movePrev();
        resetTimer();
    });

    // Start immediately on load
    startTimer();

    // 5. Pause on Hover
    if (wrapper) {
        wrapper.addEventListener('mouseenter', stopTimer);
        // Using startTimer here means it won't unpause if the user clicked the Pause button
        wrapper.addEventListener('mouseleave', startTimer);
    }

    // 6. Keep aligned on window resize
    window.addEventListener('resize', () => {
        updateSliderPosition(false); 
    });
});