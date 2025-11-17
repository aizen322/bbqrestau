function aboutPage(){
    const content = document.getElementById('content');
    content.innerHTML = '';
    content.classList.add('bg-black/60',
        'h-screen',
        'w-full');

    content.innerHTML = `
        <div class="flex flex-col items-center h-screen w-full">
            <div class="flex flex-col items-center justify-center bg-white">
                <h1 class="text-4xl font-bold">About</h1>
                <p class="text-2xl">
                    This is the about page.
                </p>
            </div>

        </div>
    `;
}

export {aboutPage};