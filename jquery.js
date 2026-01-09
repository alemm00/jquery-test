$ (document).ready(
    function() {
        //1. Efectos basicos: manipular el display, width, height, opacity
        $("#btnHide").click(
            function() {
                $("#targetBox").hide(1000);//1000 ms = 1s
            }
        );
        $("#btnShow").click(
            function() {
                $("#targetBox").show("slow");
            }
        );
        //2. Efectos fadin: manipular la opacidad 
        //fadeOut: desvanecer
        $("#btnFadeOut").click(
            function() {
                $("#targetBox").fadeOut(1000); //se desvanecera en un 1s
            }
        );
        //fadeIn: aparecer el elemento desde una opacidad 0 hasta 1
        $("#btnFadeIn").click(
            function() {
                $("#targetBox").fadeIn(1000);
            }
        );
        //3. Efectos de sliding: manipulan la altura del elemento (height)
        //slideUp: reduce gradualmente la altura del elementos hasta llegar a 0
        $("#btnSlideUp").click(
            function() {
                $("#targetBox").slideUp();
            }
        );
        //slideDown: aumentar gradualmente la altura del elemento hasta llegar al 100%
        $("#btnSlideDown").click(
            function() {
                $("#targetBox").slideDown();
            }
        );
        //Efecto toggle: cambia automaticamente entre slideUp y slideDown
        $("#btnToggle").click(
            function() {
                $("#targetBox").slideToggle();
            }
        );
    }
);