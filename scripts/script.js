// ============================
// ENQUIRY PAGE FUNCTIONS
// ============================

function goToPackages() {

    const fullname =
        document.getElementById("fullname")?.value.trim();

    const email =
        document.getElementById("email")?.value.trim();

    const confirmEmail =
        document.getElementById("confirmemail")?.value.trim();

    const phone =
        document.getElementById("phone")?.value.trim();

    const project =
        document.getElementById("project")?.value.trim();


    if (!fullname) {

        alert("Please enter your full name.");

        return;

    }


    if (!email) {

        alert("Please enter your email.");

        return;

    }


    if (email !== confirmEmail) {

        alert("Emails do not match.");

        return;

    }


    if (!phone) {

        alert("Please enter your phone number.");

        return;

    }


    if (!project) {

        alert("Please describe your project.");

        return;

    }


    const enquiryData = {

        fullname,

        company:
            document.getElementById("company")?.value,

        designation:
            document.getElementById("designation")?.value,

        email,

        phone,

        altphone:
            document.getElementById("altphone")?.value,

        address:
            document.getElementById("address")?.value,

        website:
            document.getElementById("website")?.value,

        social:
            document.getElementById("social")?.value,

        project,

        urgency:
            document.getElementById("urgency")?.value,

        notes:
            document.getElementById("notes")?.value

    };


    localStorage.setItem(

        "clientEnquiry",

        JSON.stringify(enquiryData)

    );


    window.location.href =

        "packages.html";

}


// ============================
// OTHER FIELD
// ============================

document.addEventListener(

    "DOMContentLoaded",

    () => {

        const otherCheck =

            document.getElementById("otherCheck");

        const otherText =

            document.getElementById("otherText");


        if (otherCheck) {

            otherCheck.addEventListener(

                "change",

                function () {

                    otherText.style.display =

                        this.checked

                        ? "block"

                        : "none";

                }

            );

        }

    }

);