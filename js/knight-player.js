const knightPlayer = document.querySelector('.knight-player');
knightPlayer.querySelector('button').addEventListener('click', () => {
    const video = knightPlayer.querySelector('template').content;
    knightPlayer.replaceChildren(video);
    knightPlayer.querySelector('iframe').focus();
});
