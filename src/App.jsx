import React, { useState } from "react";

const App = () => {
  const [text, setText] = useState("");
  const [characterCount, setcharacterCount] = useState(0);
  const [sentenceCount, setsentenceCount] = useState(0);

  const handleChange = (e) => {
    const inputText = e.target.value;
    setText(inputText);

    // calculate character
    const characters = inputText.replaceAll(" ", "");
    setcharacterCount(characters.length);

    // calculate sentences
    const sentences = inputText
      .split(/([.?!])\s*/)
      .filter((item) => item.trim().length > 0);
    setsentenceCount(sentences.length);
  };

  const handleclick = () => {
    setText("");
    setcharacterCount(0);
    setsentenceCount(0);
  };

  return (
    <div className="h-screen w-screen flex justify-center items-center bg-red-400">
      <div className=" ">
        <textarea
        className="bg-transparent p-5 rounded-md text-white placeholder:text-white border border-white"
          name=""
          rows={20}
          cols={80}
          id=""
          value={text}
          onChange={handleChange}
          placeholder="Type here..."
        ></textarea>
        <button className="bg-black text-white p-3 rounded-md ml-4 outline-none" onClick={handleclick}>Delete</button>
        <div className="box">
          <h1 className="text-white font-semibold">Characters : <span className="font-bold">{characterCount}</span> </h1>
          <h1  className="text-white font-semibold">Sentences : <span className="font-bold">{sentenceCount}</span></h1>
        </div>
      </div>
    </div>
  );
};

export default App;
