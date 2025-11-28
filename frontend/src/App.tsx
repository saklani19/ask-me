import "./App.css";
import Chat from "./components/Chat";
import InputBar from "./components/InputBar";

function App() {
  return (
    <div className="bg-neutral-800 text-neutral-100 h-screen w-screen flex flex-col overflow-y-auto overflow-x-hidden pb-32">
      {/* Chat scrollable content */}
      <div className="w-full flex justify-center pb-32 px-2">
        <div className="w-full max-w-3xl">
          <Chat />
        </div>
      </div>

      {/* Input bar */}
      <div className="w-full fixed bottom-0 left-0 right-0 flex justify-center p-4 bg-neutral-800">
        <div className="w-full max-w-4xl">
          <InputBar />
        </div>
      </div>
    </div>
  );
}

export default App;
