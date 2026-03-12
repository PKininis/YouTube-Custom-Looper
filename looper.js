(function() {
    const startTime = 0;     // in seconds
    const endTime = 120;     // in seconds
    const player = document.querySelector('video');
    let isLooping = false;

    const loopHandler = () => {
        if (player.currentTime >= endTime) {
            player.currentTime = startTime;
        }
    };

    const btn = document.createElement('button');
    btn.textContent = 'Start Loop';
    Object.assign(btn.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        zIndex: 9999,
        padding: '10px 16px',
        fontSize: '14px',
        backgroundColor: '#ff0000',
        color: '#fff',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        boxShadow: '0 2px 6px rgba(0,0,0,0.3)'
    });

    btn.onclick = () => {
        if (!isLooping) {
            player.currentTime = startTime;
            player.play();
            player.addEventListener('timeupdate', loopHandler);
            btn.textContent = 'Looping...';
            btn.style.backgroundColor = '#00cc00';
            isLooping = true;
        } else {
            player.removeEventListener('timeupdate', loopHandler);
            btn.textContent = 'Start Loop';
            btn.style.backgroundColor = '#ff0000';
            isLooping = false;
        }
    };

    document.body.appendChild(btn);
})();