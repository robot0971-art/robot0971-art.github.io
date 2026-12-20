// YouTube requires an HTTP referrer. Open the matching portfolio page for file previews.
if (location.protocol === 'file:') {
    const page = location.pathname.split('/').pop();
    const published = new URL(page, 'https://robot0971-art.github.io/projects/');
    published.hash = location.hash;
    location.replace(published.href);
}
