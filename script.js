// 

$(document).ready(function(){

    // ===================================
    // QUESTION 1
    // ===================================

    $("#hideBtn").click(function(){

        $("#box").hide();

    });

    $("#showBtn").click(function(){

        $("#box").show();

    });

    $("#fadeOutBtn").click(function(){

        $("#box").fadeOut();

    });

    $("#fadeInBtn").click(function(){

        $("#box").fadeIn();

    });

    $("#slideUpBtn").click(function(){

        $("#box").slideUp();

    });

    $("#slideDownBtn").click(function(){

        $("#box").slideDown();

    });

    $("#slideToggleBtn").click(function(){

        $("#box").slideToggle();

    });

    $("#fadeToggleBtn").click(function(){

        $("#box").fadeToggle();

    });

    $("#fadeToBtn").click(function(){

        $("#box").fadeTo(1000, 0.3);

    });


    // ===================================
    // QUESTION 2
    // ===================================

    $("#disableBtn").click(function(){

        alert("Button Clicked!");

        $(this).prop("disabled", true);

    });


    // ===================================
    // QUESTION 3
    // ===================================

    let switched = false;

    $("#switchImage").click(function(){

        if(switched === false){

            $(this).attr(
                "src",
                "https://i.pinimg.com/736x/5c/3f/fc/5c3ffcb8df5b058c96e9966752b0710d.jpg"
            );

            switched = true;

        }
        else{

            $(this).attr(
                "src",
                "https://picsum.photos/id/237/250/200"
            );

            switched = false;

        }

    });


    // ===================================
    // QUESTION 4
    // ===================================

    $("#submitBtn").click(function(){

        let name =
            $("#name").val();

        let age =
            $("#age").val();

        let gender =
            $("input[name='gender']:checked").val();

        let hobbies = [];

        $("input[name='hobby']:checked")
        .each(function(){

            hobbies.push(
                $(this).val()
            );

        });

        $("#result").html(

            "<h3>Submitted Information</h3>" +

            "<p><strong>Name:</strong> "
            + name + "</p>" +

            "<p><strong>Age:</strong> "
            + age + "</p>" +

            "<p><strong>Gender:</strong> "
            + gender + "</p>" +

            "<p><strong>Hobbies:</strong> "
            + hobbies.join(", ")
            + "</p>"

        );

    });

});