// alert("Hello!");

document.querySelector('.info__link').
addEventListener('click', function(event) {
    this.remove();
    document.querySelector('.info__text').
    classList.add('info__text--active');
});
