import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { addToPastes, updateToPastes } from "../slice/pasteSlice";

const Home = () => {
  const [value, setValue] = useState("");
  const [title, setTitle] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const pasteId = searchParams.get("pasteId");
  const dispatch = useDispatch();

  const allPastes = useSelector((state) => state.paste.pastes);

  const createPaste = () => {
    const paste = {
      title: title,
      content: content,
      _id: pasteId || Date.now().toString(36),
      createdAt: new Date().toISOString(),
    };
    if (pasteId) {
      dispatch(updateToPastes(paste));
    } else {
      dispatch(addToPastes(paste));
    }
    setTitle("");
    setValue("");
    setSearchParams("");
  };

  useEffect(() => {
    if (pasteId) {
      const paste = allPastes.find((p) => p._id === pasteId);
      setTitle(paste.title);
      setValue(paste.value);
    }
  }, [pasteId]);

  return (
    <div>
      <div className="flex gap-7 justify-between text-white">
        <input
          type="text"
          className="p-2 text-white mt-2 pl-7 w-[70%]"
          placeholder="enter  title here..."
        />

        <button onClick={createPaste} className="p-2 rounded-2xl mt-2 ">
          {pasteId ? "Update my paste":"Create my paste"}
        </button>
      </div>
      <div className="mt-8">
        <textarea
          className="rounded-2xl mt-4 min-w-[500px] p-4 text-white bg-black"
          placeholder="enter content here..."
          rows={20}
        ></textarea>
      </div>
    </div>
  );
};

export default Home;
