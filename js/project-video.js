// Direct file previews use the local video because YouTube requires a web referrer.
if (location.protocol === 'https:' || location.protocol === 'http:') {
    const player = document.getElementById('web-player');
    player.previousElementSibling.replaceWith(player.content);
}
