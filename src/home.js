function homePage(){
    const content = document.getElementById('content');
    content.innerHTML = '';
    content.classList.add('bg-black/60',
        'h-screen',
        'w-full');
}

export {homePage};

