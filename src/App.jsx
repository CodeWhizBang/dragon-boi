import Header from "./components/Header";
import Intro from "./components/Intro";
import Types from "./components/Types";

const App = () => {
  return (
    <div className="w-screen h-screen flex flex-col">
      <Header className={'bg-[#1f2937]  flex flex-row justify-between'}/>
      <Intro className={'bg-[#1f2937] p-20 flex flex-row justify-center'} />
      <Types className={'bg-blue-400 flex flex-col items-center'}/>
    </div>
  );
};

export default App;
