/* =====================================================
   AVERIX DRAWING TRAINER
   ===================================================== */


/* ================= LESSON DATA ================= */

const lessons = {

    eyes: {

        title: "Eyes Drawing Tutorial",

        heroClass: "eyes",

        intro: "Learn to draw Eyes step by step –",

        steps: [

            {
                title: "Step – 1",

                image: "images/eyes-1.jpg",

                text: `
                    Firstly, draw two horizontally parallel lines.

                    Then draw two vertically slanting lines which should meet the horizontal lines.

                    This will form a parallelogram.
                `,

                note:
                "NOTE – Draw this lightly. The parallelogram should be longer lengthwise."
            },


            {
                title: "Step – 2",

                image: "images/eyes-2.jpg",

                text: `
                    Now add smooth round curves at two edges as shown in the image.

                    Add a small bulb like structure at bottom left corner of parallelogram.
                `
            },


            {
                title: "Step – 3",

                image: "images/eyes-3.jpg",

                text: `
                    Now redefine the upper eyelash by making it bold with smooth strokes.

                    Increase the length of eyelash at top right corner of parallelogram as shown in image.
                `
            },


            {
                title: "Step – 4",

                image: "images/eyes-4.jpg",

                text: `
                    Now add the eyeball in the eye.

                    Add a small circle in the eyeball.

                    Now start to shade the eyeball such that the centre of eyeball is dark and then it is light and then again dark at border.
                `,

                note:
                "NOTE – The eyeball should also be elongated a little. Do not fill the small circle, it is the reflection of light."
            },


            {
                title: "Step – 5",

                image: "images/eyes-5.jpg",

                text: `
                    Now add upper eyelashes smoothly in a curvy shape such that the eyelashes length should keep decreasing while going to left side.

                    Add the lower eyelashes smoothly. The eyelashes should decrease their length faster as compared to upper eyelashes.
                `
            }

        ],

        optional:
        "OPTIONAL – You can add small curves around the eye at top left corner and at bottom right corner to show eyelids around the eye."
    },


    /* ================= LIPS ================= */

    lips: {

        title: "Lips Drawing Tutorial",

        heroClass: "lips",

        intro: "Learn to draw Lips step by step –",

        steps: [

            {
                title: "Step – 1",

                image: "images/lips-1.jpg",

                text: `
                    Firstly, draw two parallel horizontal lines.

                    Then draw two vertically slanting lines starting from the horizontal lines ends and meeting each other at center.

                    Draw it on both sides as shown in image.
                `,

                note:
                "NOTE – This should be drawn lightly."
            },


            {
                title: "Step – 2",

                image: "images/lips-2.jpg",

                text: `
                    Then draw a horizontal line at center of this shape.

                    The line should have a little bend at center as shown in image.
                `
            },


            {
                title: "Step – 3",

                image: "images/lips-3.jpg",

                text: `
                    Now add a horizontal line at upper part such that the line is bended towards the center line at ends and has wider space at center from the center line.
                `
            },


            {
                title: "Step – 4",

                image: "images/lips-4.jpg",

                text: `
                    Now add a horizontal line at lower part such that it should be bended towards the centre line at ends and should have wider space at center from center line.
                `
            },


            {
                title: "Step – 5",

                image: "images/lips-5.jpg",

                text: `
                    Now shade the lips such that it should have darker shade at corners and borders and should have lighter shade at centre.
                `
            }

        ]
    },


    /* ================= NOSE ================= */

    nose: {

        title: "Nose Drawing Tutorial",

        heroClass: "nose",

        intro: "Learn to draw Nose step by step –",

        steps: [

            {
                title: "Step – 1",

                image: "images/nose-1.jpg",

                text: `
                    Firstly, draw a straight vertical line.

                    Then draw an oval and a circle under the oval.

                    Then draw two circles a little lower than the previous circle. Both circles should overlap the center circle a little.
                `,

                note:
                "NOTE – Draw it lightly."
            },


            {
                title: "Step – 2",

                image: "images/nose-2.jpg",

                text: `
                    Now add a curvy line as shown in the image.

                    Join the corner of circles as shown in image to form the shape of nose.
                `
            },


            {
                title: "Step – 3",

                image: "images/nose-3.jpg",

                text: `
                    Now shade around the lines dark to lighter as shown in the image.
                `
            }

        ]
    }

};


