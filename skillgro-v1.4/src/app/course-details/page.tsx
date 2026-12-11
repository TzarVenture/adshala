import { redirect } from "next/navigation";

export const metadata = {
   title: "Adsshala | Best Digital Marketing Courses in Mumbai",
};

const page = () => {
   redirect("/courses");
}

export default page