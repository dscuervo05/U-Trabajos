function mostrarFrase(data) {
  const texto = data.quoteText || "Keep going!";
  const autor = data.quoteAuthor ? `— ${data.quoteAuthor}` : "— Anonymous";
  document.getElementById('quote-text').innerHTML = `"${texto}"<br>${autor}`;
}


const script = document.createElement('script');
script.src = 'https://api.forismatic.com/api/1.0/?method=getQuote&lang=en&format=jsonp&jsonp=mostrarFrase';
document.head.appendChild(script);


const boton = document.querySelector('.Frase');

boton.addEventListener("mouseover", function() {
  this.style.background = "red";
});

boton.addEventListener("mouseout", function() {
  this.style.background = "white";
});