import Copyright from "./components/Copyright";
import Header from "./components/Header";
import Intro from "./components/Intro";
import NewsLetter from "./components/NewsLetter";
import { Quote } from "./components/Quote";
import Types from "./components/Types";

const App = () => {
  return (
    <div className="w-screen h-screen flex flex-col">
      <Header className={"bg-[#1f2937]  flex flex-row justify-between"} />
      <Intro className={"bg-[#1f2937] p-20 flex flex-row justify-center"} />
      <Types className={"bg-white flex flex-col items-center"} />
      <Quote
        content={`"If I chew something up, all of the pieces are mine. If I can take it from you, it's mine." `}
        author={"-- Anonymous Shiba Inu "}
      />
      <NewsLetter />
      <Copyright/>
    </div>
  );
};

export default App;
