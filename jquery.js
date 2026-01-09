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
    }
);