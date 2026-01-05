$(function(){
    
    $('.botaosalvar').click(function(e) {
        e.preventDefault();
        let nome = $('#nome').val();
        let email = $('#email').val();

        if(nome.length > 3) {
            $('body').css('background-color', nome)
        }



    });






});