/* ================= HOME ================= */

function homePage() {

    return `

        <section class="hero home">

            <div class="hero-box">

                <h1>
                    Master the<br>
                    Art of<br>
                    Drawing
                </h1>

            </div>

        </section>


        <section class="home-intro">

            <h2>
                Learn drawing step by step
            </h2>

            <p>
                Follow simple guided tutorials and improve your sketching skills.
            </p>

        </section>


        <section class="lesson-grid">

            <a href="#eyes" class="lesson-button">
                Eyes Drawing Tutorial
            </a>

            <a href="#lips" class="lesson-button">
                Lips Drawing Tutorial
            </a>

            <a href="#nose" class="lesson-button">
                Nose Drawing Tutorial
            </a>

        </section>

    `;
}


/* ================= LESSON PAGE ================= */

function lessonPage(type) {

    const lesson = lessons[type];

    if (!lesson) {
        return homePage();
    }


    let stepsHTML = "";


    lesson.steps.forEach((step) => {

        stepsHTML += `

            <article class="step">

                <div class="step-image-wrapper">

                    <img
                        class="step-image"
                        src="${step.image}"
                        alt="${lesson.title} ${step.title}"
                    >

                </div>


                <div class="step-content">

                    <h2 class="step-title">
                        ${step.title}
                    </h2>

                    <p>
                        ${step.text.replace(/\n/g, "<br>")}
                    </p>


                    ${
                        step.note
                        ?
                        `
                            <p class="note">
                                ${step.note}
                            </p>
                        `
                        :
                        ""
                    }

                </div>

            </article>

        `;

    });


    return `

        <section class="hero ${lesson.heroClass} light-text">

            <div class="hero-box">

                <h1>
                    ${lesson.title}
                </h1>

            </div>

        </section>


        <section class="tutorial-intro">

            <h2>
                ${lesson.intro}
            </h2>

        </section>


        <section class="tutorial">

            ${stepsHTML}

        </section>


        ${
            lesson.optional
            ?
            `
                <section class="optional">

                    <p>
                        ${lesson.optional}
                    </p>

                </section>
            `
            :
            ""
        }

    `;
}


/* ================= ROUTING ================= */

const app = document.getElementById("app");


function renderPage() {

    let page = window.location.hash.substring(1);

    if (!page) {
        page = "home";
    }


    if (page === "eyes") {

        app.innerHTML = lessonPage("eyes");

    }

    else if (page === "lips") {

        app.innerHTML = lessonPage("lips");

    }

    else if (page === "nose") {

        app.innerHTML = lessonPage("nose");

    }

    else {

        app.innerHTML = homePage();

    }


    updateNavigation();

    window.scrollTo(0, 0);
}


/* ================= NAVIGATION ================= */

function updateNavigation() {

    let page = window.location.hash.substring(1);

    if (!page) {
        page = "home";
    }


    document.querySelectorAll(".nav a").forEach((link) => {

        link.classList.remove("active");

        if (link.dataset.page === page) {

            link.classList.add("active");

        }

    });

}


/* ================= MOBILE MENU ================= */

const mobileMenu =
    document.getElementById("mobileMenu");

const nav =
    document.getElementById("nav");


mobileMenu.addEventListener("click", () => {

    nav.classList.toggle("open");

});


document.querySelectorAll(".nav a").forEach((link) => {

    link.addEventListener("click", () => {

        nav.classList.remove("open");

    });

});


/* ================= SEARCH ================= */

const searchButton =
    document.getElementById("searchButton");


searchButton.addEventListener("click", () => {

    const query =
        prompt("Search for a drawing tutorial:");

    if (!query) {
        return;
    }


    const text =
        query.toLowerCase();


    if (text.includes("eye")) {

        window.location.hash = "eyes";

    }

    else if (
        text.includes("lip") ||
        text.includes("mouth")
    ) {

        window.location.hash = "lips";

    }

    else if (text.includes("nose")) {

        window.location.hash = "nose";

    }

    else {

        alert(
            "Tutorial not found yet. Try Eyes, Lips or Nose."
        );

    }

});


/* ================= START ================= */

window.addEventListener(
    "hashchange",
    renderPage
);


renderPage();
