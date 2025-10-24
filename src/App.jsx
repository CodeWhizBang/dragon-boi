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
        content={`"Being this cute is exhausting. It's a full-time job, you know!" `}
        author={"-- Rory The Littlest Dragon "}
      />
      <NewsLetter />
      <Copyright/>
    </div>
  );
};

export default App;
