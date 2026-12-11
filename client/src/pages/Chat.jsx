import React, {
    useEffect,
    useState
} from "react";


import socket from "../services/socket";


import {
    Send
} from "lucide-react";



const Chat = () => {


    const [message,setMessage] =
    useState("");



    const [messages,setMessages] =
    useState([]);




    const userId =
    localStorage.getItem("userId");



    const receiverId =
    "6a692eb5d9a42c53579f9089";





    useEffect(()=>{


        socket.connect();



        socket.emit(
            "join",
            userId
        );





        socket.on(
            "receiveMessage",
            (data)=>{


                setMessages(
                    prev=>[
                        ...prev,
                        {
                            sender:"other",
                            text:data.message
                        }
                    ]
                );


            }
        );





        return()=>{

            socket.disconnect();

        }



    },[]);








    const sendMessage = ()=>{


        if(!message.trim())
            return;



        socket.emit(
            "sendMessage",
            {

                senderId:userId,

                receiverId,

                message

            }
        );



        setMessages(

            prev=>[

                ...prev,

                {
                    sender:"me",
                    text:message
                }

            ]

        );



        setMessage("");



    };







return (


<div className="min-h-screen bg-gray-100 flex justify-center items-center p-6">



<div className="bg-white w-full max-w-xl rounded-2xl shadow-lg p-5">



<h1 className="text-2xl font-bold mb-5">

💬 Roommate Chat

</h1>






<div className="h-96 overflow-y-auto border rounded-xl p-4 space-y-3">



{

messages.map(

(msg,index)=>(


<div

key={index}

className={

msg.sender==="me"

?

"flex justify-end"

:

"flex justify-start"

}


>


<div

className={

msg.sender==="me"

?

"bg-blue-500 text-white px-4 py-2 rounded-xl"

:

"bg-gray-200 px-4 py-2 rounded-xl"

}


>


{msg.text}


</div>



</div>



)

)



}



</div>








<div className="flex gap-3 mt-4">


<input

value={message}

onChange={
(e)=>setMessage(e.target.value)
}

placeholder="Type message..."

className="flex-1 border rounded-xl px-4"

/>





<button

onClick={sendMessage}

className="bg-blue-600 text-white px-5 rounded-xl flex items-center gap-2"

>


<Send size={18}/>

Send


</button>



</div>






</div>


</div>


);


};



export default Chat;