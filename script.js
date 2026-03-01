document.addEventListener('DOMContentLoaded', function() {
    
    
    const tahunElement = document.getElementById('tahun');
    if (tahunElement) {
        tahunElement.textContent = new Date().getFullYear();
    }

   
    if (document.getElementById('typing-target')) {
        new Typed('#typing-target', {
            strings: [
                'Saya Arifal Hidayat.',
                'Seorang Programmer Pemula.',
                'Bersemangat membangun aplikasi web.',
                'Suka belajar hal baru.'
            ],
            typeSpeed: 60,
            backSpeed: 30,
            backDelay: 2000,
            loop: true
        });
    }

    
    const links = document.querySelectorAll('nav a');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const destination = this.href;
            if (destination.includes('html') && !destination.includes('#')) {
                e.preventDefault();
                document.body.classList.add('fade-out');
                setTimeout(() => {
                    window.location.href = destination;
                }, 400);
            }
        });
    });

  
    const togglePw = document.getElementById('togglePassword');
    const pwInput = document.getElementById('password');
    if (togglePw && pwInput) {
        togglePw.addEventListener('click', function() {
            const type = pwInput.getAttribute('type') === 'password' ? 'text' : 'password';
            pwInput.setAttribute('type', type);
            this.classList.toggle('fa-eye-slash');
        });
    }

    
    document.body.classList.remove('js-is-loading');
});