import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchContents } from "./store/slices/contentSlice";
import Header from "./components/Header/Header";
import ContentFilter from "./components/ContentFilter/ContentFilter";
import KeywordSearch from "./components/KeywordSearch/KeywordSearch";
import ContentList from "./components/ContentList/ContentList";
import "./App.css";

function App() {
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.content);

  useEffect(() => {
    dispatch(fetchContents());
  }, [dispatch]);

  if (loading) return <div className="loading">Loading...</div>;
  if (error) return <div className="error">Error: {error}</div>;

  return (
    <div>
      <Header />
      <KeywordSearch />
      <ContentFilter />
      <ContentList />
    </div>
  );
}

export default App;
