let btn = document.getElementById('icons');
let icon = document.querySelector("span")

btn.addEventListener('click', function() {
    document.body.classList.toggle('active');
    if (document.body.classList.contains('active')){
        icon.textContent = "light_mode";
        btn.setAttribute("aria-label", "Switch to light mode");
    }else{
        icon.textContent = "dark_mode";
        btn.setAttribute("aria-label", "Switch to dark mode");
    }
        
});
