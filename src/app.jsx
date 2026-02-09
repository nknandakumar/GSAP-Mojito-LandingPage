import gsap from "gsap";
import { ScrollTrigger, SplitText } from "gsap/all";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, SplitText);

const App = () => {
    useGSAP(() => {
        if (document.querySelector("h1")) {
            const split = new SplitText("h1", { type: "chars" });
            gsap.from(split.chars, {
                opacity: 0,
                y: 50,
                stagger: 0.05,
                duration: 1,
                ease: "back.out(1.7)"
            });
        }
    }, []);

    return (
        <main className="flex-center h-[100vh]">
            <h1 className="text-5xl font-bold">
                GSAP SplitText is Free!
            </h1>
        </main>
    )
}


export default App