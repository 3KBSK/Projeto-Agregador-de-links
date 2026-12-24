
function ToggleMode() {
    // Acessa o elemento raiz do documento HTML.
    const html = document.documentElement

    // Verifica se o HTML possui a classe 'light' e permite removê-la ou adicioná-la.
    // if(html.classList.contains('light')) {
    //    html.classList.remove('light')
    //} else {
    //    html.classList.add('light')
    //} 

    // Alterna a classe 'light', adicionando-a se não existir e removendo-a se já existir.
    html.classList.toggle('light')
}
