// server/services/matchingService.js


const calculateMatch = (user, candidate) => {


    let score = 0;

    let reasons = [];





    // =========================
    // Prevent Same User Match
    // =========================


    if (
        user._id?.toString() === candidate._id?.toString()
    ) {

        return {

            score:0,

            matchLevel:"Low Match 🔴",

            reasons:[]

        };

    }





    const userPreferences =
    user.preferences || {};



    const candidatePreferences =
    candidate.preferences || {};






    console.log("\n==============================");

    console.log(
        "MATCHING:",
        user.name,
        "VS",
        candidate.name
    );


    console.log(
        "USER PREF:",
        userPreferences
    );


    console.log(
        "CANDIDATE PREF:",
        candidatePreferences
    );


    console.log("==============================");









    // =========================
    // CITY MATCH (20)
    // =========================


    if(

        user.city &&
        candidate.city &&

        user.city.trim().toLowerCase()
        ===
        candidate.city.trim().toLowerCase()

    ){

        score += 20;


        reasons.push(
            "Same city"
        );


        console.log(
            "City +20"
        );

    }









    // =========================
    // BUDGET MATCH (20)
    // =========================


    const userBudget =
    Number(userPreferences.budget);



    const candidateBudget =
    Number(candidatePreferences.budget);



    console.log(
        "Budget:",
        userBudget,
        candidateBudget
    );



    if(

        userBudget > 0 &&
        candidateBudget > 0

    ){


        const difference =
        Math.abs(
            userBudget - candidateBudget
        );



        console.log(
            "Budget Difference:",
            difference
        );



        if(
            difference <= 5000
        ){


            score += 20;


            reasons.push(
                "Similar budget"
            );


            console.log(
                "Budget +20"
            );


        }


    }









    // =========================
    // FOOD MATCH (15)
    // =========================


    const userFood =
    userPreferences.food
    ?.trim()
    .toLowerCase();



    const candidateFood =
    candidatePreferences.food
    ?.trim()
    .toLowerCase();




    console.log(
        "Food:",
        userFood,
        candidateFood
    );



    if(

        userFood &&
        candidateFood &&
        userFood === candidateFood

    ){


        score += 15;


        reasons.push(
            "Same food preference"
        );


    }









    // =========================
    // SMOKING MATCH (15)
    // =========================


    if(

        typeof userPreferences.smoking === "boolean"

        &&

        typeof candidatePreferences.smoking === "boolean"

        &&

        userPreferences.smoking
        ===
        candidatePreferences.smoking

    ){


        score += 15;


        reasons.push(
            "Same smoking preference"
        );


    }









    // =========================
    // PET MATCH (10)
    // =========================


    if(

        typeof userPreferences.pets === "boolean"

        &&

        typeof candidatePreferences.pets === "boolean"

        &&

        userPreferences.pets
        ===
        candidatePreferences.pets

    ){


        score += 10;


        reasons.push(
            "Same pet preference"
        );


    }









    // =========================
    // SLEEP MATCH (10)
    // =========================


    const userSleep =
    userPreferences.sleepSchedule
    ?.trim()
    .toLowerCase();



    const candidateSleep =
    candidatePreferences.sleepSchedule
    ?.trim()
    .toLowerCase();




    console.log(
        "Sleep:",
        userSleep,
        candidateSleep
    );




    if(

        userSleep &&
        candidateSleep &&
        userSleep === candidateSleep

    ){


        score += 10;


        reasons.push(
            "Similar sleep schedule"
        );


    }









    // =========================
    // CLEANLINESS MATCH (10)
    // =========================


    const userClean =
    userPreferences.cleanliness
    ?.trim()
    .toLowerCase();



    const candidateClean =
    candidatePreferences.cleanliness
    ?.trim()
    .toLowerCase();





    if(

        userClean &&
        candidateClean &&
        userClean === candidateClean

    ){


        score += 10;


        reasons.push(
            "Similar cleanliness habits"
        );


    }









    // =========================
    // MATCH LEVEL
    // =========================


    let matchLevel;



    if(score >= 85){


        matchLevel =
        "Excellent Match 🔥";


    }

    else if(score >= 60){


        matchLevel =
        "Great Match 🟢";


    }

    else if(score >= 40){


        matchLevel =
        "Good Match 🟡";


    }

    else{


        matchLevel =
        "Low Match 🔴";


    }






    console.log(
        "FINAL SCORE:",
        score
    );


    console.log(
        "REASONS:",
        reasons
    );






    return {


        score,


        matchLevel,


        reasons


    };




};






module.exports = calculateMatch;