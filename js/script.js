// Creare una funzione seoH1Ok che ritorna true se nella pagina c'e' solo un h1, 
// false altrimenti; fate ricerche per trovare info questo, ma non fatevelo risolvere

const h1 = document.querySelector('h1');

function seoH10k(h1) {
    if (h1 == null) {
        return false
    } else {
        return true
    }
}

console.log(seoH10k(h1));