const { GoogleGenerativeAI } =
require("@google/generative-ai");



const genAI =
new GoogleGenerativeAI(
process.env.GEMINI_API_KEY
);




const generateMatchExplanation = async(
    user,
    candidate,
    score,
    reasons
)=>{


    try{


        const model =
        genAI.getGenerativeModel({

            model:"gemini-1.5-flash"

        });





        const prompt = `

You are an AI roommate matching assistant.

Analyze these two users and explain why they are compatible.

User 1:

Name: ${user.name}
City: ${user.city}
Occupation: ${user.occupation}

Preferences:

Budget:
${user.preferences?.budget}

Food:
${user.preferences?.food}

Smoking:
${user.preferences?.smoking}

Pets:
${user.preferences?.pets}

Sleep:
${user.preferences?.sleepSchedule}



User 2:

Name:
${candidate.name}

City:
${candidate.city}

Occupation:
${candidate.occupation}


Preferences:

Budget:
${candidate.preferences?.budget}

Food:
${candidate.preferences?.food}

Smoking:
${candidate.preferences?.smoking}

Pets:
${candidate.preferences?.pets}

Sleep:
${candidate.preferences?.sleepSchedule}



Compatibility Score:
${score}%


Matching Factors:

${reasons.join(", ")}



Generate a short friendly explanation
for why they would be good roommates.

`;






        const result =
        await model.generateContent(
            prompt
        );



        const response =
        result.response.text();



        return response;



    }
    catch(error){


        console.log(
            "Gemini Error:",
            error.message
        );


        return
        "AI explanation unavailable";


    }


};



module.exports =
generateMatchExplanation;