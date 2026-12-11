import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";


const CTA = () => {

return (

<section className="py-24">


<div className="max-w-6xl mx-auto px-6">


<div className="rounded-3xl bg-gradient-to-r from-blue-600 to-purple-600 text-white text-center p-12">


<Sparkles className="mx-auto mb-5"/>


<h2 className="text-4xl md:text-5xl font-bold">

Find Your Perfect Roommate Today

</h2>


<p className="mt-5 text-blue-100">

Let AI discover compatible people around you.

</p>


<Button
className="mt-8 bg-white text-blue-600"
size="lg"
>

Start Matching

</Button>


</div>


</div>


</section>

);

};


export default CTA;