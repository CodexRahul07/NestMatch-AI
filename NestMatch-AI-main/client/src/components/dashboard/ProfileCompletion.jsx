const ProfileCompletion = ({user}) => {


const fields = [

user?.name,
user?.age,
user?.gender,
user?.occupation,
user?.city,
user?.bio,
user?.preferences?.budget,
user?.preferences?.food

];


const completed = fields.filter(Boolean).length;


const percentage = Math.round(
(completed / fields.length) * 100
);



return (

<div className="bg-white p-6 rounded-xl shadow">


<h2 className="text-xl font-bold mb-4">

Profile Completion

</h2>


<div className="w-full bg-gray-200 rounded-full h-4">


<div

className="bg-blue-600 h-4 rounded-full"

style={{
width:`${percentage}%`
}}

/>


</div>



<p className="mt-3 font-semibold">

{percentage}% Complete

</p>


{
percentage < 100 &&

<p className="text-gray-500 mt-2">

Complete your profile to get better AI roommate matches 🤖

</p>

}


</div>

);


};


export default ProfileCompletion;