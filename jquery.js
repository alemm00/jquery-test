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
        
    }
);